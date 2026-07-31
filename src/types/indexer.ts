/**
 * Types for Indexer / Backend data. The Indexer repo should provide endpoints
 * or a GraphQL Subgraph returning shapes compatible with these interfaces.
 *
 * TODO: Coordinate with Indexer team to confirm precise field names and time series formats.
 */

export interface TVLMetric {
  tvl: number; // total value locked in protocol (in quote currency, e.g., USD)
  change24h: number; // percent change over last 24h
}

export interface RevenueMetrics {
  totalRevenueUSD: number;
  revenue7dUSD: number;
  revenue30dUSD: number;
  revenueByMerchant?: Record<string, number>; // merchant address -> revenue
}

export interface SubscriptionStats {
  totalSubscriptions: number;
  active: number;
  paused: number;
  cancelled: number;
}

export interface IndexerMetrics {
  tvl?: TVLMetric;
  revenue?: RevenueMetrics;
  subscriptions?: SubscriptionStats;
  lastUpdatedAt?: number; // unix epoch ms
}

export interface TimelineMilestone {
  id: string;
  title: string;
  description?: string;
  targetDate?: string; // ISO date string
  status: "completed" | "in_progress" | "upcoming";
}
