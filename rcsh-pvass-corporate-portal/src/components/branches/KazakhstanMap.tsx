'use client';

import React, { useState } from 'react';
import { BranchItem, Locale } from '@/types/portal';
import { Link } from '@/i18n/routing';
import { MapPin, Phone, ArrowUpRight, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KazakhstanMapProps {
  branches: BranchItem[];
  locale: Locale;
  detailsLabel: string;
}

export function KazakhstanMap({ branches, locale, detailsLabel }: KazakhstanMapProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(branches[0]?.slug ?? 'almaty-hq');
  const activeBranch = branches.find((b) => b.slug === selectedSlug) ?? branches[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 bg-navy-950 rounded-2xl p-4 sm:p-6 border border-navy-800 shadow-corporate relative overflow-hidden">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
          <span className="uppercase tracking-wider font-semibold text-slate-300">
            Республика Казахстан • 11 филиалов • 80 точек дислокации
          </span>
          <span className="hidden sm:inline">Кликните на узел региона</span>
        </div>

        <svg
          viewBox="0 0 1000 540"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Interactive map of RCH PMERS branches in Kazakhstan"
        >
          <defs>
            <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1000" height="540" rx="12" fill="url(#mapGrid)" />

          <path
            d="M 115,215 L 175,165 L 255,175 L 330,210 L 405,130 L 495,115 L 595,125 L 690,115 L 785,145 L 875,205 L 915,255 L 865,305 L 815,355 L 775,425 L 705,455 L 610,450 L 535,445 L 470,405 L 395,355 L 310,335 L 265,385 L 210,455 L 155,440 L 145,375 L 185,325 L 140,285 Z"
            fill="#122E54"
            fillOpacity="0.65"
            stroke="#3B82F6"
            strokeOpacity="0.35"
            strokeWidth="2"
          />

          {branches
            .filter((b) => !b.isHeadquarters)
            .map((branch) => {
              const hq = branches.find((x) => x.isHeadquarters);
              if (!hq) return null;
              return (
                <line
                  key={`line-${branch.slug}`}
                  x1={hq.coordinates.x}
                  y1={hq.coordinates.y}
                  x2={branch.coordinates.x}
                  y2={branch.coordinates.y}
                  stroke={branch.slug === selectedSlug ? '#F97316' : '#64748B'}
                  strokeOpacity={branch.slug === selectedSlug ? 0.85 : 0.25}
                  strokeWidth={branch.slug === selectedSlug ? 2 : 1}
                  strokeDasharray="4 4"
                />
              );
            })}

          {branches.map((branch) => {
            const isSelected = branch.slug === selectedSlug;
            return (
              <g
                key={branch.slug}
                transform={`translate(${branch.coordinates.x}, ${branch.coordinates.y})`}
                onClick={() => setSelectedSlug(branch.slug)}
                className="cursor-pointer group"
              >
                {isSelected && (
                  <circle r="22" fill="#F97316" fillOpacity="0.22" className="animate-ping" />
                )}
                <circle
                  r={isSelected ? 10 : branch.isHeadquarters ? 9 : 7}
                  fill={isSelected ? '#EA580C' : branch.isHeadquarters ? '#38BDF8' : '#F8FAFC'}
                  stroke="#061224"
                  strokeWidth="2.5"
                />
                <text
                  y={-14}
                  textAnchor="middle"
                  fill={isSelected ? '#FDBA74' : '#CBD5E1'}
                  fontSize={isSelected ? '13' : '11'}
                  fontWeight={isSelected ? '700' : '500'}
                  className="pointer-events-none"
                >
                  {branch.city[locale]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {activeBranch && (
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-graphite-200 shadow-corporate flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="px-2.5 py-1 rounded-md bg-navy-900 text-white text-xs font-bold tracking-wider">
                {activeBranch.regionCode}
              </span>
              {activeBranch.isHeadquarters && (
                <span className="px-2.5 py-1 rounded-md bg-rescue-100 text-rescue-700 text-xs font-semibold">
                  Центральный аппарат
                </span>
              )}
            </div>

            <h3 className="font-display text-xl font-bold text-navy-900">
              {activeBranch.branchName[locale]}
            </h3>
            <p className="text-sm text-graphite-600 mt-1">{activeBranch.regionName[locale]}</p>

            <div className="mt-5 space-y-3 text-sm border-t border-graphite-200 pt-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rescue-600 shrink-0 mt-1" />
                <span className="text-graphite-700">{activeBranch.address[locale]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-rescue-600 shrink-0 mt-1" />
                <span className="text-graphite-700 font-medium">{activeBranch.dutyPhone}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-rescue-600 shrink-0 mt-1" />
                <ul className="space-y-1 text-graphite-700">
                  {activeBranch.specialization[locale].map((spec) => (
                    <li key={spec}>• {spec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-graphite-200">
            <Link
              href={`/branches/${activeBranch.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors"
            >
              <span>{detailsLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
