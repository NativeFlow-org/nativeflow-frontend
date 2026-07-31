import { useEffect, useState } from "react";
import type { Subscription } from "@/types/contracts";
import { getSubscriptionMock } from "@/services/contractService";

/**
 * useContractData
 * Hook stub that returns subscription data and lifecycle helpers.
 *
 * TODO: Replace the mock implementation with real contract client calls.
 * Integration expectations for Smart Contract repo:
 *  - Provide an async function `getSubscription(id: string): Promise<Subscription>`
 *  - Provide event listeners or websocket hooks for subscription updates (optional)
 */
export function useContractData(subscriptionId?: string) {
  const [data, setData] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!subscriptionId) return;
    let mounted = true;
    setLoading(true);
    getSubscriptionMock(subscriptionId)
      .then((d) => {
        if (!mounted) return;
        setData(d);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err : new Error(String(err)));
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [subscriptionId]);

  return { data, loading, error, refetch: (id?: string) => id && getSubscriptionMock(id) };
}
