'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

type Props = HTMLMotionProps<'button'> & {
  children: React.ReactNode;
  magneticStrength?: number;
};

export default function MagneticButton({
  children,
  className = '',
  magneticStrength = 0.35,
  ...props
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPosition({
      x: (e.clientX - cx) * magneticStrength,
      y: (e.clientY - cy) * magneticStrength,
    });
  };

  const handleLeave = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      {...props}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={reduce ? {} : { x: position.x, y: position.y }}
      whileTap={reduce ? {} : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className={className}
      style={{ willChange: 'transform' }}
    >
      {children}
    </motion.button>
  );
}
