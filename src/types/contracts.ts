/**
 * Types for Contract-level data returned by the Smart Contract repository
 * These interfaces model the exact shape the frontend expects from Soroban/Contract layer.
 *
 * NOTE: Keep these types strict and change-resistant. The Contract repo should export
 * JSON shapes that match these interfaces.
 */

export type Address = string;

export interface TokenInfo {
  symbol: string; // e.g. "USDC", "XLM"
  decimals: number;
  contractId?: string; // Soroban token contract address (optional for native)
}

export interface Subscription {
  id: string; // unique subscription id (on-chain identifier)
  subscriber: Address;
  merchant: Address;
  token: TokenInfo;
  amount: string; // human-readable amount string (use decimal string to avoid float errors)
  cron?: string | null; // optional cron-like schedule descriptor used by the contract
  nextPaymentTs?: number | null; // unix timestamp of next scheduled payment
  status: "active" | "paused" | "cancelled" | "completed";
  createdAt: number; // unix epoch ms
}

export interface Merchant {
  address: Address;
  name?: string;
  website?: string;
  // metadata field that contracts can return for UI enrichment
  metadata?: Record<string, any>;
}

export interface TransactionResult {
  txHash: string;
  success: boolean;
  message?: string;
  raw?: any; // low-level response from Soroban/Horizon for debugging
}

export interface ContractEvent {
  id: string;
  type: string;
  timestamp: number;
  payload: Record<string, any>;
}
