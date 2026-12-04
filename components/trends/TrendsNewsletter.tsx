// components/trends/TrendsNewsletter.tsx
'use client';

export function TrendsNewsletter() {
  return (
    <section className="w-full px-gutter py-16 bg-surface-offwhite">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          {/* Form (col 7) */}
          <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 space-y-6">
            <div className="space-y-2">
              <span className="font-label-md text-label-md uppercase tracking-[0.25em] text-accent-rust font-semibold block">
                Bi-Weekly Research Dossier
              </span>
              <h3 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight">
                Trend Intelligence in Your Atelier
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xl">
                Receive confidential chromatic palettes, material spec audits, and sociological interior forecasts before they enter market circulation. Written for practicing studios.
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

          {/* Monographs (col 5) */}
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
              <li className="flex items-start justify-between pb-3.5">
                <div>
                  <a className="font-serif text-headline-sm text-primary hover:text-accent-rust transition-colors block" href="#">
                    Volume IV: The Vernacular Tactile
                  </a>
                  <span className="font-body-sm text-body-sm text-secondary">Autumn / Winter 2026 Edition</span>
                </div>
                <span className="font-label-md text-label-md text-accent-rust uppercase font-semibold">Available</span>
              </li>
              <li className="flex items-start justify-between pb-3.5">
                <div>
                  <a className="font-serif text-headline-sm text-primary hover:text-accent-rust transition-colors block" href="#">
                    Volume III: Monolithic Stone &amp; Light
                  </a>
                  <span className="font-body-sm text-body-sm text-secondary">Spring / Summer 2026 Archive</span>
                </div>
                <span className="font-label-md text-label-md text-secondary uppercase font-semibold">Backorder</span>
              </li>
              <li className="flex items-start justify-between pb-3.5">
                <div>
                  <a className="font-serif text-headline-sm text-primary hover:text-accent-rust transition-colors block" href="#">
                    Volume II: Quiet Electronics
                  </a>
                  <span className="font-body-sm text-body-sm text-secondary">Annual Special Dossier 2025</span>
                </div>
                <span className="font-label-md text-label-md text-outline uppercase font-semibold">Archive</span>
              </li>
            </ul>
            <div className="pt-2">
              <a className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold hover:text-accent-rust transition-colors inline-flex items-center gap-1" href="#">
                <span>View Archival Slipcase Library</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}