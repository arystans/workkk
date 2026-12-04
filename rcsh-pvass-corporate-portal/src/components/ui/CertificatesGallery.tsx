'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { CERTIFICATES_DATA } from '@/data/certificates';

export function CertificatesGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const total = CERTIFICATES_DATA.length;

  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, prev, next]);

  const current = open !== null ? CERTIFICATES_DATA[open] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CERTIFICATES_DATA.map((cert, index) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setOpen(index)}
            className="group text-left bg-white rounded-xl border border-graphite-200 shadow-corporate overflow-hidden flex flex-col hover:border-rescue-500 transition-colors"
          >
            <div className="relative aspect-[3/4] bg-graphite-100 overflow-hidden">
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col gap-1">
              <div className="text-xs font-mono font-bold text-rescue-600">{cert.number}</div>
              <h3 className="font-display font-bold text-sm text-navy-900 leading-snug">
                {cert.title}
              </h3>
              <div className="text-xs text-graphite-600 mt-1">{cert.date}</div>
            </div>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          className="fixed inset-0 z-[100] bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative bg-white rounded-xl max-w-5xl w-full max-h-[92vh] overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-graphite-100 overflow-auto max-h-[60vh] lg:max-h-[92vh]">
              <img src={current.image} alt={current.title} className="w-full h-auto" />
            </div>

            <div className="p-6 overflow-auto space-y-3">
              <div className="text-xs font-mono font-bold text-rescue-600">{current.number}</div>
              <h3 className="font-display font-bold text-lg text-navy-900 leading-snug">
                {current.title}
              </h3>
              <div className="text-sm text-graphite-700">{current.date}</div>
              <div className="text-sm text-graphite-600">{current.issuer}</div>
              <p className="text-sm text-graphite-700 leading-relaxed">{current.description}</p>
              <div className="text-xs text-graphite-500 pt-2">
                {open + 1} / {total}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-navy-900 text-white flex items-center justify-center"
              aria-label="Закрыть"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/3 w-10 h-10 rounded-full bg-navy-900/80 text-white flex items-center justify-center"
              aria-label="Предыдущий"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 lg:right-[332px] top-1/3 w-10 h-10 rounded-full bg-navy-900/80 text-white flex items-center justify-center"
              aria-label="Следующий"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}