'use client';

import { useWallet } from '@/context/WalletContext';
import AnimatedButton from '@/components/AnimatedButton';

function truncateKey(key: string): string {
  if (key.length <= 8) return key;
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export default function Header() {
  const { publicKey, isConnected, isLoading, error, connect, disconnect } = useWallet();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* ---- Left: Logo & Tagline ---- */}
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent select-none">
              NativeFlow
            </span>
            <span className="hidden sm:inline-block text-xs text-gray-500 tracking-wide">
              Decentralized Subscriptions
            </span>
            <a href="/roadmap" className="ml-4 text-sm text-gray-300 hover:text-white transition">Roadmap</a>
          </div>

          {/* ---- Right: Wallet Button ---- */}
          <div className="flex items-center gap-3">
            {/* Error tooltip */}
            {error && (
              <span className="text-xs text-red-400 max-w-48 truncate hidden sm:block">
                {error}
              </span>
            )}

            {/* Loading / Connecting */}
            {isLoading && (
              <AnimatedButton
                disabled
                className="relative inline-flex items-center gap-2 rounded-lg bg-gray-800 px-5 py-2 text-sm font-medium text-gray-400 cursor-wait"
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-purple-500" />
                </span>
                Connecting…
              </AnimatedButton>
            )}

            {/* Connected */}
            {!isLoading && isConnected && publicKey && (
              <AnimatedButton
                onClick={disconnect}
                className="group relative inline-flex items-center gap-2 rounded-lg border border-white/10 bg-gray-800/60 px-4 py-2 text-sm font-medium text-gray-200 transition-all duration-300 hover:border-purple-500/40 hover:bg-gray-800 hover:scale-[1.03] active:scale-[0.97]"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>

                <span className="font-mono tracking-tight">
                  {truncateKey(publicKey)}
                </span>

                <span className="text-[10px] uppercase tracking-widest text-emerald-400/80">
                  Connected
                </span>
              </AnimatedButton>
            )}

            {/* Disconnected */}
            {!isLoading && !isConnected && (
              <AnimatedButton
                onClick={connect}
                className="group relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:scale-[1.05] hover:shadow-purple-500/40 active:scale-[0.97]"
              >
                <span className="pointer-events-none absolute -inset-0.5 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-60" />
                <span className="relative">Connect Wallet</span>
              </AnimatedButton>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
