'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '../../lib/router';
import { NewsletterBand } from '../shared/NewsletterBand';
import { Loader2 } from 'lucide-react';
import fetchApiResponse from '../../helper/api_data_store';
import { FurnitureItem } from '../../types/editorial';

export function FurniturePage() {
  const [items, setItems] = useState<FurnitureItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // ── Fetch all furniture ────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetchApiResponse<{ furniture: FurnitureItem[] }>(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/furniture`,
        );
        if (cancelled) return;
        if (res.meta?.status === 200) {
          setItems(res.data?.furniture ?? []);
        }
      } catch (err) {
        console.error('Failed to fetch furniture articles:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Categories derived from data — no empty chips
  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => item.category?.forEach((c) => set.add(c)));
    return ['All', ...Array.from(set)];
  }, [items]);

  // API `category` is string[]; match by inclusion
  const filtered = items.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category?.includes(activeCategory) ?? false;
  });

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs uppercase tracking-widest text-slate-500 font-medium block mb-2">
            Form, function, staying power
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy tracking-tight mb-4">
            Furniture &amp; Object Studies
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
            Considered seating, casegoods, and lighting where material honesty
            meets daily use — a reference library of pieces architects and
            designers return to.
          </p>
        </div>
      </section>

      {/* Filter Chips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200">
          <span className="text-xs uppercase tracking-wider text-slate-500 font-medium mr-2">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors rounded-xs ${
                activeCategory === cat
                  ? 'bg-navy text-white font-medium'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading / Empty / Grid */}
      {isLoading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-navy" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-slate-500 text-sm">
          No furniture articles available yet.
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col bg-white border border-slate-200 hover:border-navy transition-colors overflow-hidden shadow-2xs"
              >
                {/* Image — same aspect ratio the section uses */}
                <div className="relative aspect-[10/12] bg-slate-100 overflow-hidden border-b border-slate-100">
                  {item.featured_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.featured_image_url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <div className="text-xs uppercase tracking-wider text-slate-500 mb-1 font-medium">
                    {item.category?.[0] ?? 'Design evolution'}
                  </div>

                  <h3 className="text-lg font-serif text-navy leading-snug mb-2 line-clamp-2">
                    <Link href={`/article/${item.slug}`}>{item.title}</Link>
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      {item.read_time
                        ? `${item.read_time} min read`
                        : 'Read article'}
                    </span>
                    <Link
                      href={`/article/${item.slug}`}
                      className="text-navy font-medium hover:text-accent-blue"
                    >
                      Read →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <NewsletterBand />
    </div>
  );
}