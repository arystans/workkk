'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Shield, Menu, X, PhoneCall, ChevronDown } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { cn } from '@/lib/utils';

export function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/industries', label: t('industries') },
    { href: '/wild-well-control', label: t('wildWellControl') },
    { href: '/branches', label: t('branches') },
  ];

  const secondaryLinks = [
    { href: '/clients-partners', label: t('clients') },
    { href: '/news', label: t('news') },
    { href: '/media', label: t('media') },
    { href: '/contacts', label: t('contacts') },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      <div className="bg-navy-950 text-slate-300 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              24/7 • 11 филиалов • 80 точек дислокации
            </span>
            <span className="hidden md:inline text-slate-400">
              {t('dispatchLabel')}:{' '}
              <a href="tel:+77272670105" className="text-white font-semibold hover:text-rescue-500">
                {t('dispatchPhonePlaceholder')}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-4">
              {secondaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'hover:text-white transition-colors',
                    isActive(item.href) && 'text-rescue-500 font-semibold'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <LanguageSwitcher dark />
          </div>
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md border-b border-graphite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-lg bg-navy-900 flex items-center justify-center text-white shadow-sm group-hover:bg-navy-800 transition-colors border border-navy-700">
              <Shield className="w-6 h-6 text-rescue-500" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-base sm:text-lg text-navy-900 tracking-tight">
                РЦШ ПВАСС
              </div>
              <div className="text-[11px] font-medium text-graphite-600 uppercase tracking-wider">
                Промышленная безопасность РК
              </div>
            </div>
          </Link>

          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-semibold transition-colors',
                  isActive(item.href)
                    ? 'bg-navy-900/5 text-navy-900 font-bold'
                    : 'text-graphite-700 hover:text-navy-900 hover:bg-graphite-100'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contacts?tab=quote"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-rescue-600 hover:bg-rescue-700 text-white text-sm font-semibold shadow-sm transition-all"
            >
              {t('requestQuote')}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="xl:hidden p-2 rounded-lg text-navy-900 hover:bg-graphite-100 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-graphite-200 shadow-corporate-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {[...primaryLinks, ...secondaryLinks].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'block px-3 py-2.5 rounded-lg text-sm font-semibold',
                  isActive(item.href)
                    ? 'bg-navy-900 text-white'
                    : 'text-graphite-800 hover:bg-graphite-100'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-graphite-200 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-graphite-600 px-3 py-1">
                <PhoneCall className="w-4 h-4 text-rescue-600" />
                <span>{t('dispatchLabel')}: +7 (727) 267-01-05</span>
              </div>
              <Link
                href="/contacts?tab=quote"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-lg bg-rescue-600 text-white text-sm font-semibold"
              >
                {t('requestQuote')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
