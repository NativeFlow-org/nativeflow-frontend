'use client';

import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

type Props = HTMLMotionProps<'button'> & {
  children: React.ReactNode;
};

export default function AnimatedButton({ children, className = '', ...props }: Props) {
  const reduce = useReducedMotion();
  const hover = reduce ? {} : { scale: 1.03, y: -2 };
  const tap = reduce ? {} : { scale: 0.97 };

  return (
    <motion.button
      {...props}
      whileHover={hover}
      whileTap={tap}
      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
