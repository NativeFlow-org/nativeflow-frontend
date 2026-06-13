/**
 * NativeFlow Stellar Service Layer
 *
 * Handles all blockchain interactions including wallet connection via Freighter,
 * token approval transactions, and NativeFlow protocol subscription invocations.
 */

import {
  Contract,
  rpc,
  TransactionBuilder,
  xdr,
  Address,
  nativeToScVal,
} from "@stellar/stellar-sdk";
import {
  isConnected as freighterIsConnected,
  requestAccess,
  getAddress,
  signTransaction,
} from "@stellar/freighter-api";
import {
  SOROBAN_RPC_URL,
  NETWORK_PASSPHRASE,
  NATIVEFLOW_CONTRACT_ID,
  TX_TIMEOUT_SEC,
  BASE_FEE,
} from "./constants";

// ---------------------------------------------------------------------------
// Soroban RPC Client (singleton)
// ---------------------------------------------------------------------------
const server = new rpc.Server(SOROBAN_RPC_URL);

// Basic validators for Stellar keys and Soroban contract/token IDs
function isValidStellarPublicKey(key: string): boolean {
  // Stellar ed25519 public keys typically start with 'G' and are 56 chars long (base32)
  return typeof key === 'string' && /^G[A-Z2-7]{55}$/.test(key);
}

function isValidContractId(id: string): boolean {
  // Soroban contract IDs and token addresses are base32 (56 chars) — allow any base32 string of length 56
  return typeof id === 'string' && /^[A-Z2-7]{56}$/.test(id);
}

function validateAmount(amount: bigint): void {
  if (typeof amount !== 'bigint' || amount <= BigInt(0)) {
    throw new Error('Amount must be a positive bigint');
  }
}

// ---------------------------------------------------------------------------
// Wallet helpers
// ---------------------------------------------------------------------------

/**
 * Check whether the Freighter browser extension is installed and available.
 */
export async function isFreighterAvailable(): Promise<boolean> {
  try {
    const result = await freighterIsConnected();
    return !!result.isConnected;
  } catch {
    return false;
  }
}

/**
 * Request access to the user's Freighter wallet and return the active public key.
 * Throws if Freighter is not installed or the user rejects the request.
 */
export async function connectWallet(): Promise<string> {
  const available = await isFreighterAvailable();
  if (!available) {
    throw new Error(
      "Freighter wallet extension is not installed. Please install it from https://freighter.app"
    );
  }

  // Request access — this prompts the user inside Freighter
  const accessResult = await requestAccess();
  if (accessResult.error) {
    throw new Error(`Freighter error: ${accessResult.error}`);
  }

  // Retrieve the public key after approval
  const result = await getAddress();
  if (result.error || !result.address) {
    throw new Error("Failed to retrieve public key from Freighter.");
  }

  return result.address;
}

/**
 * Fetch the currently connected public key without re-prompting access.
 */
