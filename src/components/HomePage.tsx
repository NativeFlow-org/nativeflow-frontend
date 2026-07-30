'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import Header from '@/components/Header';
import AnimatedButton from '@/components/AnimatedButton';
import SubscribeForm from '@/components/SubscribeForm';
import MerchantDashboard from '@/components/MerchantDashboard';

/* ─────────────────────────────────────────────────────────
 * PAGE CONTENT STORYBOARD
 *
 * Static shell (nav / hero CTA) is visible immediately.
 * Secondary surfaces cascade in after the hero settles.
 *
 *    0ms   page shell visible + ambient background starts drifting
 *  120ms   hero eyebrow + headline fade up
 *  320ms   hero CTA row + KPI cards slide in
 *  520ms   control-plane panel appears from the right
 *  760ms   product surfaces reveal
 * 1080ms   closing band and link rail arrive
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  hero: 120,
  ctas: 320,
  panel: 520,
  surfaces: 760,
  closing: 1080,
};

const HERO = {
  spring: { type: 'spring' as const, stiffness: 340, damping: 28 },
  offsetY: 18,
};

const PANEL = {
  spring: { type: 'spring' as const, stiffness: 300, damping: 30 },
  offsetX: 28,
};

const SURFACES = {
  spring: { type: 'spring' as const, stiffness: 320, damping: 28 },
  offsetY: 20,
};

const KPIS = [
  { label: 'Monthly volume', value: '$124.8k', delta: '+12.4%' },
  { label: 'Live merchants', value: '42', delta: '+5' },
  { label: 'Active subs', value: '1,284', delta: '96.7%' },
  { label: 'Retry rate', value: '1.8%', delta: '-0.4%' },
];

function PersonaCard({
  title,
  eyebrow,
  body,
  bullets,
  delay,
}: {
  title: string;
  eyebrow: string;
  body: string;
  bullets: string[];
  delay: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ ...SURFACES.spring, delay }}
      whileHover={reduceMotion ? undefined : { y: -6, rotateX: 2, rotateY: -2 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-150 group-hover:opacity-100 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10" />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/70">{eyebrow}</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-gray-300">{body}</p>
        <ul className="mt-5 space-y-2 text-sm text-gray-200/90">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function KPI({
  label,
  value,
  delta,
  delay,
}: {
  label: string;
  value: string;
  delta: string;
  delay: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SURFACES.spring, delay }}
      className="rounded-2xl border border-white/10 bg-black/20 p-4"
    >
      <p className="text-xs uppercase tracking-[0.24em] text-gray-400">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <motion.p
          initial={false}
          animate={{ y: [0, -1, 0] }}
          transition={reduceMotion ? { duration: 0 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums"
        >
          {value}
        </motion.p>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          {delta}
        </span>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setStage(1), TIMING.hero));
    timers.push(setTimeout(() => setStage(2), TIMING.ctas));
    timers.push(setTimeout(() => setStage(3), TIMING.panel));
    timers.push(setTimeout(() => setStage(4), TIMING.surfaces));
    timers.push(setTimeout(() => setStage(5), TIMING.closing));

    return () => timers.forEach(clearTimeout);
  }, []);

  const pageVisible = (target: number) => stage >= target || reduceMotion;

  return (
    <>
      <Header />

      <main className="relative overflow-hidden bg-[#090b12] pt-20 text-white">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          initial={false}
        >
          <motion.div
            className="absolute -top-32 left-[-8rem] h-80 w-80 rounded-full bg-cyan-500/20 blur-[120px]"
            animate={reduceMotion ? {} : { x: [0, 18, 0], y: [0, 10, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-8 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-violet-500/20 blur-[150px]"
            animate={reduceMotion ? {} : { x: [0, -14, 0], y: [0, 16, 0], scale: [1, 1.04, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]"
            animate={reduceMotion ? {} : { y: [0, 14, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090b12]/10 to-[#090b12]" />
        </motion.div>

        <section className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: HERO.offsetY }}
              animate={pageVisible(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: HERO.offsetY }}
              transition={HERO.spring}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                On-chain recurring payments for Stellar
              </div>

              <div className="space-y-5">
                <motion.h1
                  initial={false}
                  animate={pageVisible(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                  transition={{ ...HERO.spring, delay: 0.08 }}
                  className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl"
                >
                  The subscription rail for products that need trust, not checkout clutter.
                </motion.h1>
                <motion.p
                  initial={false}
                  animate={pageVisible(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ ...HERO.spring, delay: 0.16 }}
                  className="max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
                >
                  NativeFlow gives subscribers a clean on-chain flow, merchants a revenue console, and developers a typed integration surface for contracts, indexers, and wallet state.
                </motion.p>
              </div>

              <motion.div
                initial={false}
                animate={pageVisible(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ ...HERO.spring, delay: 0.26 }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <AnimatedButton
                  onClick={() => document.getElementById('surfaces')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_40px_rgba(255,255,255,0.12)] transition-colors hover:bg-cyan-100"
                >
                  Explore the product
                </AnimatedButton>
                <Link
                  href="/roadmap"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/20 hover:bg-white/10"
                >
                  View roadmap
                </Link>
              </motion.div>

              <motion.div
                initial={false}
                animate={pageVisible(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ ...HERO.spring, delay: 0.34 }}
                className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {KPIS.map((kpi, index) => (
                  <KPI key={kpi.label} {...kpi} delay={0.36 + index * 0.04} />
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: PANEL.offsetX }}
              animate={pageVisible(3) ? { opacity: 1, x: 0 } : { opacity: 0, x: PANEL.offsetX }}
              transition={PANEL.spring}
            >
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
                <motion.div
                  animate={reduceMotion ? {} : { y: [0, -5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-[28px] border border-white/10 bg-[#0f1220]/90 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.26em] text-gray-400">NativeFlow control plane</p>
                      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">Recurring revenue, visually calm.</h2>
                    </div>
                    <motion.div
                      animate={reduceMotion ? {} : { scale: [1, 1.04, 1] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300"
                    >
                      Live
                    </motion.div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="flex items-center justify-between text-sm text-gray-300">
                        <span>Subscriber flow</span>
                        <span className="font-mono text-white tabular-nums">02 / 02</span>
                      </div>
                      <div className="mt-4 grid gap-2">
                        <div className="h-2 rounded-full bg-white/10">
                          <motion.div
                            className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                            initial={{ width: '18%' }}
                            animate={{ width: pageVisible(3) ? '76%' : '18%' }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>Approve token spend</span>
                          <span>Subscription created</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        { label: 'Revenue', value: '$124.8k', delta: '+12.4% 30d', tint: 'text-emerald-300' },
                        { label: 'Renewals', value: '96.7%', delta: 'Success rate', tint: 'text-cyan-300' },
                        { label: 'Merchants', value: '42', delta: 'Active now', tint: 'text-violet-300' },
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                          animate={pageVisible(3) ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                          transition={{ ...SURFACES.spring, delay: 0.34 + index * 0.08 }}
                          className="rounded-2xl border border-white/10 bg-black/20 p-4"
                        >
                          <p className="text-xs uppercase tracking-[0.24em] text-gray-400">{item.label}</p>
                          <p className="mt-3 font-mono text-xl font-semibold tabular-nums text-white">{item.value}</p>
                          <p className={`mt-1 text-xs ${item.tint}`}>{item.delta}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={pageVisible(4) ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={SURFACES.spring}
          >
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Built for the whole protocol</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Three surfaces, one system.</h2>
              </div>
              <p className="hidden max-w-lg text-sm leading-6 text-gray-400 lg:block">
                Borrowing the Everswap feel, but tuned for subscriptions: the experience should read like infrastructure, not a dashboard of random widgets.
              </p>
            </div>
          </motion.div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <PersonaCard
              delay={0.04}
              eyebrow="Subscribers"
              title="Set it once. Let the chain handle the rest."
              body="A focused approval and subscription flow that makes recurring payments feel trustworthy and predictable."
              bullets={['Clean wallet connection state', 'Clear token approval timeline', 'Readable status feedback on every action']}
            />
            <PersonaCard
              delay={0.1}
              eyebrow="Merchants"
              title="See revenue like a product team, not a spreadsheet."
              body="Merchants need insight, retries, and shared context. The dashboard should feel like an operating center."
              bullets={['Revenue and renewal health', 'Subscription cohorts at a glance', 'Webhook and SDK integration surfaces']}
            />
            <PersonaCard
              delay={0.16}
              eyebrow="Developers"
              title="Typed hooks for contracts and indexer data."
              body="The frontend should be ready to consume contract results and indexer metrics without waiting on backend wiring."
              bullets={['Strong TypeScript contracts', 'Stubbed hooks for backend integration', 'Roadmap and diagnostics ready for real data']}
            />
          </div>
        </section>

        <motion.section
          id="surfaces"
          initial={reduceMotion ? false : { opacity: 0, y: SURFACES.offsetY }}
          animate={pageVisible(4) ? { opacity: 1, y: 0 } : { opacity: 0, y: SURFACES.offsetY }}
          transition={SURFACES.spring}
          className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="rounded-[32px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
            >
              <div className="rounded-[28px] border border-white/10 bg-[#0d1020] p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-cyan-300/70">Subscriber surface</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Create a subscription</h2>
                  </div>
                  <motion.span
                    animate={reduceMotion ? {} : { opacity: [0.72, 1, 0.72] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                  >
                    Step 1 of 2
                  </motion.span>
                </div>
                <SubscribeForm />
              </div>
            </motion.div>

            <motion.div
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className="rounded-[32px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
            >
              <div className="rounded-[28px] border border-white/10 bg-[#0d1020] p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.26em] text-violet-300/70">Merchant surface</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Revenue and renewal control</h2>
                  </div>
                  <Link
                    href="/roadmap"
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300 transition-colors hover:border-white/20 hover:bg-white/10"
                  >
                    Open roadmap
                  </Link>
                </div>
                <MerchantDashboard />
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={pageVisible(5) ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={SURFACES.spring}
          className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-cyan-500/10 via-white/5 to-violet-500/10 px-6 py-8 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Next step</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Treat the homepage like a product launch, not a dashboard shell.</h2>
                <p className="mt-3 text-sm leading-6 text-gray-300">
                  The everswap-inspired structure gives NativeFlow a sharper first impression, while the form and merchant surfaces remain ready for the real protocol data.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <AnimatedButton
                  onClick={() => document.getElementById('surfaces')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-100"
                >
                  Try the flows
                </AnimatedButton>
                <Link
                  href="/roadmap"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/20 hover:bg-white/10"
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
