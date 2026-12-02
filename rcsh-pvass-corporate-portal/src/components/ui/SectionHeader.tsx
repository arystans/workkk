import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  tag,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {tag && (
        <div
          className={cn(
            'inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-3',
            light ? 'text-rescue-500' : 'text-rescue-600'
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-rescue-600" />
          {tag}
        </div>
      )}
      <h2
        className={cn(
          'font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight',
          light ? 'text-white' : 'text-navy-900'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3.5 text-base sm:text-lg leading-relaxed',
            light ? 'text-slate-300' : 'text-graphite-600'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
