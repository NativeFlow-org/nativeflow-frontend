/**
 * NativeFlow Protocol Constants
 *
 * Central configuration for all contract addresses, network parameters,
 * and protocol settings used throughout the application.
 */

/** Soroban Testnet RPC endpoint */
export const SOROBAN_RPC_URL = "https://soroban-testnet.stellar.org";

/** Stellar Testnet Horizon URL */
export const HORIZON_URL = "https://horizon-testnet.stellar.org";

/** Stellar Testnet network passphrase */
export const NETWORK_PASSPHRASE = "Test SDF Network ; September 2015";

/** NativeFlow Protocol Contract ID (deployed on Testnet) */
export const NATIVEFLOW_CONTRACT_ID =
  "CAX3DPOZCQCDEMDJNHDZ5ZRG4NJVLNOUKIBLDRXUSQQJ4MEEFKQGM3RS";

/**
 * Testnet token contract addresses.
 * These are Soroban-wrapped SAC (Stellar Asset Contract) addresses
 * for common testnet assets.
 */
export const TESTNET_TOKENS: Record<string, { address: string; symbol: string; decimals: number }> = {
  USDC: {
    address: "CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA",
    symbol: "USDC",
    decimals: 7,
  },
  XLM: {
    address: "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2EZ6YYJ2",
    symbol: "XLM",
    decimals: 7,
  },
};

/** Default transaction timeout in seconds */
export const TX_TIMEOUT_SEC = 30;

/** Default base fee in stroops */
export const BASE_FEE = "100";
