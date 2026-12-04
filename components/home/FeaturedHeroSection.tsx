// // components/home/FeaturedHeroSection.tsx
import { Link } from '@/lib/router';
import { ArrowRight } from 'lucide-react';
import { getArticleUrl, formatType } from '@/types/overview';
import type { OverviewResponse } from '@/types/overview';
import { ImageWithFallback } from '../shared/ImageWithFallback';

export function FeaturedHeroSection({ data }: { data: OverviewResponse }) {
  const { header, hero_left, middle_grid, right_radar, editor_note } = data;

  return (
    <section className="pt-6 pb-12">
     <div className="max-w-screen-3xl w-full mx-auto px-4 sm:px-18">
        {/* Header */}
        <div className="pb-3 mb-6 flex items-center justify-between font-label-md text-label-md uppercase tracking-widest">
          <span className="text-primary font-bold">
            {header.badge || 'Featured editorial stories'}
          </span>
          <span className="hidden sm:inline text-secondary">
            {header.subtitle || 'Architecture. Interiors. A wider perspective.'}
          </span>
        </div>

        {/* 3-column asymmetric grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* ───── Col 1: Lead hero (span 6) ───── */}
          {hero_left && (
            <div className="lg:col-span-6 flex flex-col group">
              <Link
                href={getArticleUrl(hero_left.link, hero_left.type)}
                className="relative aspect-[2/1] overflow-hidden bg-surface-container mb-4 border border-border-subtle block"
              >
                <ImageWithFallback
                  src={hero_left.image_url}
                  alt={hero_left.title}
                  fallbackTitle={hero_left.title}
                  hover
                />
              </Link>

              <div className="font-label-md text-label-md uppercase tracking-wider text-accent-rust mb-2 font-bold">
                {formatType(hero_left.type)}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-headline-lg text-primary leading-[1.18] mb-3">
                <Link
                  href={getArticleUrl(hero_left.link, hero_left.type)}
                  className="hover:text-accent-rust transition-colors"
                >
                  {hero_left.title}
                </Link>
              </h2>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-3 line-clamp-3">
                {hero_left.excerpt}
              </p>

              <div className="mt-auto flex flex-col items-start justify-center gap-3 font-body-sm text-body-sm text-secondary">
                <div className="flex items-center gap-1.5">
                  <span>By {hero_left.author}</span>
                  {hero_left.date && (
                    <>
                      <span>·</span>
                      <span>{hero_left.date}</span>
                    </>
                  )}
                  <span>·</span>
                  <span>{hero_left.read_time}</span>
                </div>
                <Link
                  href={getArticleUrl(hero_left.link, hero_left.type)}
                  className="inline-flex items-center gap-1 font-label-md text-label-md uppercase tracking-wider font-bold text-primary hover:text-accent-rust transition-colors"
                >
                  Read the full story
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* ───── Col 2: Middle grid (span 3) ───── */}
          <div className="lg:col-span-3 flex flex-col divide-y divide-border-subtle">
            {middle_grid?.map((article, idx) => (
              <div key={idx} className={`group ${idx !== 0 ? 'pt-6' : 'pb-6'}`}>
                {article.image_url && (
                  <Link
                    href={getArticleUrl(article.link, article.type)}
                    className="relative aspect-[2/1] overflow-hidden bg-surface-container mb-3 border border-border-subtle block"
                  >
                    <ImageWithFallback src={article.image_url} alt={article.title} />
                  </Link>
                )}
                <div className="font-label-md text-label-md uppercase tracking-wider text-accent-rust font-bold mb-1">
                  {formatType(article.type)}
                </div>
                <h3 className="font-serif text-[23px] text-primary leading-snug mb-1.5 group-hover:text-accent-rust transition-colors">
                  <Link href={getArticleUrl(article.link, article.type)}>
                    {article.title}
                  </Link>
                </h3>
                <div className="font-body-sm text-body-sm text-outline">
                  {article.date && <span>{article.date}</span>}
                  {article.date && <span className="mx-1.5">·</span>}
                  <span>{article.read_time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* ───── Col 3: Radar + Editor note (span 3) ───── */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <div>
              <div className="font-serif text-2xl text-primary pb-2">On our radar</div>

              <div className="divide-y divide-border-subtle">
                {right_radar?.map((radar, idx) => (
                  <div key={idx} className="py-3 group">
                    <span className="font-label-md text-label-md uppercase tracking-wider text-accent-rust font-bold block mb-0.5">
                      {formatType(radar.type)}
                    </span>
                    <h4 className="font-serif text-xl text-primary leading-snug group-hover:text-accent-rust transition-colors">
                      <Link href={getArticleUrl(radar.link, radar.type)}>
                        {radar.title}
                      </Link>
                    </h4>
                    <span className="font-body-sm text-body-sm text-outline mt-1 block">
                      {radar.date && `${radar.date} · `}
                      {radar.read_time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {editor_note && (
              <div className="mt-6 pt-5 pb-4 px-4 bg-surface-offwhite">
                <span className="font-label-md text-label-md uppercase tracking-widest text-primary font-bold block mb-1.5">
                  A note from the editor
                </span>
                <p className="font-serif italic text-on-surface-variant text-sm leading-relaxed mb-3">
                  &ldquo;{editor_note.quote}&rdquo;
                </p>
                <div className="font-body-sm text-body-sm text-primary italic font-medium">
                  {editor_note.author_name}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}