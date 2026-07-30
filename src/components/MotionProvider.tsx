'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * MotionProvider
 * Client-side wrapper to enable page transitions using Framer Motion.
 * - Keys children by pathname so transitions run on route change
 * - Respects prefers-reduced-motion via useReducedMotion
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const initial = reduce ? {} : { opacity: 0, y: 8 };
  const animate = reduce ? {} : { opacity: 1, y: 0 };
  const exit = reduce ? {} : { opacity: 0, y: -8 };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ minHeight: '100vh' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
