import { useEffect, useState } from "react";
import type { IndexerMetrics } from "@/types/indexer";
import { fetchMetricsMock } from "@/services/indexerService";

/**
 * useIndexerMetrics
 * Hook stub that returns indexer metrics and refresh helpers.
 *
 * TODO: Replace mock implementation with real HTTP/GraphQL client pointed at the Indexer repo.
 * Expected behavior from Indexer:
 *  - Endpoint `/metrics` returning IndexerMetrics
 *  - Support for polling or websockets for live updates
 */
export function useIndexerMetrics(pollIntervalMs: number | null = null) {
  const [metrics, setMetrics] = useState<IndexerMetrics | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    let timer: any = null;
    async function load() {
      setLoading(true);
      try {
        const res = await fetchMetricsMock();
        if (!mounted) return;
        setMetrics(res);
      } catch (err) {
        if (!mounted) return;
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    }
    load();
    if (pollIntervalMs) {
      timer = setInterval(load, pollIntervalMs);
    }
    return () => {
      mounted = false;
      if (timer) clearInterval(timer);
    };
  }, [pollIntervalMs]);

  return { metrics, loading, error, refresh: () => fetchMetricsMock() };
}
