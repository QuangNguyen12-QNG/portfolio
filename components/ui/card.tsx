'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Surface card that lifts on hover (subtle raise + primary glow border).
 * Motion is disabled automatically for users who prefer reduced motion.
 */
export function Card({
  children,
  className,
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <motion.div
      whileHover={interactive ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      // No backdrop-blur here: blurring the animated background behind every
      // card is a major scroll-jank source. A near-opaque surface looks the
      // same and repaints far cheaper.
      className={cn(
        'group rounded-2xl border border-border bg-card p-6 transition-colors duration-300',
        interactive &&
          'hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
