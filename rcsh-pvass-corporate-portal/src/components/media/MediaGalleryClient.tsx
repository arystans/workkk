'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MediaItem, Locale } from '@/types/portal';
import { Play, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MediaGalleryClientProps {
  items: MediaItem[];
  locale: Locale;
  labels: {
    tabAll: string;
    tabPhoto: string;
    tabVideo: string;
    close: string;
    prev: string;
    next: string;
  };
}

export function MediaGalleryClient({ items, locale, labels }: MediaGalleryClientProps) {
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = items.filter((item) => filter === 'all' || item.type === filter);

  const closeModal = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const currentItem = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: labels.tabAll },
          { id: 'photo', label: labels.tabPhoto },
          { id: 'video', label: labels.tabVideo },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setFilter(tab.id as 'all' | 'photo' | 'video');
              setActiveIndex(null);
            }}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-colors',
              filter === tab.id
                ? 'bg-navy-900 text-white'
                : 'bg-white border border-graphite-200 text-graphite-700 hover:bg-graphite-100'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="text-left bg-white rounded-xl overflow-hidden border border-graphite-200 shadow-corporate group focus:outline-none focus:ring-2 focus:ring-rescue-600"
          >
            <div className="aspect-[16/10] bg-navy-900 relative overflow-hidden">
              <img
                src={item.thumbnailUrl}
                alt={item.title[locale]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-rescue-600 text-white flex items-center justify-center shadow-lg">
                  {item.type === 'video' ? <Play className="w-5 h-5 ml-0.5" /> : <Maximize2 className="w-5 h-5" />}
                </span>
              </div>
              {item.type === 'video' && item.duration && (
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-navy-950/90 text-white text-xs font-mono">
                  {item.duration}
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-base text-navy-900 group-hover:text-rescue-600 transition-colors">
                {item.title[locale]}
              </h3>
              <p className="mt-1.5 text-xs text-graphite-600 line-clamp-2">
                {item.caption[locale]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-4xl w-full bg-navy-900 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <span className="font-display font-bold text-sm sm:text-base truncate pr-4">
                {currentItem.title[locale]}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label={labels.close}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-navy-950 aspect-[16/9] flex items-center justify-center">
              <img
                src={currentItem.fullUrl}
                alt={currentItem.title[locale]}
                className="w-full h-full object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={labels.prev}
                    className="absolute left-3 p-2.5 rounded-full bg-navy-900/80 text-white hover:bg-rescue-600 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={labels.next}
                    className="absolute right-3 p-2.5 rounded-full bg-navy-900/80 text-white hover:bg-rescue-600 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-6 py-4 text-sm text-slate-300">
              {currentItem.caption[locale]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
