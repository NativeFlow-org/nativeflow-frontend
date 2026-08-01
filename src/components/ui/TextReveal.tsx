'use client';

import { motion, useReducedMotion } from 'framer-motion';

type TextRevealProps = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  mode?: 'words' | 'chars';
};

export default function TextReveal({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0,
  mode = 'words',
}: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const units = mode === 'words' ? text.split(' ') : text.split('');

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={`${className} flex flex-wrap`} aria-label={text}>
      {units.map((unit, i) => (
        <span key={`${unit}-${i}`} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: delay + i * (mode === 'words' ? 0.06 : 0.025),
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ willChange: 'transform' }}
          >
            {unit}
            {mode === 'words' && i < units.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
