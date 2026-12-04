'use client';

import React, { useState } from 'react';
import { ClientPartnerSlot, Locale } from '@/types/portal';
import { Building2, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClientsFilterClientProps {
  items: ClientPartnerSlot[];
  locale: Locale;
  labels: {
    filterAll: string;
    filterOilGas: string;
    filterMining: string;
    filterEnergyChem: string;
    filterPartners: string;
  };
}

export function ClientsFilterClient({ items, locale, labels }: ClientsFilterClientProps) {
  const [category, setCategory] = useState<string>('all');

  const tabs = [
    { id: 'all', label: labels.filterAll },
    { id: 'oil-gas', label: labels.filterOilGas },
    { id: 'mining', label: labels.filterMining },
    { id: 'energy-chem', label: labels.filterEnergyChem },
    { id: 'partners', label: labels.filterPartners },
  ];

  const filtered = items.filter((item) => category === 'all' || item.category === category);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setCategory(t.id)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
              category === t.id
                ? 'bg-navy-900 text-white'
                : 'bg-white border border-graphite-200 text-graphite-700 hover:bg-graphite-100'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl p-6 border border-graphite-200 shadow-corporate flex flex-col justify-between"
          >
            <div>
              <div className="h-16 rounded-lg bg-graphite-50 border border-dashed border-graphite-200 flex items-center justify-center px-4 mb-4">
                {item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt={item.name[locale]}
                    className="max-h-16 max-w-full w-auto object-contain"
                  />
                ) : item.isVerifiedOfficial ? (
                  <div className="flex items-center gap-2 font-display font-extrabold text-navy-900 text-lg">
                    <ShieldCheck className="w-6 h-6 text-rescue-600" />
                    <span>{item.name[locale]}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-semibold text-graphite-600">
                    <Building2 className="w-4 h-4 text-navy-700" />
                    <span>LOGO SLOT // {item.name[locale]}</span>
                  </div>
                )}
              </div>

              <h3 className="font-display font-bold text-base text-navy-900">
                {item.name[locale]}
              </h3>
              <p className="text-sm text-graphite-700 mt-1.5">{item.role[locale]}</p>
            </div>

            <p className="mt-4 pt-3 border-t border-graphite-100 text-xs text-graphite-600">
              {item.note[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
