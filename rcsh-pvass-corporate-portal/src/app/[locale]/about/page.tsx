import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ShieldCheck, FileCheck2, Users, Info } from 'lucide-react';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'about' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const certificates = await cmsRepository.getCertificates();

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <SectionHeader title={t('historyTitle')} />
            <p className="text-graphite-700 leading-relaxed text-base sm:text-lg">
              {t('historyP1')}
            </p>
            <p className="text-graphite-700 leading-relaxed">{t('historyP2')}</p>
          </div>

          <div className="lg:col-span-4 bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-amber-900 font-bold text-sm mb-2">
              <Info className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{t('dataNoticeTitle')}</span>
            </div>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
              {t('dataNoticeText')}
            </p>
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-2xl p-8 sm:p-10">
          <span className="text-xs font-bold uppercase tracking-widest text-rescue-500">
            {t('missionTitle')}
          </span>
          <p className="font-display text-xl sm:text-2xl font-bold mt-3 max-w-4xl leading-snug">
            «{t('missionStatement')}»
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 pt-8 border-t border-white/10">
            {[
              { title: t('values.v1Title'), desc: t('values.v1Desc') },
              { title: t('values.v2Title'), desc: t('values.v2Desc') },
              { title: t('values.v3Title'), desc: t('values.v3Desc') },
              { title: t('values.v4Title'), desc: t('values.v4Desc') },
            ].map((v) => (
              <div key={v.title}>
                <h3 className="font-display font-bold text-base text-rescue-500">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader title={t('leadershipTitle')} subtitle={t('leadershipNote')} className="mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="bg-white rounded-xl p-6 border border-dashed border-graphite-300 flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-graphite-100 flex items-center justify-center text-navy-700 shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-navy-900 text-sm">
                    [Должность руководителя #{slot}]
                  </div>
                  <div className="text-xs text-graphite-600 mt-1">
                    [ФИО и биография — добавить после подтверждения]
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            title={t('certificatesTitle')}
            subtitle={t('certificatesNote')}
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-xl p-6 border border-graphite-200 shadow-corporate flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-navy-900 text-white text-xs font-mono font-bold mb-4">
                    <FileCheck2 className="w-3.5 h-3.5 text-rescue-500" />
                    <span>{cert.code}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900">
                    {cert.title[locale]}
                  </h3>
                  <p className="text-xs text-graphite-600 mt-2">{cert.issuer[locale]}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-graphite-100 flex items-start gap-2 text-xs text-amber-800">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{cert.statusNote[locale]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
