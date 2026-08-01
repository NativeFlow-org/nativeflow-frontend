'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

type BorderBeamCardProps = {
  title: string;
  eyebrow: string;
  body: string;
  bullets: string[];
  icon: LucideIcon;
  delay?: number;
  className?: string;
};

export default function BorderBeamCard({
  title,
  eyebrow,
  body,
  bullets,
  icon: Icon,
  delay = 0,
  className = '',
}: BorderBeamCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28, delay }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className={`group relative overflow-hidden rounded-2xl border border-glass-border bg-glass-bg p-6 backdrop-blur-md ${className}`}
    >
      {/* Border beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <div className="absolute inset-0 rounded-2xl border-beam" />
      </div>

      <div className="relative">
        <motion.div
          className="mb-4 inline-flex rounded-lg border border-glass-border bg-brand-primary/10 p-2"
          whileHover={reduceMotion ? undefined : { rotate: 8, scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <Icon className="h-5 w-5 text-brand-primary" aria-hidden="true" />
        </motion.div>

        <p className="text-xs uppercase tracking-[0.28em] text-brand-primary/70">{eyebrow}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>

        <ul className="mt-5 space-y-2 text-sm text-foreground/90">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
