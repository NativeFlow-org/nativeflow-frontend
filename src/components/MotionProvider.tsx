'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const initial = reduce ? {} : { opacity: 0, scale: 0.98 };
  const animate = reduce ? {} : { opacity: 1, scale: 1 };
  const exit = reduce ? {} : { opacity: 0, scale: 0.98 };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ minHeight: '100vh', willChange: 'transform, opacity' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
