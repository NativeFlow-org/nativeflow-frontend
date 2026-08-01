'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, BarChart3, Code2 } from 'lucide-react';
import Header from '@/components/Header';
import SubscribeForm from '@/components/SubscribeForm';
import MerchantDashboard from '@/components/MerchantDashboard';
import TextReveal from '@/components/ui/TextReveal';
import ParallaxBlob from '@/components/ui/ParallaxBlob';
import MagneticButton from '@/components/ui/MagneticButton';
import BorderBeamCard from '@/components/ui/BorderBeamCard';
import CountUp from '@/components/ui/CountUp';
import PriceTicker from '@/components/ui/PriceTicker';

const SURFACES = { spring: { type: 'spring' as const, stiffness: 320, damping: 28 }, offsetY: 20 };

const FEATURES = [
  {
    eyebrow: 'Subscribers',
    title: 'Set it once. Let the chain handle the rest.',
    body: 'A focused approval and subscription flow that makes recurring payments feel trustworthy and predictable.',
    bullets: ['Clean wallet connection state', 'Clear token approval timeline', 'Readable status feedback on every action'],
    icon: Users,
    delay: 0.04,
  },
  {
    eyebrow: 'Merchants',
    title: 'See revenue like a product team, not a spreadsheet.',
    body: 'Merchants need insight, retries, and shared context. The dashboard should feel like an operating center.',
    bullets: ['Revenue and renewal health', 'Subscription cohorts at a glance', 'Webhook and SDK integration surfaces'],
    icon: BarChart3,
    delay: 0.1,
  },
  {
    eyebrow: 'Developers',
    title: 'Typed hooks for contracts and indexer data.',
    body: 'The frontend should be ready to consume contract results and indexer metrics without waiting on backend wiring.',
    bullets: ['Strong TypeScript contracts', 'Stubbed hooks for backend integration', 'Roadmap and diagnostics ready for real data'],
    icon: Code2,
    delay: 0.16,
  },
];

