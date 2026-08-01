'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ParallaxBlob() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduceMotion) return;

    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setOffset({
        x: (e.clientX - cx) * 0.04,
        y: (e.clientY - cy) * 0.04,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reduceMotion]);

  return (
    <div ref={containerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={reduceMotion ? {} : { x: offset.x, y: offset.y }}
        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
        className="absolute -left-1/4 top-0 h-[600px] w-[600px] rounded-full opacity-30 blur-[120px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.25) 0%, transparent 70%)',
        }}
      />
      <motion.div
        animate={reduceMotion ? {} : { x: -offset.x * 0.6, y: -offset.y * 0.6 }}
        transition={{ type: 'spring', stiffness: 30, damping: 18 }}
        className="absolute -right-1/4 top-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-[100px] will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(8,145,178,0.2) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
