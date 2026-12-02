import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { MediaGalleryClient } from '@/components/media/MediaGalleryClient';
import { Info } from 'lucide-react';

export default async function MediaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'media' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const mediaItems = await cmsRepository.getMedia();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>{t('assetNote')}</span>
        </div>

        <MediaGalleryClient
          items={mediaItems}
          locale={locale}
          labels={{
            tabAll: t('tabAll'),
            tabPhoto: t('tabPhoto'),
            tabVideo: t('tabVideo'),
            close: t('close'),
            prev: t('prev'),
            next: t('next'),
          }}
        />
      </section>
    </div>
  );
}
