// components/trends/TrendsHero.tsx
export function TrendsHero({ totalTrends }: { totalTrends: number }) {
  return (
    <section className="w-full px-gutter pt-8 pb-10 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto flex flex-col">
        <div className="flex items-center gap-3 font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase mb-4">
          <span>Category</span>
          <span className="text-outline-variant">/</span>
          <span className="text-on-surface-variant font-medium">Spatial Forecast &amp; Materiality</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-headline-xl text-headline-xl tracking-tight text-primary font-serif uppercase leading-none">
              Trends: Beyond the Moodboard
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl font-light leading-relaxed">
              Investigating cyclical aesthetics, emerging pigment science, bio-circular materiality, and adaptive spatial shifts shaping global interiors and architecture.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="bg-surface-offwhite px-5 py-4 w-full lg:w-auto flex flex-col gap-1.5">
              <span className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold">
                Editorial Registry
              </span>
              <div className="font-label-md text-label-md text-secondary tracking-wider uppercase flex items-center gap-2">
                <span>{totalTrends} Forecast Reports</span>
                <span className="text-outline-variant">•</span>
                <span>Updated Bi-Weekly</span>
              </div>
              <span className="font-label-md text-label-md text-accent-rust tracking-widest uppercase font-semibold">
                Autumn / Winter 2026 Edition
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}