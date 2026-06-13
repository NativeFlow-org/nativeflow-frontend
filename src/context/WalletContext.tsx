'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import {
  connectWallet,
  getConnectedPublicKey,
  isFreighterAvailable,
} from '@/utils/stellar';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface WalletContextType {
  /** Stellar public key of the connected wallet, or null when disconnected. */
  publicKey: string | null;
  /** Convenience boolean – true when publicKey is present. */
  isConnected: boolean;
  /** True while a connect / auto-connect attempt is in-flight. */
  isLoading: boolean;
  /** Human-readable error from the last failed operation, or null. */
  error: string | null;
  /** Prompt Freighter to connect and store the public key. */
  connect: () => Promise<void>;
  /** Clear local wallet state (does NOT revoke Freighter permissions). */
  disconnect: () => void;
}

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

const WalletContext = createContext<WalletContextType | undefined>(undefined);

/* ------------------------------------------------------------------ */
/*  Provider                                                           */
/* ------------------------------------------------------------------ */

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isConnected = publicKey !== null;

  /* ---- connect --------------------------------------------------- */
  const connect = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const available = await isFreighterAvailable();
      if (!available) {
        throw new Error(
          'Freighter wallet extension not detected. Please install Freighter to continue.',
        );
      }

      const key = await connectWallet();
      setPublicKey(key);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(message);
      setPublicKey(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /* ---- disconnect ------------------------------------------------ */
  const disconnect = useCallback(() => {
    setPublicKey(null);
    setError(null);
  }, []);

  /* ---- auto-connect on mount ------------------------------------- */
  useEffect(() => {
    let cancelled = false;

    async function autoConnect() {
      // Only attempt if Freighter is present
      try {
        const available = await isFreighterAvailable();
        if (!available) return;
      } catch {
        // If the availability check fails, bail silently
        return;
      }

      setIsLoading(true);

      try {
        const key = await getConnectedPublicKey();

        if (!cancelled && key) {
          setPublicKey(key);
        }
      } catch {
        // Silently ignore – user hasn't approved yet or Freighter is locked.
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    autoConnect();

    return () => {
      cancelled = true;
    };
  }, []);

  /* ---- render ---------------------------------------------------- */
  const value: WalletContextType = {
    publicKey,
    isConnected,
    isLoading,
    error,
    connect,
    disconnect,
  };

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/*  Hook                                                               */
/* ------------------------------------------------------------------ */

export function useWallet(): WalletContextType {
  const context = useContext(WalletContext);

  if (context === undefined) {
    throw new Error('useWallet must be used within a <WalletProvider>');
  }

  return context;
}
