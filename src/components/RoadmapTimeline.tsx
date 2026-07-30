'use client';

import React, { useEffect, useState } from 'react';
import { fetchTimelineMock } from '@/services/indexerService';
import type { TimelineMilestone } from '@/types/indexer';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

export default function RoadmapTimeline() {
  const [items, setItems] = useState<TimelineMilestone[]>([]);

  useEffect(() => {
    fetchTimelineMock().then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="relative pl-8">
        <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-white/6 rounded" />
        <div className="space-y-8">
          {items.map((m, i) => (
            <Reveal key={m.id} className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="glass-card p-4 pl-10 flex items-start gap-4"
              >
                <div className="absolute left-0 top-4 -ml-1 flex items-center justify-center">
                  <span
                    className={`h-4 w-4 rounded-full shadow-md ${
                      m.status === 'completed' ? 'bg-emerald-400' : m.status === 'in_progress' ? 'bg-yellow-400' : 'bg-slate-600'
                    }`}
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{m.title}</h3>
                    <span className="text-xs text-gray-400">{m.targetDate ?? 'TBD'}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-300">{m.description}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                        m.status === 'completed'
                          ? 'bg-emerald-500/10 text-emerald-300'
                          : m.status === 'in_progress'
                          ? 'bg-yellow-500/10 text-yellow-300'
                          : 'bg-white/3 text-gray-200'
                      }`}
                    >
                      {m.status.replace('_', ' ').toUpperCase()}
                    </span>
                    <a className="text-xs text-cyan-300 hover:underline" href="#">Learn more</a>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
