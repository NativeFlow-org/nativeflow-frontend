'use client';

import React, { useState } from 'react';
import { useWallet } from '@/context/WalletContext';

/* ------------------------------------------------------------------ */
/*  Mock Data                                                          */
/* ------------------------------------------------------------------ */

const MOCK_SUBSCRIPTIONS = [
  {
    id: 1,
    subscriber: 'GBXK7T...Q4WRFM',
    token: 'USDC',
    amount: '$49.99',
    interval: 'Monthly',
    status: 'Active',
    nextCharge: '2026-07-04',
  },
  {
    id: 2,
    subscriber: 'GCPW2L...N8HJKD',
    token: 'XLM',
    amount: '$29.00',
    interval: 'Monthly',
    status: 'Active',
    nextCharge: '2026-07-01',
  },
  {
    id: 3,
    subscriber: 'GDJF9M...V2XTPA',
    token: 'USDC',
    amount: '$99.99',
    interval: 'Quarterly',
    status: 'Active',
    nextCharge: '2026-08-15',
  },
  {
    id: 4,
    subscriber: 'GAHY4R...EKWQ3B',
    token: 'USDC',
    amount: '$12.00',
    interval: 'Weekly',
    status: 'Active',
    nextCharge: '2026-06-11',
  },
  {
    id: 5,
    subscriber: 'GBRL6Z...M9YNFT',
    token: 'XLM',
    amount: '$75.00',
    interval: 'Monthly',
    status: 'Active',
    nextCharge: '2026-07-02',
  },
];

const CHECKOUT_LINK = 'https://pay.nativeflow.io/checkout/m_8f3a2x9k7b';

const INTEGRATION_CODE = `import { NativeFlow } from '@nativeflow/sdk';

const nf = new NativeFlow({
  merchantId: 'm_8f3a2x9k7b',
  network: 'mainnet',
});

// Create a subscription checkout
const checkout = await nf.createCheckout({
  plan: 'premium-monthly',
  amount: '49.99',
  token: 'USDC',
  interval: 'monthly',
});

// Redirect subscriber to hosted checkout
window.location.href = checkout.url;`;

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function TrendArrow({ direction }: { direction: 'up' | 'down' }) {
  return direction === 'up' ? (
    <svg
      className="w-4 h-4 text-emerald-400"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  ) : (
    <svg
      className="w-4 h-4 text-red-400"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25"
      />
    </svg>
  );
}

