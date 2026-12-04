// components/trends/TrendsLeadStory.tsx
import { Link } from '@/lib/router';
import type { TrendItem } from '@/types/editorial';

export function TrendsLeadStory({ trend }: { trend: TrendItem }) {
  return (
    <section className="w-full px-gutter py-8 bg-surface-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* ───── Lead article (col 7) ───── */}
          <article className="lg:col-span-7 bg-surface-container-lowest flex flex-col group cursor-pointer transition-colors">
            <Link href={`/trends/${trend.slug}`} className="relative overflow-hidden w-full aspect-[16/10] block">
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

              <div className="space-y-3 pt-2">
                <span className="font-label-md text-label-md uppercase tracking-wider text-secondary">
                  Inquiry Threads:
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Adaptive Reuse', 'Quiet Technology', 'Circular Materials', 'New Domestic Rituals'].map(
                    (thread) => (
                      <span
                        key={thread}
                        className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant bg-surface-container px-3 py-1 hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        {thread}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 font-body-sm text-body-sm text-secondary">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-on-surface">By Editorial Desk</span>
                  <span className="text-outline-variant">•</span>
                  <span>14 Oct 2026</span>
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

          {/* ───── Two flanking cards (col 5) ───── */}
          <div className="lg:col-span-5 flex flex-col gap-gutter">
            <article className="bg-surface-container-lowest p-6 flex flex-col sm:flex-row lg:flex-col gap-5 group cursor-pointer">
              <div className="sm:w-1/2 lg:w-full aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="The new luxury? A room with a single, uncompromising purpose."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCafqx-U5xdXoCkMD0ByJZYdhqEVaSDsI0Y7kzyWdzv_EF7PzRUFKxF_m2agrF8uU49HtQo5hpBpoJNyP1vOp_5lzQj8SAlphpJr89qzfxk4NJCUPY30jGSIkSmfTRSLj1GVFI73CFL9aw1fdW2uAIi38SvwZV9PVXusm21wz6FUj_mZZQeAeRKt9oPWB3YZ8d7OK8MRwmaLmhWt8V4sO4XG7iDfGv6xpf8BG4i9ug"
                />
              </div>
              <div className="sm:w-1/2 lg:w-full flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-accent-rust font-semibold">
                    Spatial Shifts • Seoul &amp; Milan
                  </span>
                  <h3 className="font-headline-md text-headline-md font-serif text-primary tracking-tight leading-snug group-hover:text-accent-rust transition-colors">
                    The new luxury? A room with a single, uncompromising purpose.
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                    Dedicated reading chambers, sound-sealed vinyl salons, and ceremonial tea alcoves signal a calculated departure from open-plan domestic hyper-exposure.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 font-body-sm text-body-sm text-secondary">
                  <span>By Min-jun Park • 5 min read</span>
                  <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">→</span>
                </div>
              </div>
            </article>

            <article className="bg-surface-container-lowest p-6 flex flex-col sm:flex-row lg:flex-col gap-5 group cursor-pointer">
              <div className="sm:w-1/2 lg:w-full aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Imperfect finishes, considered spaces: the tactile imperative."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEnzs6i5XoCODpoxGnyHuSj6NXW3SXPBlrR8lcreGzfraJ7YFr9MA-VSO6Ok_01g0q6QRx-69AtpisPZN0jpUDmLuHYbmMI0iy5sNGZRbyuBZFDk-PB6sgjRzrO6_Q-isI95FWEdv8dtF3q8IM03CpT6V88bCAOjW5FsUXCEQuYr4VQKYtX0cGUTDMqCU2PUEV7O0YXW7CbHf2SnVjGFi9haSBBDTLPSwQDxn_7OM"
                />
              </div>
              <div className="sm:w-1/2 lg:w-full flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-accent-rust font-semibold">
                    Material Culture • Raw Elements
                  </span>
                  <h3 className="font-headline-md text-headline-md font-serif text-primary tracking-tight leading-snug group-hover:text-accent-rust transition-colors">
                    Imperfect finishes, considered spaces: the tactile imperative.
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                    Why deliberate irregularities in hand-worked surfaces and mineral washes have superseded precision-milled synthetic smoothness across contemporary interiors.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 font-body-sm text-body-sm text-secondary">
                  <span>By Elena Conti • 7 min read</span>
                  <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">→</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}