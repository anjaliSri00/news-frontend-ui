// components/trends/TrendsLeadStory.tsx
import { Link } from '@/lib/router';
import type { TrendItem } from '@/types/editorial';

const FALLBACK_THREADS = [
  'Adaptive Reuse',
  'Quiet Technology',
  'Circular Materials',
  'New Domestic Rituals',
];

export function TrendsLeadStory({ trend,trends=[] }: { trend: TrendItem, trends?: TrendItem[]; }) {
  // Use API tags when available; oth
   const relatedTrends = trends
    .filter((item) => item.id !== trend.id)
    .slice(0, 2);

  const threads = trend.tags && trend.tags.length > 0 ? trend.tags : FALLBACK_THREADS;

  return (
    <section className="w-full px-gutter py-8 bg-surface-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* ───── Lead article (col 7) ───── */}
          <article className="lg:col-span-7 bg-surface-container-lowest flex flex-col group cursor-pointer transition-colors">
            <Link
              href={`/trends/${trend.slug}`}
              className="relative overflow-hidden w-full aspect-[16/10] block"
            >
              {trend.featured_image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={trend.featured_image_url}
                  alt={trend.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute top-4 left-4 bg-primary text-on-primary font-label-md text-label-md uppercase px-3 py-1.5 tracking-widest font-medium">
                Featured Dossier
              </div>
            </Link>

            <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
              <div className="space-y-3">
                <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-accent-rust font-semibold block">
                  {trend.trend_category || 'Colour Forecast'} • Pigment Inquiry
                </span>
                <h2 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight leading-tight group-hover:text-accent-rust transition-colors">
                  <Link href={`/trends/${trend.slug}`}>{trend.title}</Link>
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
                  {trend.excerpt}
                </p>
              </div>

              {/* ── Inquiry Threads / Tags ── */}
              <div className="space-y-3 pt-2">
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                  {trend.tags && trend.tags.length > 0
                    ? 'Tags:'
                    : 'Inquiry Threads:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {threads.map((thread) => (
                    <span
                      key={thread}
                      className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant bg-surface-container px-3 py-1 hover:bg-primary hover:text-on-primary transition-colors"
                    >
                      {thread}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 font-body-sm text-body-sm text-secondary">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-on-surface">
                    By Editorial Desk
                  </span>
                  <span className="text-outline-variant">•</span>
                  <span>
                    {trend.published_at
                      ? new Date(trend.published_at).toLocaleDateString(
                          'en-IN',
                          { day: 'numeric', month: 'short', year: 'numeric' }
                        )
                      : '14 Oct 2026'}
                  </span>
                </div>
                <Link
                  href={`/trends/${trend.slug}`}
                  className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold group-hover:translate-x-1 transition-transform"
                >
                  Read Report →
                </Link>
              </div>
            </div>
          </article>

          {/* ───── Two flanking cards (col 5) — unchanged ───── */}
         <div className="lg:col-span-5 flex flex-col gap-gutter">
  {relatedTrends.filter((item) => item.id !== trend.id).slice(0, 2).map((item) => (
      <article
        key={item.id}
        className="bg-surface-container-lowest p-6 flex flex-col sm:flex-row lg:flex-col gap-5 group"
      >
        <Link
          href={`/trends/${item.slug}`}
          className="sm:w-1/2 lg:w-full aspect-[16/10] overflow-hidden block"
        >
          {item.featured_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.featured_image_url}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-surface-offwhite flex items-center justify-center">
              No Image
            </div>
          )}
        </Link>

        <div className="flex flex-col justify-between gap-3">
          <div>
            <span className="font-label-md uppercase text-accent-rust">
              {item.trend_category || item.category?.[0] || 'Trend'}
            </span>

            <h3 className="font-headline-md text-primary mt-2">
              <Link href={`/trends/${item.slug}`}>
                {item.title}
              </Link>
            </h3>

            <p className="font-body-md text-on-surface-variant line-clamp-3 mt-2">
              {item.excerpt}
            </p>
          </div>

          <span className="font-body-sm text-secondary">
            {item.read_time || 6} min read
          </span>
        </div>
      </article>
    ))}
</div>
        </div>
      </div>
    </section>
  );
}