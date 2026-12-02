import React from 'react';
import { getTranslations } from 'next-intl/server';
import { Locale } from '@/types/portal';
import { PageHero } from '@/components/ui/PageHero';
import { ContactTabsClient } from '@/components/forms/ContactTabsClient';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default async function ContactsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const { tab } = await searchParams;
  const locale = rawLocale as Locale;

  const t = await getTranslations({ locale, namespace: 'contacts' });
  const nav = await getTranslations({ locale, namespace: 'nav' });

  const initialTab =
    tab === 'quote' || tab === 'career' || tab === 'contact' ? tab : 'contact';

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[{ label: nav('home'), href: '/' }, { label: t('title') }]}
      />

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-graphite-200 shadow-corporate space-y-6">
              <h2 className="font-display font-bold text-xl text-navy-900">{t('hqTitle')}</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-rescue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-navy-900">{t('addressTitle')}</div>
                    <div className="text-graphite-700 mt-0.5">{t('addressValue')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-rescue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-navy-900">{t('phoneTitle')}</div>
                    <div className="text-graphite-700 mt-0.5">{t('phoneValue')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-rescue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-navy-900">{t('emailTitle')}</div>
                    <div className="text-graphite-700 mt-0.5">{t('emailValue')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-rescue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-navy-900">{t('hoursTitle')}</div>
                    <div className="text-graphite-700 mt-0.5">{t('hoursValue')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactTabsClient
              initialTab={initialTab}
              labels={{
                tabContact: t('tabContact'),
                tabQuote: t('tabQuote'),
                tabCareer: t('tabCareer'),
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
