import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Link } from '@/i18n/routing';
import { Globe2, GraduationCap, Cpu, ShieldAlert, Info, ArrowRight } from 'lucide-react';

export default async function WildWellControlPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'wwc' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        badge="INTERNATIONAL WELL CONTROL COOPERATION"
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeader title={t('overviewTitle')} />
            <p className="text-graphite-700 text-base sm:text-lg leading-relaxed">
              {t('overviewP1')}
            </p>
            <p className="text-graphite-700 leading-relaxed">{t('overviewP2')}</p>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
              <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>{t('disclaimer')}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src="/images/media/service-well-control.svg"
              alt="Wild Well Control Cooperation"
              className="w-full rounded-2xl border border-graphite-200 shadow-corporate bg-navy-900"
            />
          </div>
        </div>

        <div>
          <SectionHeader title={t('areasTitle')} className="mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: GraduationCap, title: t('area1Title'), desc: t('area1Desc') },
              { icon: Cpu, title: t('area2Title'), desc: t('area2Desc') },
              { icon: ShieldAlert, title: t('area3Title'), desc: t('area3Desc') },
            ].map((area) => (
              <div
                key={area.title}
                className="bg-white rounded-2xl p-6 border border-graphite-200 shadow-corporate"
              >
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-rescue-500 flex items-center justify-center mb-4">
                  <area.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-900">{area.title}</h3>
                <p className="mt-2.5 text-sm text-graphite-600 leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Globe2 className="w-10 h-10 text-rescue-500 shrink-0" />
            <div>
              <h3 className="font-display font-bold text-xl">
                Противофонтанная защита скважин в Казахстане
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Запросите консультацию специалистов противофонтанной службы ТОО «РЦШ ПВАСС»
              </p>
            </div>
          </div>
          <Link
            href="/contacts?tab=quote"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rescue-600 hover:bg-rescue-700 text-white text-sm font-semibold shrink-0"
          >
            <span>{nav('requestQuote')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
