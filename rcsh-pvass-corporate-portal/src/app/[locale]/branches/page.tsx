import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { BranchesExplorer } from '@/components/branches/BranchesExplorer';

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'branches' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const branches = await cmsRepository.getBranches();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BranchesExplorer
          branches={branches}
          locale={locale}
          labels={{
            searchPlaceholder: t('searchPlaceholder'),
            detailsBtn: t('detailsBtn'),
          }}
        />
      </section>
    </div>
  );
}
