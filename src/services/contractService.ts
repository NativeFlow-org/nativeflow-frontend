import type { Subscription, Merchant, TransactionResult } from "@/types/contracts";

/**
 * Contract service (stub)
 *
 * TODO: Replace mock implementations with real calls to the Smart Contract repo / Soroban RPC.
 * Expected integrations from Smart Contract repo:
 *  - A strongly-typed TypeScript client (or OpenAPI/GraphQL) exposing methods:
 *      getSubscription(id): Promise<Subscription>
 *      createSubscription(payload): Promise<TransactionResult>
 *      listMerchantSubscriptions(merchant): Promise<Subscription[]>
 *  - If the Smart Contract repo provides a generated client, import it here and forward calls.
 */

export async function getSubscriptionMock(id: string): Promise<Subscription> {
  // Mocked shape — matches src/types/contracts.ts
  return {
    id,
    subscriber: "GABCD...MOCK",
    merchant: "GMERCH...MOCK",
    token: { symbol: "USDC", decimals: 6, contractId: undefined },
    amount: "9.99",
    cron: null,
    nextPaymentTs: Date.now() + 1000 * 60 * 60 * 24,
    status: "active",
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 30,
  };
}

export async function createSubscriptionMock(payload: Partial<Subscription>): Promise<TransactionResult> {
  // TODO: Smart Contract repo should return TransactionResult-like shape
  return {
    txHash: "0xMOCKEDTXHASH",
    success: true,
    message: "Mock subscription created. Replace with real TX result from Soroban RPC.",
    raw: payload,
  };
}

export async function listMerchantSubscriptionsMock(merchant: string): Promise<Subscription[]> {
  return [
    await getSubscriptionMock("sub_mock_1"),
    await getSubscriptionMock("sub_mock_2"),
  ];
}
