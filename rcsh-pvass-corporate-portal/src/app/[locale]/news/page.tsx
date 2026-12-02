import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { NewsExplorer } from '@/components/news/NewsExplorer';

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'news' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const articles = await cmsRepository.getNews();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NewsExplorer
          articles={articles}
          locale={locale}
          labels={{
            searchPlaceholder: t('searchPlaceholder'),
            allCategories: t('allCategories'),
            readArticle: t('readArticle'),
            emptyResult: t('emptyResult'),
          }}
        />
      </section>
    </div>
  );
}
