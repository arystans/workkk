'use client';

import React, { useState, useMemo } from 'react';
import { BranchItem, Locale } from '@/types/portal';
import { KazakhstanMap } from './KazakhstanMap';
import { Link } from '@/i18n/routing';
import { Search, MapPin, Phone, ArrowRight } from 'lucide-react';

interface BranchesExplorerProps {
  branches: BranchItem[];
  locale: Locale;
  labels: {
    searchPlaceholder: string;
    detailsBtn: string;
  };
}

export function BranchesExplorer({ branches, locale, labels }: BranchesExplorerProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return branches;
    return branches.filter(
      (b) =>
        b.branchName[locale].toLowerCase().includes(q) ||
        b.regionName[locale].toLowerCase().includes(q) ||
        b.city[locale].toLowerCase().includes(q)
    );
  }, [branches, locale, query]);

  return (
    <div className="space-y-10">
      <KazakhstanMap branches={branches} locale={locale} detailsLabel={labels.detailsBtn} />

      <div className="bg-white p-4 rounded-xl border border-graphite-200 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-graphite-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
        <div className="text-xs font-semibold text-graphite-600">
          Показано подразделений: {filtered.length} из {branches.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((branch) => (
          <div
            key={branch.slug}
            className="bg-white rounded-xl p-6 border border-graphite-200 shadow-corporate hover:border-navy-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-rescue-600">
                  {branch.city[locale]}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-graphite-100 text-graphite-700">
                  {branch.regionCode}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-navy-900">
                {branch.branchName[locale]}
              </h3>
              <p className="text-xs text-graphite-600 mt-1">{branch.regionName[locale]}</p>

              <div className="mt-4 space-y-2 text-sm text-graphite-700">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                  <span>{branch.address[locale]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-navy-700 shrink-0" />
                  <span>{branch.dutyPhone}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-graphite-100">
              <Link
                href={`/branches/${branch.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-rescue-600 transition-colors"
              >
                <span>{labels.detailsBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
