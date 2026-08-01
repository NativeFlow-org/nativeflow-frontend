'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Users, DollarSign, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWallet } from '@/context/WalletContext';
import TabGroup from '@/components/ui/TabGroup';
import CountUp from '@/components/ui/CountUp';
import SpringModal from '@/components/ui/SpringModal';

const MOCK_SUBSCRIPTIONS = [
  { id: 1, subscriber: 'GBXK7T...Q4WRFM', token: 'USDC', amount: 49.99, interval: 'Monthly', status: 'Active', nextCharge: '2026-07-04' },
  { id: 2, subscriber: 'GCPW2L...N8HJKD', token: 'XLM', amount: 29.0, interval: 'Monthly', status: 'Active', nextCharge: '2026-07-01' },
  { id: 3, subscriber: 'GDJF9M...V2XTPA', token: 'USDC', amount: 99.99, interval: 'Quarterly', status: 'Active', nextCharge: '2026-08-15' },
  { id: 4, subscriber: 'GAHY4R...EKWQ3B', token: 'USDC', amount: 12.0, interval: 'Weekly', status: 'Active', nextCharge: '2026-06-11' },
  { id: 5, subscriber: 'GBRL6Z...M9YNFT', token: 'XLM', amount: 75.0, interval: 'Monthly', status: 'Active', nextCharge: '2026-07-02' },
];

const CHECKOUT_LINK = 'https://pay.nativeflow.io/checkout/m_8f3a2x9k7b';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'integration', label: 'Integration' },
];

type FlashState = Record<number, 'green' | 'red' | null>;

function StatCard({
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  trend,
  trendLabel,
  icon: Icon,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trend: 'up' | 'down';
  trendLabel: string;
  icon: React.ElementType;
}) {
  return (
    <div className="group rounded-xl border border-glass-border bg-glass-bg p-6 backdrop-blur-md transition-shadow hover:shadow-glow-sm">
      <div className="mb-4 flex items-start justify-between">
        <motion.div
          className="rounded-lg border border-glass-border bg-brand-primary/10 p-2"
          whileHover={{ rotate: 6, scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <Icon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
        </motion.div>
        <span className={`text-xs font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
          {trendLabel}
        </span>
      </div>
      <p className="mb-1 text-sm text-muted-foreground">{label}</p>
      <p className="text-3xl font-bold tracking-tight text-foreground">
        <CountUp value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </p>
    </div>
  );
}

export default function MerchantDashboard() {
  const { publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState('overview');
  const [linkCopied, setLinkCopied] = useState(false);
  const [secretModalOpen, setSecretModalOpen] = useState(false);
  const [amounts, setAmounts] = useState<Record<number, number>>(
    Object.fromEntries(MOCK_SUBSCRIPTIONS.map((s) => [s.id, s.amount])),
  );
  const [flashes, setFlashes] = useState<FlashState>({});

  const merchantAddress = publicKey
    ? `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`
    : 'Not connected';

  /* Simulate live price updates */
  useEffect(() => {
    const interval = setInterval(() => {
      const target = MOCK_SUBSCRIPTIONS[Math.floor(Math.random() * MOCK_SUBSCRIPTIONS.length)];
      const delta = (Math.random() - 0.45) * 2;
      const newAmount = Math.max(1, amounts[target.id] + delta);

      setAmounts((prev) => ({ ...prev, [target.id]: parseFloat(newAmount.toFixed(2)) }));
      setFlashes((prev) => ({ ...prev, [target.id]: delta >= 0 ? 'green' : 'red' }));

      setTimeout(() => {
        setFlashes((prev) => ({ ...prev, [target.id]: null }));
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, [amounts]);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CHECKOUT_LINK);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, []);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Merchant portal</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Manage revenue without losing the room.
        </h1>
        <p className="text-sm text-muted-foreground">
          Merchant <span className="font-mono text-foreground">{merchantAddress}</span>
        </p>
      </div>

      <TabGroup tabs={TABS} activeId={activeTab} onChange={setActiveTab} layoutId="merchant-tabs" />

      {activeTab === 'overview' && (
        <div role="tabpanel" id="panel-overview" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Active Subscriptions" value={24} trend="up" trendLabel="+12%" icon={Users} />
          <StatCard label="Monthly Revenue" value={1240} prefix="$" decimals={2} trend="up" trendLabel="+8.3%" icon={DollarSign} />
          <StatCard label="Avg. Subscription" value={51.67} prefix="$" decimals={2} trend="up" trendLabel="+2.1%" icon={BarChart2} />
        </div>
      )}

      {activeTab === 'subscriptions' && (
        <div role="tabpanel" id="panel-subscriptions" className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Active Subscriptions</h2>
          <div className="overflow-hidden rounded-xl border border-glass-border bg-glass-bg backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-glass-border bg-brand-dark/40">
                    {['Subscriber', 'Token', 'Amount', 'Interval', 'Status', 'Next Charge'].map((col) => (
                      <th key={col} className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-glass-border">
                  {MOCK_SUBSCRIPTIONS.map((sub) => (
                    <tr key={sub.id} className="transition-colors hover:bg-brand-primary/5">
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-muted-foreground">{sub.subscriber}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="inline-flex rounded-full border border-glass-border bg-glass-bg px-2.5 py-0.5 text-xs font-medium">
                          {sub.token}
                        </span>
                      </td>
                      <td
                        className={`whitespace-nowrap px-4 py-3 font-medium tabular-nums text-foreground ${
                          flashes[sub.id] === 'green' ? 'flash-green' : flashes[sub.id] === 'red' ? 'flash-red' : ''
                        }`}
                      >
                        ${amounts[sub.id].toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{sub.interval}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/10 px-2.5 py-1 text-xs font-semibold text-brand-primary">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                          {sub.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{sub.nextCharge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'integration' && (
        <div role="tabpanel" id="panel-integration" className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-glass-border bg-glass-bg p-6 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-foreground">Quick Integration</h3>
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Checkout Link</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate rounded-lg border border-glass-border bg-brand-dark/60 px-4 py-2.5 font-mono text-sm text-brand-primary">
                  {CHECKOUT_LINK}
                </div>
                <button
                  onClick={handleCopyLink}
                  aria-label="Copy checkout link"
                  className={`shrink-0 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                    linkCopied
                      ? 'border-brand-primary/30 bg-brand-primary/10 text-brand-primary'
                      : 'border-glass-border bg-brand-dark/60 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {linkCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-glass-border bg-glass-bg p-6 backdrop-blur-md">
            <h3 className="text-lg font-semibold text-foreground">Webhook Setup</h3>
            <div className="flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
              <span className="text-sm font-medium text-emerald-400">Connected</span>
              <span className="text-xs text-muted-foreground">Last ping: 2 min ago</span>
            </div>
            <button
              onClick={() => setSecretModalOpen(true)}
              aria-label="Reveal webhook signing secret"
              className="rounded-lg border border-glass-border bg-brand-dark/60 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-brand-primary/30 hover:text-foreground"
            >
              Reveal signing secret
            </button>
          </div>
        </div>
      )}

      <SpringModal open={secretModalOpen} onClose={() => setSecretModalOpen(false)} title="Webhook Signing Secret">
        <p className="mb-4 text-sm text-muted-foreground">
          Keep this secret secure. Use it to verify webhook payloads from NativeFlow.
        </p>
        <code className="block rounded-lg border border-glass-border bg-brand-dark/60 px-4 py-3 font-mono text-sm text-brand-primary">
          whsec_a8f3k2m9x7b4n1p6q0r5t2w8y3z
        </code>
      </SpringModal>
    </div>
  );
}
