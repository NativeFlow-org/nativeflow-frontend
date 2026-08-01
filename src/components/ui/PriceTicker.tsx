'use client';

import { motion } from 'framer-motion';

type TickerItem = {
  symbol: string;
  price: string;
  change: string;
  positive: boolean;
};

const DEFAULT_ITEMS: TickerItem[] = [
  { symbol: 'XLM', price: '$0.124', change: '+2.4%', positive: true },
  { symbol: 'USDC', price: '$1.000', change: '+0.01%', positive: true },
  { symbol: 'BTC', price: '$67,842', change: '-1.2%', positive: false },
  { symbol: 'ETH', price: '$3,421', change: '+0.8%', positive: true },
  { symbol: 'SOL', price: '$148.20', change: '+3.1%', positive: true },
  { symbol: 'USDC/XLM', price: '8.06', change: '-0.3%', positive: false },
];

type PriceTickerProps = {
  items?: TickerItem[];
  speed?: number;
};

export default function PriceTicker({ items = DEFAULT_ITEMS, speed = 30 }: PriceTickerProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-glass-border bg-glass-bg py-2 backdrop-blur-md"
      aria-label="Live price ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-dark to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-dark to-transparent" />

      <motion.div
        className="flex w-max gap-8 px-4"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        style={{ willChange: 'transform' }}
      >
        {doubled.map((item, i) => (
          <div key={`${item.symbol}-${i}`} className="flex shrink-0 items-center gap-3 text-sm">
            <span className="font-semibold text-foreground">{item.symbol}</span>
            <span className="font-mono tabular-nums text-muted-foreground">{item.price}</span>
            <span className={item.positive ? 'text-emerald-400' : 'text-red-400'}>{item.change}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
