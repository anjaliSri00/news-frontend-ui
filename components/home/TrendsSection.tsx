import React from 'react';
import { Link } from '../../lib/router';
import { SectionHeader } from '../shared/SectionHeader';
import { ArrowUpRight } from 'lucide-react';
import { TrendItem } from '../../types/editorial';

interface TrendsSectionProps {
  trends: TrendItem[];
}

export function TrendsSection({
  trends,
}: TrendsSectionProps) {
  const threads = [
    { label: 'Adaptive reuse', href: '/category/projects' },
    { label: 'Quiet technology', href: '/category/design-tech' },
    { label: 'Circular materials', href: '/category/special-reports' },
    { label: 'New domestic rituals', href: '/category/home-decor' },
  ];

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Recent';

    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (trends.length === 0) return null;

  return (
    <section className="py-12 border-b border-slate-200 bg-white">
      <div className="max-w-screen-3xl w-full mx-auto px-4 sm:px-18">
        <SectionHeader
          kicker="Beyond the moodboard"
          title="Trends"
          viewAllHref="/trends"
          viewAllText="View all Trends"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 mt-6">
          {trends.map((trend) => (
            <div
              key={trend.id}
              className="flex flex-col group cursor-pointer"
            >
              <div className="aspect-[2/1] w-full overflow-hidden bg-slate-100 mb-5">
                {trend.featured_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={trend.featured_image_url}
                    alt={trend.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
              </div>

              <div className="text-[11px] font-bold uppercase tracking-widest text-[#3B6BB0] mb-2">
                {trend.trend_category ||
                  trend.category?.[0] ||
                  'Trend'}
              </div>

              <h3 className="text-[26px] font-serif text-[#1a1a1a] transition-colors leading-tight mb-3">
                <Link href={`/trends/${trend.slug}`}>
                  {trend.title}
                </Link>
              </h3>

              <p className="text-[15px] text-slate-600 leading-relaxed mb-4 line-clamp-3">
                {trend.excerpt}
              </p>

              <div className="mt-auto text-[13px] text-slate-400">
                {formatDate(trend.published_at)}
                {trend.read_time
                  ? ` · ${trend.read_time} min read`
                  : ''}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12px]">
          <span className="font-sans uppercase tracking-[0.15em] text-slate-500 font-bold">
            Follow the thread
          </span>

          {threads.map((t) => (
            <Link
              key={t.label}
              href={t.href}
              className="inline-flex items-center gap-1 text-[#3B6BB0] hover:text-[#1a1a1a] font-semibold transition-colors"
            >
              <span>{t.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}