function StatCard({
  label,
  value,
  trend,
  trendLabel,
  accentColor,
  icon,
}: {
  label: string;
  value: string;
  trend: 'up' | 'down';
  trendLabel: string;
  accentColor: string;
  icon: React.ReactNode;
}) {
  const borderGlow: Record<string, string> = {
    emerald: 'hover:shadow-emerald-500/10',
    purple: 'hover:shadow-purple-500/10',
    cyan: 'hover:shadow-cyan-500/10',
  };
  const trendColors: Record<string, string> = {
    emerald: 'text-emerald-400',
    purple: 'text-purple-400',
    cyan: 'text-cyan-400',
  };

  return (
    <div
      className={`
        group relative rounded-xl border border-border/60 bg-card/60 p-6 backdrop-blur-lg
        transition-all duration-300 ease-out
        hover:scale-[1.03] hover:border-white/20
        hover:shadow-2xl ${borderGlow[accentColor] ?? ''}
      `}
    >
      {/* Accent glow */}
      <div
        className={`
          absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100
          transition-opacity duration-500 blur-sm -z-10
          ${accentColor === 'emerald' ? 'bg-gradient-to-br from-emerald-500/20 to-transparent' : ''}
          ${accentColor === 'purple' ? 'bg-gradient-to-br from-purple-500/20 to-transparent' : ''}
          ${accentColor === 'cyan' ? 'bg-gradient-to-br from-cyan-500/20 to-transparent' : ''}
        `}
      />

      <div className="flex items-start justify-between mb-4">
        <div className="rounded-lg bg-primary/10 p-2">{icon}</div>
        <div className="flex items-center gap-1">
          <TrendArrow direction={trend} />
          <span className={`text-xs font-medium ${trendColors[accentColor] ?? 'text-muted-foreground'}`}>
            {trendLabel}
          </span>
        </div>
      </div>

      <p className="mb-1 text-sm text-muted-foreground">{label}</p>
      <p className="text-3xl font-bold tracking-tight text-foreground">{value}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function MerchantDashboard() {
  const { publicKey } = useWallet();
  const [linkCopied, setLinkCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const merchantAddress = publicKey
    ? `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`
    : 'Not connected';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(CHECKOUT_LINK);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(INTEGRATION_CODE);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* -------------------------------------------------------- */}
        {/*  Header                                                   */}
        {/* -------------------------------------------------------- */}
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-primary/70">Merchant portal</p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Manage revenue without losing the room.
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Monitor active subscribers, track renewal health, and wire NativeFlow into your product without a dashboard that feels busy.
          </p>
          <p className="text-sm text-gray-400">
            Merchant&nbsp;
            <span className="font-mono text-foreground">{merchantAddress}</span>
          </p>
        </div>

        {/* -------------------------------------------------------- */}
        {/*  Stats Cards                                              */}
        {/* -------------------------------------------------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            label="Active Subscriptions"
            value="24"
            trend="up"
            trendLabel="+12%"
            accentColor="emerald"
            icon={
              <svg
                className="w-5 h-5 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                />
              </svg>
            }
          />

          <StatCard
            label="Monthly Revenue"
            value="$1,240.00"
            trend="up"
            trendLabel="+8.3%"
            accentColor="purple"
            icon={
              <svg
                className="w-5 h-5 text-purple-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
          />

          <StatCard
            label="Avg. Subscription"
            value="$51.67"
            trend="up"
            trendLabel="+2.1%"
            accentColor="cyan"
            icon={
              <svg
                className="w-5 h-5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                />
              </svg>
            }
          />
        </div>

        {/* -------------------------------------------------------- */}
        {/*  Active Subscriptions Table                               */}
        {/* -------------------------------------------------------- */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Active Subscriptions
          </h2>

          <div className="overflow-hidden rounded-xl border border-border/60 bg-card/55">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border/60 bg-background/20">
                    <th className="px-6 py-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Subscriber
                    </th>
                    <th className="px-6 py-4 font-medium text-gray-400 uppercase tracking-wider text-xs">
                      Token
                    </th>
                    <th className="px-6 py-4 font-medium text-gray-400 uppercase tracking-wider text-xs">
                      Amount
                    </th>
                    <th className="px-6 py-4 font-medium text-gray-400 uppercase tracking-wider text-xs">
                      Interval
                    </th>
                    <th className="px-6 py-4 font-medium text-gray-400 uppercase tracking-wider text-xs">
                      Status
                    </th>
                    <th className="px-6 py-4 font-medium text-gray-400 uppercase tracking-wider text-xs">
                      Next Charge
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {MOCK_SUBSCRIPTIONS.map((sub, idx) => (
                    <tr
                      key={sub.id}
                      className={`
                        transition-colors duration-200 hover:bg-muted/30
                        ${idx % 2 === 1 ? 'bg-background/20' : ''}
                      `}
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-mono text-muted-foreground">
                        {sub.subscriber}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-foreground">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted/30 px-2.5 py-0.5 text-xs font-medium">
                          {sub.token}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-foreground">
                        {sub.amount}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                        {sub.interval}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                          {sub.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">
                        {sub.nextCharge}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------- */}
        {/*  Integration & Webhook Grid                               */}
        {/* -------------------------------------------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ---- Quick Integration -------------------------------- */}
          <div className="space-y-5 rounded-xl border border-border/60 bg-card/55 p-6 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <svg
                  className="h-5 w-5 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Quick Integration
              </h3>
            </div>

            {/* Checkout link */}
            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Checkout Link
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate rounded-lg border border-border/60 bg-background/60 px-4 py-2.5 font-mono text-sm text-primary">
                  {CHECKOUT_LINK}
                </div>
                <button
                  onClick={handleCopyLink}
                  className={`
                    shrink-0 px-4 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-200 cursor-pointer
                    ${
                      linkCopied
                        ? 'border border-primary/30 bg-primary/10 text-primary'
                        : 'border border-border/60 bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground'
                    }
                  `}
                >
                  {linkCopied ? (
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Copied
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184"
                        />
                      </svg>
                      Copy
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Code snippet */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  SDK Integration
                </label>
                <button
                  onClick={handleCopyCode}
                  className={`
                    text-xs px-2.5 py-1 rounded-md transition-all duration-200 cursor-pointer
                    ${
                      codeCopied
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    }
                  `}
                >
                  {codeCopied ? 'Copied!' : 'Copy code'}
                </button>
              </div>

              <div className="bg-gray-950/80 rounded-lg border border-white/5 p-4 overflow-x-auto">
                <pre className="text-sm leading-relaxed font-mono">
                  <code>
                    <span className="text-purple-400">import</span>
                    <span className="text-gray-300">{' { '}</span>
                    <span className="text-cyan-300">NativeFlow</span>
                    <span className="text-gray-300">{' } '}</span>
                    <span className="text-purple-400">from</span>
                    <span className="text-emerald-300">{" '@nativeflow/sdk'"}</span>
                    <span className="text-gray-500">;</span>
                    {'\n\n'}
                    <span className="text-purple-400">const</span>
                    <span className="text-cyan-300"> nf</span>
                    <span className="text-gray-400"> = </span>
                    <span className="text-purple-400">new</span>
                    <span className="text-yellow-300"> NativeFlow</span>
                    <span className="text-gray-300">{'({'}</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">merchantId</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'m_8f3a2x9k7b'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">network</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'mainnet'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'}'}</span>
                    <span className="text-gray-300">)</span>
                    <span className="text-gray-500">;</span>
                    {'\n\n'}
                    <span className="text-gray-500">{'// Create a subscription checkout'}</span>
                    {'\n'}
                    <span className="text-purple-400">const</span>
                    <span className="text-cyan-300"> checkout</span>
                    <span className="text-gray-400"> = </span>
                    <span className="text-purple-400">await</span>
                    <span className="text-gray-300"> nf.</span>
                    <span className="text-yellow-300">createCheckout</span>
                    <span className="text-gray-300">{'({'}</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">plan</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'premium-monthly'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">amount</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'49.99'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">token</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'USDC'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'  '}</span>
                    <span className="text-gray-300">interval</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-emerald-300">{"'monthly'"}</span>
                    <span className="text-gray-500">,</span>
                    {'\n'}
                    <span className="text-gray-300">{'}'}</span>
                    <span className="text-gray-300">)</span>
                    <span className="text-gray-500">;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* ---- Webhook Setup ------------------------------------ */}
          <div className="bg-gray-800/30 backdrop-blur-lg rounded-xl border border-white/10 p-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <svg
                  className="w-5 h-5 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">
                Webhook Setup
              </h3>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between bg-emerald-500/5 rounded-lg border border-emerald-500/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-sm font-medium text-emerald-400">
                  Connected
                </span>
              </div>
              <span className="text-xs text-gray-500">
                Last ping: 2 min ago
              </span>
            </div>

            {/* Webhook URL */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Endpoint URL
              </label>
              <div className="bg-gray-900/60 rounded-lg border border-white/5 px-4 py-3 font-mono text-sm text-gray-300 break-all">
                https://api.yourstore.com/webhooks/nativeflow
              </div>
            </div>

            {/* Events */}
            <div className="space-y-3">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Subscribed Events
              </label>
              <div className="space-y-2">
                {[
                  { event: 'subscription.created', active: true },
                  { event: 'subscription.renewed', active: true },
                  { event: 'subscription.cancelled', active: true },
                  { event: 'payment.failed', active: false },
                ].map((item) => (
                  <div
                    key={item.event}
                    className="flex items-center justify-between bg-white/[0.02] rounded-lg px-4 py-2.5 border border-white/5"
                  >
                    <span className="font-mono text-sm text-gray-300">
                      {item.event}
                    </span>
                    <div
                      className={`
                        w-9 h-5 rounded-full transition-colors duration-200 relative cursor-pointer
                        ${item.active ? 'bg-emerald-500/60' : 'bg-gray-600/60'}
                      `}
                    >
                      <div
                        className={`
                          absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm
                          transition-transform duration-200
                          ${item.active ? 'translate-x-4' : 'translate-x-0.5'}
                        `}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Webhook Secret */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Signing Secret
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-900/60 rounded-lg border border-white/5 px-4 py-2.5 font-mono text-sm text-gray-500 tracking-widest">
                  whsec_••••••••••••••••
                </div>
                <button className="shrink-0 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer">
                  Reveal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
