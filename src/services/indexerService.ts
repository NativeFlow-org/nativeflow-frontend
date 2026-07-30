import type { IndexerMetrics, TimelineMilestone } from "@/types/indexer";

/**
 * Indexer service (stub)
 *
 * TODO: The Indexer/Backend repo should expose a stable HTTP/GraphQL API returning IndexerMetrics.
 * Expected endpoints:
 *  - GET /metrics -> IndexerMetrics
 *  - GET /subscriptions?merchant=... -> list of subscriptions and aggregates
 *  - GET /timeline -> TimelineMilestone[]
 *
 * Implementation guidance for Indexer team:
 *  - Provide numeric values in USD for revenue/tvl where relevant
 *  - Provide pagination or date-range parameters for time series
 */

export async function fetchMetricsMock(): Promise<IndexerMetrics> {
  return {
    tvl: { tvl: 123456.78, change24h: 1.2 },
    revenue: {
      totalRevenueUSD: 54321.0,
      revenue7dUSD: 4200.0,
      revenue30dUSD: 15000.0,
      revenueByMerchant: { "GMERCH...MOCK": 3200 },
    },
    subscriptions: { totalSubscriptions: 1200, active: 1000, paused: 150, cancelled: 50 },
    lastUpdatedAt: Date.now(),
  };
}

export async function fetchTimelineMock(): Promise<TimelineMilestone[]> {
  return [
    { id: "m1", title: "v1 - MVP Launch", description: "Subscriber + Merchant flows", targetDate: "2026-08-01", status: "completed" },
    { id: "m2", title: "v2 - Analytics & Indexer", description: "Add indexer-backed analytics endpoints", targetDate: "2026-09-15", status: "in_progress" },
    { id: "m3", title: "v3 - Onchain Automation", description: "Automation of payments + webhooks", targetDate: "2026-11-01", status: "upcoming" },
  ];
}
