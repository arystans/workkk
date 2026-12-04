import React from 'react';
import { getTranslations } from 'next-intl/server';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Users, Info, Award, ArrowDown } from 'lucide-react';
import { LEADERS_DATA } from '@/data/leaders';
import { CertificatesGallery } from '@/components/ui/CertificatesGallery';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'about' });
  const nav = await getTranslations({ locale, namespace: 'nav' });
  const branches = await cmsRepository.getBranches();
  const groups = branches
    .map((b) => ({
      slug: b.slug,
      title: b.branchName[locale],
      leaders: LEADERS_DATA.filter((l) => l.branchSlug === b.slug),
    }))
    .filter((g) => g.leaders.length > 0);

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="flex flex-col items-center gap-6">
          <img
            src="/images/brand/logoctrp.png"
            alt="ТОО «РЦШ ПВАСС»"
            className="h-28 sm:h-36 w-auto object-contain"
          />

          <a
            href="#certificates"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shadow-corporate transition-colors group"
          >
            <Award className="w-4 h-4 text-rescue-500 shrink-0" />
            <span>{t('certificatesTitle')}</span>
            <ArrowDown className="w-4 h-4 text-slate-300 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>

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
          <div className="space-y-12">
            <SectionHeader title={t('leadershipTitle')} className="mb-2" />

            {groups.map((g) => (
              <div key={g.slug} className="space-y-5">
                <h3 className="font-display text-lg font-bold text-navy-900 border-l-4 border-rescue-500 pl-3">
                  {g.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {g.leaders.map((l) => (
                    <div
                      key={l.id}
                      className="bg-white rounded-xl p-5 border border-graphite-200 shadow-corporate flex gap-5"
                    >
                      {l.photoUrl ? (
                        <img
                          src={l.photoUrl}
                          alt={l.name[locale]}
                          className="w-28 h-36 rounded-lg object-cover bg-graphite-100 shrink-0"
                        />
                      ) : (
                        <div className="w-28 h-36 rounded-lg bg-graphite-100 flex items-center justify-center shrink-0">
                          <Users className="w-8 h-8 text-navy-700" />
                        </div>
                      )}
                      <div>
                        <div className="font-display font-bold text-navy-900">{l.name[locale]}</div>
                        <div className="text-sm text-rescue-600 font-semibold mt-0.5">{l.position[locale]}</div>
                        <p className="text-sm text-graphite-700 mt-3 leading-relaxed">{l.description[locale]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="certificates" className="scroll-mt-28">
          <SectionHeader
            title={t('certificatesTitle')}
            subtitle={t('certificatesNote')}
            className="mb-8"
          />
          <CertificatesGallery />
        </div>
      </section>
    </div>
  );
}