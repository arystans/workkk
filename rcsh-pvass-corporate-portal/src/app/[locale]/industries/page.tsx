import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { Droplets, FlaskConical, Mountain, Layers, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';

const ICON_MAP = { Droplets, FlaskConical, Mountain, Layers, Zap };

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'industries' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const industries = await cmsRepository.getIndustries();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {industries.map((ind) => {
          const Icon = ICON_MAP[ind.iconName];
          return (
            <div
              key={ind.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-rescue-500 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    {ind.title[locale]}
                  </h2>
                  <p className="mt-2 text-graphite-600 leading-relaxed">{ind.summary[locale]}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-graphite-100">
                <div className="bg-red-50/60 border border-red-100 rounded-xl p-5">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-red-900 flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span>{t('risksLabel')}</span>
                  </h3>
                  <ul className="space-y-2 text-sm text-graphite-800">
                    {ind.hazards[locale].map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-5">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-emerald-950 flex items-center gap-2 mb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{t('solutionsLabel')}</span>
                  </h3>
                  <ul className="space-y-2 text-sm text-graphite-800">
                    {ind.solutions[locale].map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
