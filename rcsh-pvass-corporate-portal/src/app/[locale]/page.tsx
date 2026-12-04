import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { cmsRepository } from '@/lib/cms';
import { Locale } from '@/types/portal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';
import { KazakhstanMap } from '@/components/branches/KazakhstanMap';
import { formatDate } from '@/lib/utils';
import {
  ShieldAlert,
  Flame,
  Wind,
  Factory,
  GraduationCap,
  Siren,
  ArrowRight,
  Clock,
  Award,
  Truck,
  Globe2,
  Calendar,
} from 'lucide-react';

const ICON_MAP = {
  ShieldAlert,
  Flame,
  Wind,
  Factory,
  GraduationCap,
  Siren,
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;

  const hero = await getTranslations({ locale, namespace: 'hero' });
  const home = await getTranslations({ locale, namespace: 'home' });
  const srvT = await getTranslations({ locale, namespace: 'services' });
  const brT = await getTranslations({ locale, namespace: 'branches' });
  const newsT = await getTranslations({ locale, namespace: 'news' });

  const [services, kpis, branches, news, clients] = await Promise.all([
    cmsRepository.getServices(),
    cmsRepository.getKpis(),
    cmsRepository.getBranches(),
    cmsRepository.getNews(),
    cmsRepository.getClientsAndPartners(),
  ]);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-navy-950 bg-tactical-grid text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/95 to-navy-800/85 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rescue-600/20 border border-rescue-500/40 text-rescue-500 text-xs sm:text-sm font-semibold mb-6">
              <span className="h-2 w-2 rounded-full bg-rescue-500 animate-pulse" />
              {hero('badge')}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              {hero('title')}
            </h1>

            <p className="mt-6 text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
              {hero('subtitle')}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contacts?tab=quote"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-rescue-600 hover:bg-rescue-700 text-white font-semibold text-base shadow-lg transition-all"
              >
                <span>{hero('ctaPrimary')}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/branches"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-all"
              >
                <span>{hero('ctaSecondary')}</span>
              </Link>
            </div>

            <p className="mt-8 text-xs sm:text-sm text-slate-400 border-l-2 border-rescue-600 pl-3.5">
              {hero('readinessNote')}
            </p>
          </div>
        </div>
      </section>

      {/* 2. KPI STRIP */}
      <section className="relative -mt-8 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-graphite-200 shadow-corporate-lg p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-graphite-200">
            {kpis.map((kpi, idx) => (
              <div key={kpi.id} className={idx > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''}>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
                  {kpi.value[locale]}
                </div>
                <div className="mt-1 text-sm font-bold text-graphite-800">{kpi.label[locale]}</div>
                <div className="mt-1 text-xs text-graphite-600">{kpi.sublabel[locale]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT BRIEF */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader tag={home('aboutTag')} title={home('aboutTitle')} />
              <p className="text-graphite-700 leading-relaxed text-base sm:text-lg">
                {home('aboutText1')}
              </p>
              <p className="text-graphite-600 leading-relaxed">{home('aboutText2')}</p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-rescue-600 transition-colors"
                >
                  <span>{home('aboutMore')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-graphite-200 shadow-corporate bg-navy-900">
                <img
                  src="/images/media/service-maintenance.svg"
                  alt="ТОО РЦШ ПВАСС"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SERVICES GRID */}
      <section className="py-20 bg-white border-y border-graphite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              tag={home('servicesTag')}
              title={home('servicesTitle')}
              subtitle={home('servicesSubtitle')}
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shrink-0 transition-colors"
            >
              <span>{home('allServices')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = ICON_MAP[service.iconName];
              return (
                <StaggerItem key={service.slug}>
                  <div className="h-full bg-graphite-50 hover:bg-white rounded-2xl p-6 border border-graphite-200 hover:border-navy-700 hover:shadow-corporate transition-all flex flex-col justify-between group">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-navy-900 text-rescue-500 flex items-center justify-center mb-5 group-hover:bg-rescue-600 group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-navy-900">
                        {service.title[locale]}
                      </h3>
                      <p className="mt-3 text-sm text-graphite-600 leading-relaxed">
                        {service.shortDescription[locale]}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-graphite-200">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-rescue-600 transition-colors"
                      >
                        <span>{srvT('readMore')}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. ADVANTAGES */}
      <section className="py-20 bg-navy-900 text-white bg-tactical-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            tag={home('advantagesTag')}
            title={home('advantagesTitle')}
            light
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: home('adv1Title'), desc: home('adv1Desc') },
              { icon: Award, title: home('adv2Title'), desc: home('adv2Desc') },
              { icon: Truck, title: home('adv3Title'), desc: home('adv3Desc') },
              { icon: Globe2, title: home('adv4Title'), desc: home('adv4Desc') },
            ].map((adv) => (
              <div
                key={adv.title}
                className="bg-navy-950/70 border border-white/10 rounded-2xl p-6"
              >
                <adv.icon className="w-8 h-8 text-rescue-500 mb-4" />
                <h3 className="font-display font-bold text-lg text-white">{adv.title}</h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WILD WELL CONTROL HIGHLIGHT */}
      <section className="py-16 bg-graphite-100 border-b border-graphite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-graphite-200 shadow-corporate flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-rescue-600">
                {home('wwcTag')}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                {home('wwcTitle')}
              </h2>
              <p className="mt-3 text-graphite-600 leading-relaxed">{home('wwcDesc')}</p>
            </div>
            <Link
              href="/wild-well-control"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold shrink-0 transition-colors"
            >
              <span>{home('wwcCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. BRANCHES MAP */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              tag={home('branchesTag')}
              title={home('branchesTitle')}
              subtitle={home('branchesSubtitle')}
            />
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-rescue-600 shrink-0"
            >
              <span>{home('branchesCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <KazakhstanMap branches={branches} locale={locale} detailsLabel={brT('detailsBtn')} />
        </div>
      </section>

      {/* 8. CLIENTS & PARTNERS PREVIEW */}
      <section className="py-16 bg-white border-y border-graphite-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader
              tag={home('clientsTag')}
              title={home('clientsTitle')}
              subtitle={home('clientsSubtitle')}
            />
            <Link
              href="/clients-partners"
              className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-rescue-600 shrink-0"
            >
              <span>{home('clientsCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {clients
              .filter((slot) => slot.logoUrl)
              .slice(0, 8)
              .map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-xl border border-graphite-200 bg-white p-4 h-28 flex items-center justify-center"
                >
                  <img
                    src={slot.logoUrl}
                    alt={slot.name[locale]}
                    title={slot.name[locale]}
                    className="max-h-16 max-w-full w-auto object-contain"
                  />
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeader tag={home('newsTag')} title={home('newsTitle')} />
            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:text-rescue-600 shrink-0"
            >
              <span>{home('newsCta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.slice(0, 3).map((art) => (
              <article
                key={art.slug}
                className="bg-white rounded-xl overflow-hidden border border-graphite-200 shadow-corporate flex flex-col justify-between"
              >
                <div>
                  <img
                    src={art.imageUrl}
                    alt={art.title[locale]}
                    className="w-full aspect-[16/9] object-cover bg-navy-900"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-graphite-600 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-rescue-600" />
                      <time dateTime={art.publishedAt}>{formatDate(art.publishedAt, locale)}</time>
                    </div>
                    <h3 className="font-display font-bold text-lg text-navy-900 line-clamp-2">
                      <Link href={`/news/${art.slug}`} className="hover:text-rescue-600">
                        {art.title[locale]}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-graphite-600 line-clamp-3">
                      {art.excerpt[locale]}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={`/news/${art.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-rescue-600"
                  >
                    <span>{newsT('readArticle')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA BANNER */}
      <section className="py-16 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {home('ctaBannerTitle')}
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed">{home('ctaBannerDesc')}</p>
          </div>
          <Link
            href="/contacts?tab=quote"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-rescue-600 hover:bg-rescue-700 text-white font-semibold shrink-0 shadow-lg transition-colors"
          >
            <span>{home('ctaBannerButton')}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
