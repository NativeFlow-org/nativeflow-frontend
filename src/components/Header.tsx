'use client';

import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';
import AnimatedButton from '@/components/AnimatedButton';

function truncateKey(key: string): string {
  if (key.length <= 8) return key;
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export default function Header() {
  const { publicKey, isConnected, isLoading, error, connect, disconnect } = useWallet();

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#090b12]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold tracking-tight text-white transition-colors group-hover:bg-white/10">
                NF
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-[0.22em] text-white">NativeFlow</div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-gray-400">Recurring payments</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              <a href="#surfaces" className="text-sm text-gray-300 transition-colors hover:text-white">
                Surfaces
              </a>
              <a href="#surfaces" className="text-sm text-gray-300 transition-colors hover:text-white">
                Product
              </a>
              <Link href="/roadmap" className="text-sm text-gray-300 transition-colors hover:text-white">
                Roadmap
              </Link>
            </nav>
          </div>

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
                className="group relative inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_rgba(255,255,255,0.08)] transition-colors hover:bg-cyan-100"
              >
                <span className="relative">Connect wallet</span>
              </AnimatedButton>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
