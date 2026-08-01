'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useWallet } from '@/context/WalletContext';
import AnimatedButton from '@/components/AnimatedButton';

function truncateKey(key: string): string {
  if (key.length <= 8) return key;
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export default function Header() {
  const { publicKey, isConnected, isLoading, error, connect, disconnect } = useWallet();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 glass transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-glass-border shadow-glow-sm'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="leading-tight" aria-label="NativeFlow home">
              <div className="text-sm font-semibold tracking-[0.2em] text-foreground">NativeFlow</div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Recurring payments</div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
              <a href="#surfaces" className="text-sm text-muted-foreground transition-colors hover:text-brand-primary">
                Surfaces
              </a>
              <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-brand-primary">
                Product
              </a>
              <Link href="/roadmap" className="text-sm text-muted-foreground transition-colors hover:text-brand-primary">
                Roadmap
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {error && (
              <span className="hidden max-w-48 truncate text-xs text-destructive sm:block" role="alert">
                {error}
              </span>
            )}

            {isLoading && (
              <AnimatedButton
                disabled
                aria-label="Connecting wallet"
                className="inline-flex min-h-11 cursor-wait items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-5 py-2 text-sm font-medium text-muted-foreground"
              >
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary/40 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-primary" />
                </span>
                Connecting…
              </AnimatedButton>
            )}

            {!isLoading && isConnected && publicKey && (
              <AnimatedButton
                onClick={disconnect}
                aria-label={`Disconnect wallet ${truncateKey(publicKey)}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-glass-border bg-glass-bg px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand-primary/40 hover:shadow-glow-sm"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-primary/40 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-primary" />
                </span>
                <span className="font-mono tracking-tight">{truncateKey(publicKey)}</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-primary">Connected</span>
              </AnimatedButton>
            )}

            {!isLoading && !isConnected && (
              <AnimatedButton
                onClick={connect}
                aria-label="Connect wallet"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-primary/90 hover:shadow-glow-sm"
              >
                Connect wallet
              </AnimatedButton>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
