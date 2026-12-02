'use client';

import React, { useState, useMemo } from 'react';
import { NewsArticle, Locale } from '@/types/portal';
import { Link } from '@/i18n/routing';
import { formatDate } from '@/lib/utils';
import { Search, Calendar, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NewsExplorerProps {
  articles: NewsArticle[];
  locale: Locale;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    readArticle: string;
    emptyResult: string;
  };
}

export function NewsExplorer({ articles, locale, labels }: NewsExplorerProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: labels.allCategories },
    { id: 'corporate', label: locale === 'ru' ? 'Корпоративные события' : locale === 'kk' ? 'Корпоративтік оқиғалар' : 'Corporate News' },
    { id: 'drills', label: locale === 'ru' ? 'Учения и подготовка' : locale === 'kk' ? 'Оқу-жаттығулар' : 'Drills & Training' },
    { id: 'international', label: locale === 'ru' ? 'Учебные центры' : locale === 'kk' ? 'Оқу орталықтары' : 'Training Centers' },
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCat = category === 'all' || art.category === category;
      const matchQuery =
        !q ||
        art.title[locale].toLowerCase().includes(q) ||
        art.excerpt[locale].toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [articles, category, locale, search]);

  return (
    <div className="space-y-8">
      <div className="bg-white p-4 rounded-xl border border-graphite-200 shadow-sm flex flex-col lg:flex-row gap-4 justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors',
                category === cat.id
                  ? 'bg-navy-900 text-white'
                  : 'bg-graphite-100 text-graphite-700 hover:bg-graphite-200'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-graphite-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-graphite-200 text-sm focus:outline-none focus:border-navy-700"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-graphite-200 text-graphite-600">
          {labels.emptyResult}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-xl overflow-hidden border border-graphite-200 shadow-corporate flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/9] bg-navy-900 overflow-hidden relative">
                  <img
                    src={article.imageUrl}
                    alt={article.title[locale]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-950/85 text-white text-xs font-semibold">
                    {article.categoryLabel[locale]}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-graphite-600 mb-2.5">
                    <Calendar className="w-3.5 h-3.5 text-rescue-600" />
                    <time dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt, locale)}
                    </time>
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900 group-hover:text-rescue-600 transition-colors line-clamp-2">
                    <Link href={`/news/${article.slug}`}>{article.title[locale]}</Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-graphite-600 line-clamp-3 leading-relaxed">
                    {article.excerpt[locale]}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  href={`/news/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-rescue-600 transition-colors"
                >
                  <span>{labels.readArticle}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
