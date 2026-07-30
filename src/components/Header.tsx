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
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/70 bg-card/70 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:bg-card">
                NF
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-[0.22em] text-foreground">NativeFlow</div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Recurring payments</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              <a href="#surfaces" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Surfaces
              </a>
              <a href="#surfaces" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                Product
              </a>
              <Link href="/roadmap" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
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
                className="relative inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-5 py-2 text-sm font-medium text-muted-foreground cursor-wait"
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
                className="group relative inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/40 hover:bg-card hover:scale-[1.03] active:scale-[0.97]"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>

                <span className="font-mono tracking-tight">
                  {truncateKey(publicKey)}
                </span>

                <span className="text-[10px] uppercase tracking-widest text-primary">
                  Connected
                </span>
              </AnimatedButton>
            )}

            {/* Disconnected */}
            {!isLoading && !isConnected && (
              <AnimatedButton
                onClick={connect}
                className="group relative inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[0_12px_40px_rgba(57,105,255,0.18)] transition-colors hover:bg-primary/90"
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
