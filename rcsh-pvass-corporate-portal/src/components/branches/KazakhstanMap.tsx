'use client';

import React, { useMemo, useState } from 'react';
import { KZ_MAP, projectGeo } from '@/geo/kazakhstan';
import { BranchItem, Locale } from '@/types/portal';
import { Link } from '@/i18n/routing';
import { MapPin, Phone, ArrowUpRight, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const LABEL_PLACEMENT = {
  top: { dx: 0, dy: -16, anchor: 'middle' },
  bottom: { dx: 0, dy: 26, anchor: 'middle' },
  left: { dx: -16, dy: 5, anchor: 'end' },
  right: { dx: 16, dy: 5, anchor: 'start' },
} as const;

interface KazakhstanMapProps {
  branches: BranchItem[];
  locale: Locale;
  detailsLabel: string;
}

export function KazakhstanMap({ branches, locale, detailsLabel }: KazakhstanMapProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(branches[0]?.slug ?? 'almaty-hq');
  const activeBranch = branches.find((b) => b.slug === selectedSlug) ?? branches[0];
  const points = useMemo(
  () => branches.map((b) => ({ ...b, ...projectGeo(b.geo.lat, b.geo.lon) })),
  [branches]
  );
  const hq = points.find((b) => b.isHeadquarters);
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
            viewBox={`0 0 ${KZ_MAP.width} ${KZ_MAP.height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive map of RCH PMERS branches in Kazakhstan"
          >
            <defs>
              <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width={KZ_MAP.width} height={KZ_MAP.height} rx="12" fill="url(#mapGrid)" />

            <path
              d={KZ_MAP.outlinePath}
              fill="#122E54" fillOpacity="0.65"
              stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.5" strokeLinejoin="round"
            />

            {points.filter((b) => !b.isHeadquarters).map((branch) => {
              if (!hq) return null;
              const active = branch.slug === selectedSlug;
              return (
                <line
                  key={`line-${branch.slug}`}
                  x1={hq.x} y1={hq.y} x2={branch.x} y2={branch.y}
                  stroke={active ? '#F97316' : '#64748B'}
                  strokeOpacity={active ? 0.85 : 0.25}
                  strokeWidth={active ? 2 : 1}
                  strokeDasharray="4 4"
                />
              );
            })}

            {points.map((branch) => {
              const isSelected = branch.slug === selectedSlug;
              const label = LABEL_PLACEMENT[branch.mapLabel ?? 'top'];
              return (
                <g
                  key={branch.slug}
                  transform={`translate(${branch.x}, ${branch.y})`}
                  onClick={() => setSelectedSlug(branch.slug)}
                  className="cursor-pointer group"
                >
                  <circle r="20" fill="transparent" />
                  {isSelected && <circle r="22" fill="#F97316" fillOpacity="0.22" className="animate-ping" />}
                  <circle
                    r={isSelected ? 10 : branch.isHeadquarters ? 9 : 7}
                    fill={isSelected ? '#EA580C' : branch.isHeadquarters ? '#38BDF8' : '#F8FAFC'}
                    stroke="#061224" strokeWidth="2.5"
                  />
                  <text
                    x={label.dx} y={label.dy} textAnchor={label.anchor}
                    fill={isSelected || branch.isHeadquarters ? '#FDBA74' : '#E2E8F0'}
                    fontSize={isSelected ? 16 : 14}
                    fontWeight={isSelected || branch.isHeadquarters ? 700 : 500}
                    stroke="#061224" strokeWidth="3.5" strokeLinejoin="round" paintOrder="stroke"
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
