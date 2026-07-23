'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * Consistent section header: small subtitle + large title with an
 * accent underline. Fades in when scrolled into view.
 */
export function SectionHeading({
  title,
  subtitle,
  className,
  align = 'center',
}: {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={cn(
        'mb-12 flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {subtitle && (
        <span className="text-sm font-medium uppercase tracking-widest text-primary">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      <span className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent" />
    </motion.div>
  );
}
