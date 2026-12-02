import React from 'react';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { routing, Link } from '@/i18n/routing';
import { PageHero } from '@/components/ui/PageHero';
import { formatDate } from '@/lib/utils';
import { Calendar } from 'lucide-react';

export async function generateStaticParams() {
  const articles = await cmsRepository.getNews();
  return routing.locales.flatMap((locale) =>
    articles.map((a) => ({ locale, slug: a.slug }))
  );
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;

  const article = await cmsRepository.getNewsBySlug(slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: 'news' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <div>
      <PageHero
        title={article.title[locale]}
        badge={article.categoryLabel[locale]}
        breadcrumbs={[
          { label: nav('home'), href: '/' },
          { label: t('title'), href: '/news' },
          { label: article.title[locale] },
        ]}
      />

      <article className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link href="/news" className="inline-block text-sm font-semibold text-navy-900 hover:text-rescue-600">
          {t('backToNews')}
        </Link>

        <div className="bg-white rounded-2xl overflow-hidden border border-graphite-200 shadow-corporate">
          <img
            src={article.imageUrl}
            alt={article.title[locale]}
            className="w-full aspect-[16/9] object-cover bg-navy-900"
          />

          <div className="p-6 sm:p-10 space-y-5">
            <div className="flex items-center gap-2 text-sm text-graphite-600">
              <Calendar className="w-4 h-4 text-rescue-600" />
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt, locale)}
              </time>
            </div>

            <div className="space-y-4 text-graphite-800 text-base sm:text-lg leading-relaxed">
              {article.content[locale].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
