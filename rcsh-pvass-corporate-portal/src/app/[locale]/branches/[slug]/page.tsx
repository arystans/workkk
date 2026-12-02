import React from 'react';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { routing, Link } from '@/i18n/routing';
import { PageHero } from '@/components/ui/PageHero';
import { MapPin, Phone, UserCheck, Shield } from 'lucide-react';

export async function generateStaticParams() {
  const branches = await cmsRepository.getBranches();
  return routing.locales.flatMap((locale) =>
    branches.map((b) => ({ locale, slug: b.slug }))
  );
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;

  const branch = await cmsRepository.getBranchBySlug(slug);
  if (!branch) notFound();

  const t = await getTranslations({ locale, namespace: 'branches' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <div>
      <PageHero
        title={branch.branchName[locale]}
        subtitle={branch.regionName[locale]}
        badge={branch.regionCode}
        breadcrumbs={[
          { label: nav('home'), href: '/' },
          { label: t('title'), href: '/branches' },
          { label: branch.city[locale] },
        ]}
      />

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link href="/branches" className="inline-block text-sm font-semibold text-navy-900 hover:text-rescue-600">
          {t('backToBranches')}
        </Link>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-graphite-600 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-rescue-600" />
                <span>{t('directorLabel')}</span>
              </div>
              <p className="mt-1 font-semibold text-navy-900">{branch.director[locale]}</p>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-graphite-600 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rescue-600" />
                <span>{t('addressLabel')}</span>
              </div>
              <p className="mt-1 text-graphite-800">{branch.address[locale]}</p>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-graphite-600 flex items-center gap-2">
                <Phone className="w-4 h-4 text-rescue-600" />
                <span>{t('dutyPhoneLabel')}</span>
              </div>
              <p className="mt-1 font-mono font-semibold text-navy-900">{branch.dutyPhone}</p>
            </div>
          </div>

          <div className="bg-graphite-50 rounded-xl p-6 border border-graphite-200">
            <div className="text-xs font-bold uppercase tracking-wider text-navy-900 flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-rescue-600" />
              <span>{t('specializationLabel')}</span>
            </div>
            <ul className="space-y-2.5 text-sm text-graphite-800">
              {branch.specialization[locale].map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
