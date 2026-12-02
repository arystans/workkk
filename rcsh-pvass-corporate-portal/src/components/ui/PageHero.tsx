import React from 'react';
import { Link } from '@/i18n/routing';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Crumb[];
  badge?: string;
}

export function PageHero({ title, subtitle, breadcrumbs, badge }: PageHeroProps) {
  return (
    <section className="relative bg-navy-900 bg-tactical-grid text-white overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/80 to-navy-800/70 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-5">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label + idx}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-rescue-500 transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-100 font-medium">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-rescue-600/20 border border-rescue-500/40 text-rescue-500 text-xs font-semibold tracking-wider uppercase mb-4">
            {badge}
          </span>
        )}

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
