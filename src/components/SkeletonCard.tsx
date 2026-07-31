'use client';

import React from 'react';

/**
 * SkeletonCard
 * Reusable shimmer skeleton for card content. Matches layout of subscription/merchant cards.
 * Uses CSS shimmer utility defined in globals.css (.animate-shimmer).
 */
export default function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`glass-card p-4 space-y-3 ${className}`}>
      <div className="h-6 w-1/2 rounded-md animate-shimmer" />
      <div className="h-4 w-1/3 rounded-md animate-shimmer" />
      <div className="h-32 rounded-md animate-shimmer mt-2" />
    </div>
  );
}
