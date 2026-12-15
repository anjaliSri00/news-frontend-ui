// components/trends/TrendsPaletteSection.tsx
import type { TrendItem } from '@/types/editorial';

interface PaletteCard {
  number: string;
  kind: string;
  title: string;
  description: string;
  colors: string[];
  labels: string[];
  count: number;
}

const FALLBACK_PALETTES: PaletteCard[] = [
  {
    number: '01',
    kind: 'Cool Monolith',
    title: 'Mineral Depths',
    description:
      'Deep oceanic tones meeting basalt greys, used in full-room color drenches to create introspective calm.',
    colors: ['#0b1f3a', '#2C3B4D', '#7E8D9F', '#DCE2E6'],
    labels: ['Deep Navy', 'Basalt', 'Silver Chalk'],
    count: 12,
  },
  {
    number: '02',
    kind: 'Warm Clay',
    title: 'Raw Earth',
    description:
      'Unfired clays, crushed terracotta, and sienna lime washes grounding urban interiors in geological memory.',
    colors: ['#8C3F2E', '#B56748', '#D19E75', '#EAE0D2'],
    labels: ['Terracotta', 'Sienna', 'Warm Dune'],
    count: 9,
  },
  {
    number: '03',
    kind: 'Lithic Neutral',
    title: 'Honed Minerals',
    description:
      'Porous Roman travertine, cloudy Ceppo di Gré, and honed granites defining weight and monumental pause.',
    colors: ['#3A3836', '#7A7670', '#BDB8AC', '#F4F1EA'],
    labels: ['Graphite', 'Porous Stone', 'Limestone'],
    count: 14,
  },
  {
    number: '04',
    kind: 'Organic Grain',
    title: 'Tactile Woods',
    description:
      'Torrefied timber, ebonized ash, and unlacquered burl walnut introducing rich grain rhythm to minimal spaces.',
    colors: ['#1C1613', '#4A3222', '#855D3E', '#BA9877'],
    labels: ['Charred Ash', 'Burl Walnut', 'Natural Oak'],
    count: 11,
  },
];

export function TrendsPaletteSection({
  trends = [],
}: {
  trends?: TrendItem[];
}) {
  /* ── Build palettes from trends that actually have colors ── */
  const dynamic: PaletteCard[] = trends
    .filter((t) => t.colors && t.colors.length >= 2)
    .slice(0, 4)
    .map((t, i) => ({
      number: String(i + 1).padStart(2, '0'),
      kind: t.trend_category || 'Palette',
      title: t.title,
      description: t.excerpt || '',
      colors: t.colors.slice(0, 4),
      labels: [],
      count: 0,
    }));

  const palettes = dynamic.length > 0 ? dynamic : FALLBACK_PALETTES;

  return (
    <section className="w-full px-gutter py-12 bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-label-md text-label-md uppercase tracking-[0.28em] text-on-primary-container block font-semibold">
              Seasonal Chromatic Study • Autumn / Winter 2026
            </span>
            <h2 className="font-headline-lg text-headline-lg font-serif tracking-tight uppercase leading-none">
              The Material Palette Synthesis
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-primary-container max-w-md font-light">
            Four distinct chromatic and structural directions documented through
            current atelier prototypes and architectural finishes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {palettes.map((p) => (
            <div
              key={p.number}
              className="bg-surface-container-highest/10 p-6 flex flex-col justify-between space-y-6 group hover:bg-surface-container-highest/15 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md uppercase tracking-widest text-on-primary-container font-semibold">
                    {p.number} • Palette
                  </span>
                  <span className="font-label-md text-label-md text-on-primary-container uppercase">
                    {p.kind}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md font-serif text-on-primary">
                  {p.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-primary-container font-light">
                  {p.description}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex gap-2 h-10 w-full">
                  {p.colors.map((hex) => (
                    <div
                      key={hex}
                      className="flex-1 group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
                {p.labels.length > 0 && (
                  <div className="flex justify-between font-label-md text-[11px] text-on-primary-container tracking-wider uppercase pt-1">
                    {p.labels.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </div>
                )}
                {p.count > 0 && (
                  <a
                    className="inline-flex items-center gap-1 font-label-md text-label-md uppercase tracking-wider text-primary-fixed hover:text-on-primary pt-2 transition-colors"
                    href="#"
                  >
                    <span>Inspect {p.count} Applications</span>
                    <span className="material-symbols-outlined text-[14px]">
                      arrow_forward
                    </span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}