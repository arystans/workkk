import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { ClientsFilterClient } from '@/components/clients/ClientsFilterClient';
import { Info } from 'lucide-react';

export default async function ClientsPartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'clients' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const items = await cmsRepository.getClientsAndPartners();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-sm text-navy-900">
          <Info className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" />
          <span>{t('officialNotice')}</span>
        </div>

        <ClientsFilterClient
          items={items}
          locale={locale}
          labels={{
            filterAll: t('filterAll'),
            filterOilGas: t('filterOilGas'),
            filterMining: t('filterMining'),
            filterEnergyChem: t('filterEnergyChem'),
            filterPartners: t('filterPartners'),
          }}
        />
      </section>
    </div>
  );
}
