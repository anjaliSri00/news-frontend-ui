
'use client';

import { useState } from 'react';
import { Link } from '@/lib/router';
import type { TrendItem } from '@/types/editorial';

export function TrendsGrid({
  trends,
  itemsPerPage = 6,
}: {
  trends: TrendItem[];
  itemsPerPage?: number;
}) {
  const [currentPage, setCurrentPage] = useState(1);

  if (trends.length === 0) return null;

  const totalPages = Math.ceil(trends.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTrends = trends.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <section className="w-full px-gutter py-16 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto space-y-12">

        <div className="flex flex-col md:flex-row items-baseline justify-between pb-6">
          <div>
            <span className="font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase font-semibold">
              Field Investigations
            </span>
            <h2 className="font-headline-lg text-headline-lg font-serif text-primary uppercase tracking-tight mt-1">
              Curatorial Dossiers &amp; Reports
            </h2>
          </div>

          <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
            Showing {paginatedTrends.length} of {trends.length} Documented Shifts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {paginatedTrends.map((trend) => (
            <article
              key={trend.id}
              className="flex flex-col group cursor-pointer"
            >
              <Link
                href={`/trends/${trend.slug}`}
                className="aspect-4/3 w-full overflow-hidden bg-surface-offwhite mb-4 block"
              >
                {trend.featured_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={trend.featured_image_url}
                    alt={trend.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-outline">
                    No Image
                  </div>
                )}
              </Link>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 font-label-md text-label-md text-accent-rust uppercase tracking-wider font-semibold">
                  <span>{trend.trend_category || 'Materiality & Surfaces'}</span>
                  <span className="text-outline-variant">•</span>
                  <span className="text-secondary font-normal">
                    {trend.category?.[0] || 'Spatial Volume'}
                  </span>
                </div>

                <h3 className="font-headline-md text-headline-md font-serif text-primary leading-snug group-hover:text-accent-rust transition-colors">
                  <Link href={`/trends/${trend.slug}`}>
                    {trend.title}
                  </Link>
                </h3>

                <p className="font-body-md text-body-md text-on-surface-variant font-light line-clamp-2">
                  {trend.excerpt}
                </p>

                {trend.tags && trend.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {trend.tags.map((tag, i) => (
                      <span
                        key={`${tag}-${i}`}
                        className="font-label-md text-[10px] uppercase tracking-wider text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-3 flex items-center justify-between font-body-sm text-body-sm text-secondary">
                  <span>
                    Editorial Desk •{' '}
                    {trend.published_at
                      ? new Date(trend.published_at).toLocaleDateString(
                          'en-IN',
                          { day: 'numeric', month: 'short', year: 'numeric' }
                        )
                      : '12 Oct 2026'}
                  </span>

                  <span className="font-label-md text-label-md tracking-wider uppercase text-primary font-semibold">
                    {trend.read_time || 6} min read
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dynamic Pagination */}
        {totalPages > 1 && (
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">

            <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
              Page {currentPage} of {totalPages} • Total Analyses
            </span>

            <div className="flex items-center gap-1 font-label-md text-label-md font-semibold">

              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-10 px-3 bg-surface-offwhite text-primary disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-10 h-10 flex items-center justify-center transition-colors ${
                      currentPage === page
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-offwhite text-primary hover:bg-surface-variant'
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="h-10 px-4 bg-surface-offwhite text-primary disabled:opacity-40"
              >
                Next →
              </button>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
