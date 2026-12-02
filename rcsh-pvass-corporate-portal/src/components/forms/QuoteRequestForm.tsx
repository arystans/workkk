'use client';

import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { SERVICES_DATA } from '@/data/services';
import { Locale } from '@/types/portal';
import { CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export function QuoteRequestForm({ defaultServiceSlug }: { defaultServiceSlug?: string }) {
  const t = useTranslations('forms');
  const locale = useLocale() as Locale;
  const [loading, setLoading] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const initialService =
    SERVICES_DATA.find((s) => s.slug === defaultServiceSlug)?.title[locale] ||
    SERVICES_DATA[0].title[locale];

  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    region: '',
    serviceType: initialService,
    facilityType: '',
    message: '',
    consent: false,
    website_url: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setTicketId(null);

    if (!form.consent) {
      setErrorMsg(t('validationConsent'));
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t('errorTitle'));
      } else {
        setTicketId(data.ticketId);
        setForm({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          region: '',
          serviceType: initialService,
          facilityType: '',
          message: '',
          consent: false,
          website_url: '',
        });
      }
    } catch {
      setErrorMsg(t('errorTitle'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="website_url"
        value={form.website_url}
        onChange={(e) => setForm({ ...form, website_url: e.target.value })}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      {ticketId && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <div className="font-bold">{t('successTitle')}</div>
            <p className="mt-1">
              {t('successDesc')}
              <span className="font-mono font-bold">{ticketId}</span>
            </p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('company')} *
          </label>
          <input
            type="text"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder={t('companyPlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('fullName')} *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={t('fullNamePlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('email')} *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t('emailPlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('phone')} *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={t('phonePlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('serviceType')} *
          </label>
          <select
            value={form.serviceType}
            onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm bg-white focus:outline-none focus:border-navy-700"
          >
            {SERVICES_DATA.map((srv) => (
              <option key={srv.slug} value={srv.title[locale]}>
                {srv.title[locale]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('region')} *
          </label>
          <input
            type="text"
            required
            value={form.region}
            onChange={(e) => setForm({ ...form, region: e.target.value })}
            placeholder={t('regionPlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
          {t('facilityType')} *
        </label>
        <input
          type="text"
          required
          value={form.facilityType}
          onChange={(e) => setForm({ ...form, facilityType: e.target.value })}
          placeholder={t('facilityPlaceholder')}
          className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
          {t('message')} *
        </label>
        <textarea
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t('messagePlaceholder')}
          className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-graphite-600 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-0.5 rounded border-graphite-300 text-rescue-600 focus:ring-rescue-500"
        />
        <span>{t('consent')}</span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-rescue-600 hover:bg-rescue-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
      >
        <FileText className="w-4 h-4" />
        <span>{loading ? t('submitting') : t('submitQuote')}</span>
      </button>
    </form>
  );
}
