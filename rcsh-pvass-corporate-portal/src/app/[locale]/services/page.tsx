import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { Link } from '@/i18n/routing';
import {
  ShieldAlert,
  Flame,
  Wind,
  Factory,
  GraduationCap,
  Siren,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const ICON_MAP = {
  ShieldAlert,
  Flame,
  Wind,
  Factory,
  GraduationCap,
  Siren,
};

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const services = await cmsRepository.getServices();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {services.map((service) => {
          const Icon = ICON_MAP[service.iconName];
          return (
            <div
              key={service.slug}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-rescue-500 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                    {service.title[locale]}
                  </h2>
                </div>

                <p className="text-graphite-700 leading-relaxed">
                  {service.fullDescription[locale]}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {service.tasks[locale].slice(0, 4).map((task) => (
                    <li key={task} className="flex items-start gap-2 text-sm text-graphite-700">
                      <CheckCircle2 className="w-4 h-4 text-rescue-600 shrink-0 mt-1" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors"
                  >
                    <span>{t('readMore')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4">
                <img
                  src={service.imageUrl}
                  alt={service.title[locale]}
                  className="w-full rounded-xl border border-graphite-200 bg-navy-900"
                />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
