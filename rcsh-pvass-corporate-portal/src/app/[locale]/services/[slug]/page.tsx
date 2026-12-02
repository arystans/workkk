import React from 'react';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { routing } from '@/i18n/routing';
import { PageHero } from '@/components/ui/PageHero';
import { QuoteRequestForm } from '@/components/forms/QuoteRequestForm';
import { Link } from '@/i18n/routing';
import { CheckCircle2, Wrench, Scale } from 'lucide-react';

export async function generateStaticParams() {
  const services = await cmsRepository.getServices();
  return routing.locales.flatMap((locale) =>
    services.map((s) => ({ locale, slug: s.slug }))
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;

  const service = await cmsRepository.getServiceBySlug(slug);
  if (!service) notFound();

  const t = await getTranslations({ locale, namespace: 'services' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <div>
      <PageHero
        title={service.title[locale]}
        subtitle={service.shortDescription[locale]}
        breadcrumbs={[
          { label: nav('home'), href: '/' },
          { label: t('title'), href: '/services' },
          { label: service.title[locale] },
        ]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Link href="/services" className="inline-block text-sm font-semibold text-navy-900 hover:text-rescue-600">
          {t('backToAll')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate space-y-6">
              <p className="text-graphite-700 text-base sm:text-lg leading-relaxed">
                {service.fullDescription[locale]}
              </p>

              <div>
                <h2 className="font-display font-bold text-xl text-navy-900 mb-4">
                  {t('tasksTitle')}
                </h2>
                <ul className="space-y-3">
                  {service.tasks[locale].map((task) => (
                    <li key={task} className="flex items-start gap-3 text-sm sm:text-base text-graphite-700">
                      <CheckCircle2 className="w-5 h-5 text-rescue-600 shrink-0 mt-0.5" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-graphite-200">
                <h3 className="font-display font-bold text-lg text-navy-900 flex items-center gap-2 mb-3">
                  <Wrench className="w-5 h-5 text-navy-700" />
                  <span>{t('equipmentTitle')}</span>
                </h3>
                <ul className="space-y-2 text-sm text-graphite-700">
                  {service.equipment[locale].map((eq) => (
                    <li key={eq}>• {eq}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-graphite-200">
                <h3 className="font-display font-bold text-lg text-navy-900 flex items-center gap-2 mb-2">
                  <Scale className="w-5 h-5 text-navy-700" />
                  <span>{t('regulatoryTitle')}</span>
                </h3>
                <p className="text-sm text-graphite-600">{service.regulatoryBasis[locale]}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate">
            <h2 className="font-display font-bold text-xl text-navy-900 mb-5">
              {t('orderTitle')}
            </h2>
            <QuoteRequestForm defaultServiceSlug={service.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