function KPI({
  label,
  value,
  numericValue,
  prefix = '',
  suffix = '',
  decimals = 0,
  delta,
  delay,
}: {
  label: string;
  value?: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta: string;
  delay: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ ...SURFACES.spring, delay }}
      className="rounded-2xl border border-glass-border bg-glass-bg p-4 backdrop-blur-md"
    >
      <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-mono text-2xl font-semibold tracking-tight text-foreground">
          {numericValue !== undefined ? (
            <CountUp value={numericValue} prefix={prefix} suffix={suffix} decimals={decimals} />
          ) : (
            value
          )}
        </p>
        <span className="rounded-full border border-brand-primary/20 bg-brand-primary/10 px-2.5 py-1 text-[11px] font-medium text-brand-primary">
          {delta}
        </span>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Header />
      <PriceTicker />

      <main className="relative overflow-hidden bg-brand-dark pt-16 text-foreground">
        <ParallaxBlob />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-[0.12]" />
        </div>

        {/* Hero */}
        <section className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="space-y-8">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full border border-glass-border bg-glass-bg px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-md"
              >
                NativeFlow / recurring payments
              </motion.div>

              <TextReveal
                as="h1"
                mode="words"
                delay={0.1}
                text="The subscription rail for products that need trust, not checkout clutter."
                className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl"
              />

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
              >
                NativeFlow gives subscribers a clean on-chain flow, merchants a revenue console, and developers a typed integration surface for contracts, indexers, and wallet state.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <MagneticButton
                  onClick={() => document.getElementById('surfaces')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  aria-label="Explore the product"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-primary/90 hover:shadow-glow-sm"
                >
                  Explore the product
                </MagneticButton>
                <Link
                  href="/roadmap"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-glass-border bg-glass-bg px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-brand-primary/30 hover:shadow-glow-sm"
                >
                  View roadmap
                </Link>
              </motion.div>

              <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                <KPI label="Monthly volume" numericValue={124.8} prefix="$" suffix="k" decimals={1} delta="+12.4%" delay={0.1} />
                <KPI label="Live merchants" numericValue={42} delta="+5" delay={0.14} />
                <KPI label="Active subs" numericValue={1284} delta="96.7%" delay={0.18} />
                <KPI label="Retry rate" numericValue={1.8} suffix="%" decimals={1} delta="-0.4%" delay={0.22} />
              </div>
            </div>

            {/* Control panel */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={SURFACES.spring}
            >
              <div className="relative rounded-[32px] border border-glass-border bg-glass-bg p-4 backdrop-blur-md">
                <div className="rounded-[28px] border border-glass-border bg-brand-dark/60 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">NativeFlow control plane</p>
                      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Recurring revenue, visually calm.</h2>
                    </div>
                    <motion.div
                      animate={reduceMotion ? {} : { scale: [1, 1.04, 1] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="rounded-full border border-brand-primary/20 bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-primary"
                    >
                      Live
                    </motion.div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    <div className="rounded-2xl border border-glass-border bg-glass-bg p-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Subscriber flow</span>
                        <span className="font-mono tabular-nums text-foreground">02 / 02</span>
                      </div>
                      <div className="mt-4 grid gap-2">
                        <div className="h-2 rounded-full bg-glass-border">
                          <motion.div
                            className="h-2 rounded-full bg-brand-primary shadow-glow-sm"
                            initial={{ width: '18%' }}
                            whileInView={{ width: '76%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Revenue', numeric: 124.8, prefix: '$', suffix: 'k', delta: '+12.4% 30d' },
                        { label: 'Renewals', numeric: 96.7, suffix: '%', delta: 'Success rate' },
                        { label: 'Merchants', numeric: 42, delta: 'Active now' },
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ ...SURFACES.spring, delay: 0.1 + index * 0.08 }}
                          className="rounded-2xl border border-glass-border bg-glass-bg p-4"
                        >
                          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{item.label}</p>
                          <p className="mt-3 font-mono text-xl font-semibold tabular-nums text-foreground">
                            <CountUp value={item.numeric} prefix={item.prefix ?? ''} suffix={item.suffix ?? ''} decimals={item.suffix === '%' || item.suffix === 'k' ? 1 : 0} />
                          </p>
                          <p className="mt-1 text-xs text-brand-primary">{item.delta}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bento feature grid */}
        <section id="features" className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SURFACES.spring}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Built for the whole protocol</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Three surfaces, one system.</h2>
          </motion.div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <BorderBeamCard key={feature.eyebrow} {...feature} />
            ))}
          </div>
        </section>

        {/* Product surfaces */}
        <motion.section
          id="surfaces"
          initial={reduceMotion ? false : { opacity: 0, y: SURFACES.offsetY }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={SURFACES.spring}
          className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="rounded-[32px] border border-glass-border bg-glass-bg p-4 backdrop-blur-md"
            >
              <div className="rounded-[28px] border border-glass-border bg-brand-dark/60 p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Subscriber surface</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Create a subscription</h2>
                  </div>
                  <span className="rounded-full border border-glass-border bg-glass-bg px-3 py-1 text-xs text-muted-foreground">
                    Step 1 of 2
                  </span>
                </div>
                <SubscribeForm />
              </div>
            </motion.div>

            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              className="rounded-[32px] border border-glass-border bg-glass-bg p-4 backdrop-blur-md"
            >
              <div className="rounded-[28px] border border-glass-border bg-brand-dark/60 p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-muted-foreground">Merchant surface</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Revenue and renewal control</h2>
                  </div>
                  <Link
                    href="/roadmap"
                    className="rounded-full border border-glass-border bg-glass-bg px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-brand-primary"
                  >
                    Open roadmap
                  </Link>
                </div>
                <MerchantDashboard />
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Closing CTA */}
        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={SURFACES.spring}
          className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[32px] border border-glass-border bg-glass-bg px-6 py-8 backdrop-blur-md sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.3em] text-brand-primary/70">Next step</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                  Treat the homepage like a product launch, not a dashboard shell.
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  The Gleec-inspired structure gives NativeFlow a sharper first impression, while the form and merchant surfaces remain ready for the real protocol data.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  onClick={() => document.getElementById('surfaces')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  aria-label="Try the flows"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-primary/90 hover:shadow-glow-sm"
                >
                  Try the flows
                </MagneticButton>
                <Link
                  href="/roadmap"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-glass-border bg-glass-bg px-5 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:border-brand-primary/30"
                >
                  Roadmap
                </Link>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </>
  );
}
