'use client';

import React from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const LOCALES = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
  { code: 'en', label: 'EN' },
] as const;

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (nextLocale: 'ru' | 'kk' | 'en') => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={cn(
        'inline-flex items-center rounded-md p-0.5 text-xs font-semibold border',
        dark
          ? 'bg-navy-950/60 border-white/15 text-slate-300'
          : 'bg-graphite-100 border-graphite-200 text-graphite-700'
      )}
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => handleSwitch(item.code)}
            className={cn(
              'px-2 py-1 rounded transition-all',
              active
                ? 'bg-rescue-600 text-white shadow-sm'
                : dark
                ? 'hover:text-white'
                : 'hover:text-navy-900'
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
