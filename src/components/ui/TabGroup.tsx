'use client';

import { motion, useReducedMotion } from 'framer-motion';

type Tab = {
  id: string;
  label: string;
};

type TabGroupProps = {
  tabs: Tab[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
  layoutId?: string;
};

export default function TabGroup({
  tabs,
  activeId,
  onChange,
  className = '',
  layoutId = 'tab-indicator',
}: TabGroupProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      className={`relative inline-flex gap-1 rounded-full border border-glass-border bg-glass-bg p-1 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive ? 'text-brand-dark' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isActive && !reduceMotion && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-brand-primary shadow-glow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ zIndex: -1 }}
              />
            )}
            {isActive && reduceMotion && (
              <span className="absolute inset-0 -z-10 rounded-full bg-brand-primary" />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
