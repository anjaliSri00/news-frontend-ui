// components/trends/TrendsNewsletter.tsx
'use client';

import type { TrendItem } from '@/types/editorial';

/* ── Extract monograph info from a trend's extra field ── */
interface MonographMeta {
  volume: string;
  edition: string;
  status: 'available' | 'backorder' | 'archive' | string;
  order: number;
  slug: string;
}

function extractMonographs(trends: TrendItem[]): MonographMeta[] {
  return trends
    .filter((t) => t.extra?.monograph === true)
    .map((t) => {
      const x = (t.extra || {}) as Record<string, unknown>;
      return {
        volume:
          typeof x.volume === 'string' ? x.volume : t.title,
        edition:
          typeof x.edition === 'string'
            ? x.edition
            : `${t.season} ${t.year}`,
        status:
          typeof x.status === 'string' ? x.status : 'archive',
        order: typeof x.order === 'number' ? x.order : 999,
        slug: t.slug,
      };
    })
    .sort((a, b) => a.order - b.order);
}

/* ── Fallback monographs (matches original hardcoded copy) ── */
const FALLBACK_MONOGRAPHS: MonographMeta[] = [
  {
    volume: 'Volume IV: The Vernacular Tactile',
    edition: 'Autumn / Winter 2026 Edition',
    status: 'available',
    order: 1,
    slug: '',
  },
  {
    volume: 'Volume III: Monolithic Stone & Light',
    edition: 'Spring / Summer 2026 Archive',
    status: 'backorder',
    order: 2,
    slug: '',
  },
  {
    volume: 'Volume II: Quiet Electronics',
    edition: 'Annual Special Dossier 2025',
    status: 'archive',
    order: 3,
    slug: '',
  },
];

export function TrendsNewsletter({
  trends = [],
}: {
  trends?: TrendItem[];
}) {
  const dynamicMonographs = extractMonographs(trends);
  const monographs =
    dynamicMonographs.length > 0
      ? dynamicMonographs
      : FALLBACK_MONOGRAPHS;

  /* ── Map status → colour class ── */
  const statusColor = (s: string) => {
    switch (s.toLowerCase()) {
      case 'available':
        return 'text-accent-rust';
      case 'backorder':
        return 'text-secondary';
      case 'archive':
      default:
        return 'text-outline';
    }
  };

  return (
    <section className="w-full px-gutter py-16 bg-surface-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          {/* Form (col 7) — unchanged */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 space-y-6">
            <div className="space-y-2">
              <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-accent-rust font-semibold block">
                Bi-Weekly Research Dossier
              </span>
              <h3 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight">
                Trend Intelligence in Your Atelier
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xl">
                Receive confidential chromatic palettes, material spec audits,
                and sociological interior forecasts before they enter market
                circulation. Written for practicing studios.
              </p>
            </div>

            <form
              className="flex flex-col sm:flex-row gap-3 pt-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                className="flex-1 bg-surface-offwhite font-body-sm text-body-sm px-4 py-3.5 text-on-surface placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-primary transition-all"
                placeholder="atelier@architecturedesk.com"
                type="email"
              />
              <button
                className="bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest px-8 py-3.5 hover:bg-accent-rust transition-colors font-semibold whitespace-nowrap"
                type="submit"
              >
                Request Access
              </button>
            </form>

            <div className="flex items-center gap-4 font-body-sm text-body-sm text-secondary pt-2">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-rust" />
                Curated by London &amp; Basel Bureaus
              </span>
              <span>•</span>
              <span>No commercial placement</span>
            </div>
          </div>

          {/* Monographs (col 5) — now dynamic */}
          <div className="lg:col-span-5 bg-surface-container-lowest p-8 md:p-10 space-y-6">
            <div className="space-y-1">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold block">
                Published Forecast Monographs
              </span>
              <span className="font-body-sm text-body-sm text-secondary">
                Exhaustive 80-page print volumes available in slipcase
              </span>
            </div>
            <ul className="space-y-4 font-body-md text-body-md">
              {monographs.map((m, i) => (
                <li
                  key={`${m.volume}-${i}`}
                  className="flex items-start justify-between pb-3.5"
                >
                  <div>
                    <a
                      className="font-serif text-headline-sm text-primary hover:text-accent-rust transition-colors block"
                      href={m.slug ? `/trends/${m.slug}` : '#'}
                    >
                      {m.volume}
                    </a>
                    <span className="font-body-sm text-body-sm text-secondary">
                      {m.edition}
                    </span>
                  </div>
                  <span
                    className={`font-label-md text-label-md uppercase font-semibold ${statusColor(
                      m.status
                    )}`}
                  >
                    {m.status}
                  </span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold hover:text-accent-rust transition-colors inline-flex items-center gap-1"
                href="#"
              >
                <span>View Archival Slipcase Library</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}