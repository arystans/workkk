import React from 'react';
import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import '../globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://centrspas.kz';

  return {
    title: {
      default: `${t('siteName')} — ${t('fullName')}`,
      template: `%s | ${t('siteName')}`,
    },
    description: t('defaultDescription'),
    keywords: t('keywords'),
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        ru: `${baseUrl}/ru`,
        kk: `${baseUrl}/kk`,
        en: `${baseUrl}/en`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: t('siteName'),
      title: t('fullName'),
      description: t('defaultDescription'),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://centrspas.kz';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ТОО «Республиканский центральный штаб профессиональных военизированных аварийно-спасательных служб»',
    alternateName: ['РЦШ ПВАСС', 'КӘАҚҚ РОШ', 'RCH PMERS LLP'],
    url: baseUrl,
    foundingDate: '1932',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Панфилова, 102',
      postalCode: '050000',
      addressLocality: 'Алматы',
      addressCountry: 'KZ',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+7-727-267-01-05',
      email: 'ca@centrspas.kz',
      contactType: 'customer service',
      areaServed: 'KZ',
      availableLanguage: ['Russian', 'Kazakh', 'English'],
    },
  };

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
