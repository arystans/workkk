import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(isoDate: string, locale: string): string {
  const date = new Date(isoDate);
  const localeMap: Record<string, string> = {
    ru: 'ru-RU',
    kk: 'kk-KZ',
    en: 'en-US',
  };
  return new Intl.DateTimeFormat(localeMap[locale] ?? 'ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
