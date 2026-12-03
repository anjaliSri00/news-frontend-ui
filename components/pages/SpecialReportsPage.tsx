'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '../../lib/router';
import { Loader2 } from 'lucide-react';
import fetchApiResponse from '../../helper/api_data_store';

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  read_time: number;
  category: string[];
  featured_image_url: string;
  published_at: string | null;
}

export function SpecialReportsPage() {
  const [reports, setReports] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // ── Fetch all special reports ─────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const res = await fetchApiResponse<{ news: NewsItem[] }>(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=special`,
        );
        if (cancelled) return;
        if (res.meta?.status === 200) {
          setReports(res.data?.news ?? []);
        }
      } catch (err) {
        console.error('Failed to load special reports:', err);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Categories derived from data so chips always match content
  const categories = useMemo(() => {
    const set = new Set<string>();
    reports.forEach((r) => r.category?.forEach((c) => set.add(c)));
    return ['All', ...Array.from(set)];
  }, [reports]);

  const filtered = reports.filter((r) => {
    if (activeCategory === 'All') return true;
    return r.category?.includes(activeCategory) ?? false;
  });

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Recent';
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-navy text-white min-h-screen">
      {/* Hero header — matches the section's kicker + dark tone */}
      <section className="py-14 border-b border-navy-light/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs uppercase tracking-widest text-blue-300 font-medium block mb-2">
            Original research / Deeper understanding
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white tracking-tight mb-4">
            Special Reports
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Long-form investigations, data-led studies and industry dispatches
            prepared by the Form &amp; Field research desk. Written for
            architects, interior designers and the curious.
          </p>
        </div>
      </section>

      {/* Filter Chips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-navy-light/60">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-medium mr-2">
            Topic:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors rounded-xs ${
                activeCategory === cat
                  ? 'bg-white text-navy font-medium'
                  : 'bg-navy-light/60 text-slate-300 hover:bg-navy-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading / Empty / Grid */}
      {isLoading ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-white" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center text-slate-400 text-sm">
          No special reports available yet.
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((rep) => (
              <div key={rep.id} className="flex flex-col group">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-light mb-4 border border-navy-light/60">
                  {rep.featured_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={rep.featured_image_url}
                      alt={rep.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                      No Image
                    </div>
                  )}
                </div>

                {/* Category */}
                <div className="text-xs uppercase tracking-wider text-blue-300 mb-1 font-medium font-sans">
                  {rep.category?.[0] ?? 'Research'}
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif text-white group-hover:text-blue-300 transition-colors leading-snug mb-2 line-clamp-2">
                  <Link href={`/article/${rep.slug}`}>{rep.title}</Link>
                </h3>

                {/* Excerpt */}
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                  {rep.excerpt}
                </p>

                {/* Footer meta */}
                <div className="mt-auto pt-3 border-t border-navy-light/60 flex items-center justify-between text-xs text-slate-400 font-sans">
                  <span>
                    Published {formatDate(rep.published_at)}
                    {rep.read_time ? ` · ${rep.read_time} min read` : ''}
                  </span>
                  <Link
                    href={`/article/${rep.slug}`}
                    className="text-blue-300 hover:text-white font-medium"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer note — same as section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 mt-8 border-t border-navy-light/60 text-center text-xs text-slate-400">
        Independent analysis from the Form &amp; Field research desk. Designed
        for architects, interior designers and the curious.
      </div>
    </div>
  );
}