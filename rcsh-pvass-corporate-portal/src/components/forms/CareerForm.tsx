'use client';

import React, { useState, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, AlertCircle, Upload, Briefcase } from 'lucide-react';

export function CareerForm() {
  const t = useTranslations('forms');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    region: '',
    position: '',
    message: '',
    consent: false,
    website_url: '',
  });

  const handleFileChange = (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg(t('validationFile'));
      return;
    }
    setErrorMsg(null);
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setTicketId(null);

    if (!form.consent) {
      setErrorMsg(t('validationConsent'));
      return;
    }
    if (!resumeFile) {
      setErrorMsg(t('validationFile'));
      return;
    }

    setLoading(true);
    try {
      const payload = new FormData();
      payload.append('fullName', form.fullName);
      payload.append('email', form.email);
      payload.append('phone', form.phone);
      payload.append('region', form.region);
      payload.append('position', form.position);
      payload.append('message', form.message);
      payload.append('consent', String(form.consent));
      payload.append('website_url', form.website_url);
      payload.append('resume', resumeFile);

      const res = await fetch('/api/careers', {
        method: 'POST',
        body: payload,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || t('errorTitle'));
      } else {
        setTicketId(data.ticketId);
        setForm({
          fullName: '',
          email: '',
          phone: '',
          region: '',
          position: '',
          message: '',
          consent: false,
          website_url: '',
        });
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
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
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
            {t('position')} *
          </label>
          <input
            type="text"
            required
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
            placeholder={t('positionPlaceholder')}
            className="w-full px-3.5 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
          {t('resumeFile')} *
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFileChange(e.dataTransfer.files?.[0]);
          }}
          className="border-2 border-dashed border-graphite-200 hover:border-navy-700 rounded-xl p-6 text-center cursor-pointer bg-graphite-50 transition-colors"
        >
          <Upload className="w-6 h-6 text-navy-700 mx-auto mb-2" />
          <p className="text-sm font-medium text-navy-900">
            {resumeFile ? resumeFile.name : t('fileHint')}
          </p>
          <p className="text-xs text-graphite-600 mt-1">PDF, DOC, DOCX • max 5 MB</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => handleFileChange(e.target.files?.[0])}
            className="hidden"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-graphite-700 mb-1.5">
          {t('message')}
        </label>
        <textarea
          rows={3}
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
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
      >
        <Briefcase className="w-4 h-4" />
        <span>{loading ? t('submitting') : t('submitCareer')}</span>
      </button>
    </form>
  );
}