export async function getConnectedPublicKey(): Promise<string | null> {
  try {
    const result = await getAddress();
    return result.address || null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Transaction helpers
// ---------------------------------------------------------------------------

/**
 * Build a Soroban transaction, simulate it, sign with Freighter, and submit.
 *
 * @param sourcePublicKey – the user's Stellar public key
 * @param contract        – the Contract instance to invoke
 * @param method          – the contract method name
 * @param args            – ScVal arguments for the invocation
 * @returns               – the submitted transaction result
 */
async function buildSignAndSubmit(
  sourcePublicKey: string,
  contract: Contract,
  method: string,
  args: xdr.ScVal[]
): Promise<rpc.Api.GetTransactionResponse> {
  // Basic validation
  if (!isValidStellarPublicKey(sourcePublicKey)) {
    throw new Error('Invalid source public key');
  }

  // 1. Fetch the source account from Soroban RPC
  const sourceAccount = await server.getAccount(sourcePublicKey);

  // 2. Build the transaction
  const tx = new TransactionBuilder(sourceAccount, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(contract.call(method, ...args))
    .setTimeout(TX_TIMEOUT_SEC)
    .build();

  try {
    // 3. Simulate to get the prepared (resource-estimated) transaction
    const simulated = await server.simulateTransaction(tx);

    if (rpc.Api.isSimulationError(simulated)) {
      console.error('Transaction simulation details:', simulated);
      throw new Error('Transaction simulation failed (see console for details)');
    }

    const preparedTx = rpc.assembleTransaction(tx, simulated).build();

    // 4. Sign with Freighter
    const signed = await signTransaction(preparedTx.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
    });

    if (signed.error || !signed.signedTxXdr) {
      console.error('Freighter signing error:', signed);
      throw new Error('Failed to sign transaction with Freighter');
    }

    // 5. Submit to the network
    const txToSubmit = TransactionBuilder.fromXDR(signed.signedTxXdr, NETWORK_PASSPHRASE);
    const sendResponse = await server.sendTransaction(txToSubmit);

    if (sendResponse.status === 'ERROR') {
      console.error('Transaction submission error:', sendResponse);
      throw new Error('Transaction submission failed');
    }

    // 6. Poll for the result with timeout
    let getResponse = await server.getTransaction(sendResponse.hash);
    const MAX_ATTEMPTS = 60; // ~90 seconds at 1500ms interval
    let attempts = 0;
    while (getResponse.status === 'NOT_FOUND' && attempts < MAX_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      getResponse = await server.getTransaction(sendResponse.hash);
      attempts++;
    }

    if (getResponse.status === 'NOT_FOUND') {
      console.error('Transaction not found after polling timeout:', sendResponse.hash);
      throw new Error('Transaction not found after polling timeout');
    }

    if (getResponse.status === 'FAILED') {
      console.error('Transaction failed on-chain:', getResponse);
      throw new Error('Transaction failed on-chain');
    }

    return getResponse;
  } catch (err) {
    console.error('buildSignAndSubmit error:', err);
    throw err instanceof Error ? err : new Error('Unexpected error during transaction');
  }
}

// ---------------------------------------------------------------------------
// Token Approval (Transaction 1)
// ---------------------------------------------------------------------------

/**
 * Approve the NativeFlow contract to spend a specified amount of tokens on
 * behalf of the user. This constructs an `approve` invocation on the given
 * Soroban token contract.
 *
 * @param publicKey     – the user's wallet address (owner)
 * @param tokenAddress  – the Soroban token contract address
 * @param amount        – the amount to approve (in base units, i.e. stroops for 7-decimal tokens)
 */
export async function approveTokenSpend(
  publicKey: string,
  tokenAddress: string,
  amount: bigint
): Promise<rpc.Api.GetTransactionResponse> {
  // Validate inputs
  if (!isValidStellarPublicKey(publicKey)) {
    throw new Error('Invalid public key');
  }
  if (!isValidContractId(tokenAddress)) {
    throw new Error('Invalid token contract address');
  }
  validateAmount(amount);

  const tokenContract = new Contract(tokenAddress);

  // The SEP-41 / Soroban token `approve` function signature:
  //   approve(from: Address, spender: Address, amount: i128, expiration_ledger: u32)
  //
  // We set expiration_ledger far enough ahead (~1 month on testnet).
  const currentLedger = (await server.getLatestLedger()).sequence;
  const expirationLedger = currentLedger + 535_000; // ~30 days at ~5s/ledger

  const args: xdr.ScVal[] = [
    new Address(publicKey).toScVal(),                     // from
    new Address(NATIVEFLOW_CONTRACT_ID).toScVal(),        // spender
    nativeToScVal(amount, { type: "i128" }),               // amount
    nativeToScVal(expirationLedger, { type: "u32" }),      // expiration_ledger
  ];

  return buildSignAndSubmit(publicKey, tokenContract, "approve", args);
}

// ---------------------------------------------------------------------------
// Protocol Subscription (Transaction 2)
// ---------------------------------------------------------------------------

export interface SubscriptionParams {
  /** The subscriber's (user's) public key */
  subscriber: string;
  /** The merchant's Stellar public key */
  merchant: string;
  /** The Soroban token contract address for payment */
  tokenAddress: string;
  /** The subscription amount per interval (in base units) */
  amount: bigint;
  /** The charge interval in seconds */
  interval: number;
  /** The keeper bounty — incentive for keeper bots (in base units) */
  keeperBounty: bigint;
}

/**
 * Invoke the `subscribe` function on the NativeFlow contract.
 *
 * @param params – subscription parameters
 */
export async function subscribe(
  params: SubscriptionParams
): Promise<rpc.Api.GetTransactionResponse> {
  // Validate inputs
  if (!isValidStellarPublicKey(params.subscriber)) {
    throw new Error('Invalid subscriber public key');
  }
  if (!isValidStellarPublicKey(params.merchant)) {
    throw new Error('Invalid merchant public key');
  }
  if (!isValidContractId(params.tokenAddress)) {
    throw new Error('Invalid token contract address');
  }
  validateAmount(params.amount);
  if (!Number.isInteger(params.interval) || params.interval <= 0) {
    throw new Error('Interval must be a positive integer (seconds)');
  }

  const nativeflowContract = new Contract(NATIVEFLOW_CONTRACT_ID);

  const args: xdr.ScVal[] = [
    new Address(params.subscriber).toScVal(),       // subscriber
    new Address(params.merchant).toScVal(),          // merchant
    new Address(params.tokenAddress).toScVal(),      // token
    nativeToScVal(params.amount, { type: "i128" }),  // amount
    nativeToScVal(params.interval, { type: "u32" }), // interval (seconds)
    nativeToScVal(params.keeperBounty, { type: "i128" }), // keeper_bounty
  ];

  return buildSignAndSubmit(
    params.subscriber,
    nativeflowContract,
    "subscribe",
    args
  );
}

// ---------------------------------------------------------------------------
// Full Subscription Handshake (Chained Transactions)
// ---------------------------------------------------------------------------

export interface SubscriptionHandshakeParams {
  /** The subscriber's (user's) public key */
  publicKey: string;
  /** The merchant's Stellar public key */
  merchant: string;
  /** The Soroban token contract address */
  tokenAddress: string;
  /** The subscription amount per interval (in base units, e.g. 10_000_000 = 1 USDC) */
  amount: bigint;
  /** The charge interval in seconds (e.g. 2592000 for ~30 days) */
  interval: number;
  /** The keeper bounty (in base units) */
  keeperBounty: bigint;
}

export interface HandshakeResult {
  approvalTxHash: string;
  subscriptionTxHash: string;
}

/**
 * Execute the full subscription handshake:
 *   1. Approve the NativeFlow contract to pull tokens
 *   2. Invoke the `subscribe` method on the NativeFlow contract
 *
 * Both transactions are signed by the user via Freighter.
 */
export async function executeSubscriptionHandshake(
  params: SubscriptionHandshakeParams
): Promise<HandshakeResult> {
  // --- Transaction 1: Token Approval ---
  const approvalResult = await approveTokenSpend(
    params.publicKey,
    params.tokenAddress,
    params.amount * BigInt(12) // Approve 12x the amount for 12 payment cycles
  );

  // --- Transaction 2: Protocol Subscription ---
  const subscriptionResult = await subscribe({
    subscriber: params.publicKey,
    merchant: params.merchant,
    tokenAddress: params.tokenAddress,
    amount: params.amount,
    interval: params.interval,
    keeperBounty: params.keeperBounty,
  });

  return {
    approvalTxHash: (approvalResult && (approvalResult as any).hash) || "submitted",
    subscriptionTxHash: (subscriptionResult && (subscriptionResult as any).hash) || "submitted",
  };
}
