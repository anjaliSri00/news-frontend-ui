"use client";

import { useEffect, useState } from "react";

interface HomeDecorArticle {
  id: string;
  code: string;
  slug: string;
  title: string;
  excerpt: string;
  featured_image: string;
  category: string;
  tags: string[];
  published_at: string | null;
  room_type: string;
  style: string;
  layout_type: "featured" | "medium" | "compact";
  views: number;
  likes: number;
  read_time?: number;
}

export default function HomePage() {
  const [articles, setArticles] = useState<HomeDecorArticle[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/home-decor`,
        );
        const body = await res.json();
        if (cancelled) return;
        if (body.meta?.status === 200) {
          setArticles(body.data?.home_decor ?? []);
        }
      } catch (err) {
        console.error("[home-page] fetch failed", err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const formatDate = (iso: string | null) => {
    if (!iso) return "";
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? ""
      : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  const formatCategory = (category: string) =>
    category
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const formatRoomType = (room: string) =>
    room.charAt(0).toUpperCase() + room.slice(1);

  // ─── Slices per section ("another data value" = different combinations) ──
  const criticalHero = articles[0];
  const criticalSmall = articles.slice(1, 3);

  const lightingItems =
    articles.length >= 4 ? articles.slice(1, 4) : articles.slice(0, 3);

  const archiveItems = articles.slice(0, 4);

  return (
    <>
      <main className="w-full bg-surface">
        <div className="flex flex-col w-full bg-surface text-on-surface">
          {/* ── Hero (unchanged) ─────────────────────────────────── */}
          <section className="relative w-full min-h-192 flex flex-col justify-center px-gutter pb-space-xl pt-space-xl overflow-hidden bg-surface-offwhite">
            <div
              className="absolute inset-0 opacity-40 mix-blend-multiply bg-cover bg-center pointer-events-none"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnH3eGIMntHVYNzBV5p_jyNrFYwCv3K-f_t7ZfSOCpNr0HRPTVOdi-WaH6-6ZHm4I3Oq5lBgWuGol7vvy5nrDnEy96pXlIN2juztr1ag8hy8giwDdMfFp7d2V3Sf64wndfMwGWMtLnnkyccW5cAp6qyUBSvtL18J16hPHIIBVHfexVgtK0ZDwkRlVn6ccS0lGK8vtzedaKthSbie9JmILDt1AJy7dPdC27aVJ3sn46j0uyPJ6JkhSt')",
              }}
            />
            <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-space-md items-end">
              <div className="lg:col-span-8 flex flex-col gap-space-sm">
                <div className="flex items-center gap-space-xs text-label-md uppercase tracking-wider text-primary">
                  <span>Seasonal Monograph</span>
                  <span>/</span>
                  <span>Vol. 42</span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary max-w-3xl">
                  The Architecture of Stillness: Materiality &amp; Domestic Space
                </h1>
                <p className="font-body-lg text-body-lg font-normal max-w-2xl mt-space-xs">
                  An inquiry into how raw tactile surfaces, restrained geometry and
                  controlled illumination cultivate psychological refuge in
                  contemporary residential design.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
                <a
                  href="#featured-articles"
                  className="bg-primary-container text-on-primary px-8 py-4 text-label-md uppercase tracking-wider hover:bg-surface hover:text-primary transition-all border border-primary-container"
                >
                  Explore Edition
                </a>
              </div>
            </div>
          </section>

          {/* ── Editorial Ticker (static) ────────────────────────── */}
          <section className="w-full bg-surface-container-low py-space-sm px-gutter">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-space-md text-body-sm text-on-surface-variant">
              <div className="flex items-center gap-space-sm">
                <span className="text-primary font-bold">Curated Essays</span>
                <span>•</span>
                <span>Spatial Interventions</span>
                <span>•</span>
                <span>Lighting Studies</span>
                <span>•</span>
                <span>Material Science</span>
              </div>
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span>Estimated reading time: 45 min total</span>
              </div>
            </div>
          </section>

          {/* ── Seasonal Spotlight — API-driven ──────────────────── */}
          <section
            className="max-w-7xl mx-auto w-full px-gutter py-space-xl"
            id="featured-articles"
          >
            <div className="flex justify-between items-end mb-space-lg">
              <div>
                <span className="text-label-md uppercase tracking-wider text-primary">
                  Seasonal Spotlight
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary mt-space-xs">
                  Critical Dispatches
                </h2>
              </div>
              <a
                href="#"
                className="hidden sm:flex items-center gap-space-xs text-label-md uppercase tracking-wider text-primary hover:opacity-75"
              >
                View All Articles
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            {criticalHero ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
                <article className="lg:col-span-8 flex flex-col group cursor-pointer">
                  <div
                    className="w-full h-[480px] bg-cover bg-center overflow-hidden mb-space-sm bg-surface-container"
                    style={{
                      backgroundImage: criticalHero.featured_image
                        ? `url('${criticalHero.featured_image}')`
                        : undefined,
                    }}
                  >
                    <div className="w-full h-full bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center gap-space-sm text-label-md uppercase tracking-wider text-primary">
                      <span>{formatCategory(criticalHero.category)}</span>
                      <span>—</span>
                      <span>{formatDate(criticalHero.published_at)}</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-primary group-hover:opacity-80 transition-opacity">
                      {criticalHero.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                      {criticalHero.excerpt}
                    </p>
                  </div>
                </article>

                <div className="lg:col-span-4 flex flex-col justify-between gap-space-md">
                  {criticalSmall.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col group cursor-pointer"
                    >
                      <div
                        className="w-full h-52 bg-cover bg-center overflow-hidden mb-space-sm bg-surface-container"
                        style={{
                          backgroundImage: item.featured_image
                            ? `url('${item.featured_image}')`
                            : undefined,
                        }}
                      />
                      <div className="flex flex-col gap-space-xs">
                        <span className="text-label-md uppercase tracking-wider text-primary">
                          {formatCategory(item.category)}
                        </span>
                        <h4 className="font-headline-sm text-headline-sm text-primary">
                          {item.title}
                        </h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {item.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              /* Fallback: mock content (unchanged, shows during loading/error) */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
                <article className="lg:col-span-8 flex flex-col group cursor-pointer">
                  <div
                    className="w-full h-[480px] bg-cover bg-center overflow-hidden mb-space-sm"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChs67t1arrBliqhetC11CUYTlDKgE8ygNwPwv23BqZ-AqEvp-T4BNTsxjpFtvkdvVynj4qeWLy-WCJlH-WjeyQlz319-0v-V0URQhUyNGRzzz_lrNMiNj5sC4VFR0TSb2I_zGQYez3N2E91N7IvVIAQCl1I8rO0oXIjQBgEBFlombaanlEYVqqjMtCxr0d1AeB_ZrLuAz6TJ9Bp-6kxWwot2nQ3rZ00Otum9C6PV5wHGMow8Jsg_-a')",
                    }}
                  >
                    <div className="w-full h-full bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center gap-space-sm text-label-md uppercase tracking-wider text-primary">
                      <span>Minimalist Architecture</span>
                      <span>—</span>
                      <span>Oct 2024</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-primary group-hover:opacity-80 transition-opacity">
                      Subtractions in Space: The Brutalist Domus in Kyoto
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                      By stripping away decorative excess, local architects have framed
                      an introspective dialogue between raw structural concrete and
                      seasonal garden elements.
                    </p>
                  </div>
                </article>
                <div className="lg:col-span-4 flex flex-col justify-between gap-space-md">
                  <article className="flex flex-col group cursor-pointer">
                    <div
                      className="w-full h-52 bg-cover bg-center overflow-hidden mb-space-sm"
                      style={{
                        backgroundImage:
                          "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEWN6wmdsQGhmn_ZU8AUa3Gen2AAAGm6fyqsDdZu6WGv860q3bbcJbs-3erxg6IRhIQg7siDd7VSoi8EQtqfZEXac79D2SjGQ-7HdaKXFK6vP8NMY3xPk62l0NGdo9Utwp6N2G7mHgzoL5Ww8YVufqLMIev6t2Cf56KjDA_5P3f1XwAtiIptBJIojyjymI2nU6xGqH3Ae_r5zWBXFcWdhIJyYBs1Suo578pTEOYAVLLAa-YeNB3bIE')",
                      }}
                    />
                    <div className="flex flex-col gap-space-xs">
                      <span className="text-label-md uppercase tracking-wider text-primary">
                        Spatial Intervention
                      </span>
                      <h4 className="font-headline-sm text-headline-sm text-primary">
                        The Art of the Threshold: Vertical Circulation
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Reimagining staircases not merely as connectors, but as
                        suspended sculptural installations.
                      </p>
                    </div>
                  </article>
                  <article className="flex flex-col group cursor-pointer">
                    <div
                      className="w-full h-52 bg-cover bg-center overflow-hidden mb-space-sm"
                      style={{
                        backgroundImage:
                          "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-7kFZwGncs39ahU9-fxIZBUy6HAmLn80BEoriVg4hGqvwr7GoTL0m0HLA_YW9yWu3LH-ccRyq4raQRUk_vSKFg44nFlRA5lVJ1M-pOxrfJr7bQPsTJpGpOgneAhginv5zz766oNFV1EDMH_lR7b_tc6lQnDnI5-CZ-foRjO5Fk9kNdALw-NEw1P6km3epr07mIZlF5cmRIwIfxHnbJU1KkgMhCuTx3Qfpvx85P5DKo8fFcXjsQxaZ')",
                      }}
                    />
                    <div className="flex flex-col gap-space-xs">
                      <span className="text-label-md uppercase tracking-wider text-primary">
                        Material Science
                      </span>
                      <h4 className="font-headline-sm text-headline-sm text-primary">
                        Rammed Earth &amp; Thermal Mass Dynamics
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        How ancient soil compositions regulate indoor climates with
                        absolute zero mechanical energy.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            )}
          </section>

          {/* ── Pull Quote (static) ──────────────────────────────── */}
          <section className="w-full bg-surface-container py-space-xl px-gutter my-space-lg">
            <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-space-md">
              <div className="w-12 h-px bg-primary" />
              <blockquote className="font-headline-lg text-headline-lg text-primary italic font-normal leading-relaxed">
                “Architecture is not merely about enclosing space, but about
                choreographing the passage of light through time and matter.”
              </blockquote>
              <span className="text-label-md uppercase tracking-wider text-on-surface-variant">
                — Juhani Pallasmaa, Spatial Discourse Monograph
              </span>
              <div className="w-12 h-px bg-primary" />
            </div>
          </section>

          {/* ── Lighting Studies — API-driven ────────────────────── */}
          <section className="max-w-7xl mx-auto w-full px-gutter py-space-xl">
            <div className="flex justify-between items-end mb-space-lg">
              <div>
                <span className="text-label-md uppercase tracking-wider text-primary">
                  Specialized Focus
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary mt-space-xs">
                  Lighting Studies &amp; Materiality
                </h2>
              </div>
            </div>

            {lightingItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                {lightingItems.map((item, i) => (
                  <article
                    key={item.id}
                    className="flex flex-col group cursor-pointer"
                  >
                    <div
                      className="w-full h-80 bg-cover bg-center overflow-hidden mb-space-sm bg-surface-container"
                      style={{
                        backgroundImage: item.featured_image
                          ? `url('${item.featured_image}')`
                          : undefined,
                      }}
                    />
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-label-md uppercase tracking-wider text-primary">
                          {formatCategory(item.category)}
                        </span>
                        <span className="text-body-sm text-on-surface-variant">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-primary">
                        {item.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Fallback: mock */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                {[
                  {
                    label: "Lighting Study",
                    idx: "01",
                    title: "Heliotropic Interiors: Tracking the Equinox",
                    copy: "An empirical study on orienting domestic living zones to capture optimal diurnal solar arcs.",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuASgP0EJcelq9YCIqctC-grdCjQFLZNZyL4aaxb7NsJao5XwZKyiQzSnNGQY0pUvGuKgFfni0t6yWorclo_0WgsX1sP_fK7poP-kUBDhzZst_110UJxdb_LcQqyjwOCUVviKKalGi5eXm-gMq_JGQOewZMYSSBYJU17gDYyDboJ2UAddezgfAn6ePx1AiKnBwPa7_zasnUi6pgfbQBg1joZWGIWW0SZJGL3xgaHVi1MXKBRuOIfZz8O",
                  },
                  {
                    label: "Material Science",
                    idx: "02",
                    title: "The Patina Index: Aging in Architectural Surfaces",
                    copy: "Embracing the wear of time through living metals, unsealed stones, and vegetable-tanned leathers.",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXIkgkO9Tc0ffoJUPmdXo0AsJ-npwiLSSCAKTI0emiqBq4-5vSOFaqwvg776m1jtcvCsEXoN9vupX-UrBUabXgV2OCs2VtsrJvd8UAItdmht6NKBiAIIrgZRzaKk6WB7KtQkXrnUUCWc0jdnT1FcMo6e5-2GP-pYrZsB5CK2ybcX1F-ir8iLefUakxLRxK1MtjfVgLsyhYTmx9ukj183x8vMCD7KEtVK_TwlelU529IZYIn1w1rOc-",
                  },
                  {
                    label: "Spatial Intervention",
                    idx: "03",
                    title: "Carving the Subterranean: Light in Dark Volumes",
                    copy: "Translating subterranean excavation into tranquil meditative chambers using optical light pipes.",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9Z3BubUIIY14DJeBnULNV4FgXbia1GMQIWIW7ksgivuSoqxqSyydgAij4Fw9k3-OaoH9jcVoljRlLdNd3mHQCD0lfW5WjqO2z2qOQat-jLBDZwA6wIJMxYJ971a0rea6H6xotD0k7FEnNbAmY4R1RLFUN9JRC-gZ5J4Pvqp0vwO07Fi99HuBnLD8atcKgBSit-KJDFEpV6kz-Zxg10nc7pJI3lpGLYPGtY3LeOF6JZpsLEIJhl_2s",
                  },
                ].map((c) => (
                  <article key={c.idx} className="flex flex-col group cursor-pointer">
                    <div
                      className="w-full h-80 bg-cover bg-center overflow-hidden mb-space-sm"
                      style={{ backgroundImage: `url('${c.img}')` }}
                    />
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-label-md uppercase tracking-wider text-primary">
                          {c.label}
                        </span>
                        <span className="text-body-sm text-on-surface-variant">
                          {c.idx}
                        </span>
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-primary">
                        {c.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {c.copy}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* ── Archive Preview — API-driven ─────────────────────── */}
          <section className="w-full bg-surface-offwhite py-space-xl px-gutter my-space-lg">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              <div className="lg:col-span-5 flex flex-col gap-space-md">
                <span className="text-label-md uppercase tracking-wider text-primary">
                  Archive Index
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary">
                  Explore by Typology &amp; Scale
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Filter our complete digital library of architectural critiques,
                  interior monographs, and technical construction details spanning
                  the past decade.
                </p>
                <div className="flex flex-wrap gap-space-xs pt-space-xs">
                  <button className="bg-primary-container text-on-primary px-4 py-2 text-label-md uppercase tracking-wider">
                    All Works
                  </button>
                  {["Residential", "Cultural", "Adaptive Reuse", "Interiors"].map(
                    (l) => (
                      <button
                        key={l}
                        className="bg-surface border border-border-subtle text-on-surface px-4 py-2 text-label-md uppercase tracking-wider hover:border-primary"
                      >
                        {l}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-space-sm">
                {archiveItems.length > 0
                  ? archiveItems.map((item) => (
                      <a
                        key={item.id}
                        href={`/home-decor/${item.slug}`}
                        className="flex items-center justify-between py-space-sm border-b border-border-subtle group cursor-pointer hover:pl-space-xs transition-all"
                      >
                        <div className="flex flex-col">
                          <span className="text-label-md text-on-surface-variant">
                            {formatRoomType(item.room_type)} ·{" "}
                            {formatCategory(item.category)}
                          </span>
                          <h4 className="font-headline-sm text-headline-sm text-primary">
                            {item.title}
                          </h4>
                        </div>
                        <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">
                          arrow_outward
                        </span>
                      </a>
                    ))
                  : [
                      ["Milan, Italy", "The Brera Gallery Apartment Renovation"],
                      ["Hokkaido, Japan", "Concrete Monolith Amidst Snowscapes"],
                      ["Oaxaca, Mexico", "Sun-Dried Brick Courtyard Residence"],
                      ["Zurich, Switzerland", "Adaptive Reuse of an Industrial Flour Mill"],
                    ].map(([loc, title]) => (
                      <a
                        key={title}
                        href="#"
                        className="flex items-center justify-between py-space-sm border-b border-border-subtle group cursor-pointer hover:pl-space-xs transition-all"
                      >
                        <div className="flex flex-col">
                          <span className="text-label-md text-on-surface-variant">
                            {loc}
                          </span>
                          <h4 className="font-headline-sm text-headline-sm text-primary">
                            {title}
                          </h4>
                        </div>
                        <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">
                          arrow_outward
                        </span>
                      </a>
                    ))}
              </div>
            </div>
          </section>

          {/* ── Newsletter (static) ──────────────────────────────── */}
          <section className="max-w-5xl mx-auto w-full px-gutter py-space-xl text-center flex flex-col items-center gap-space-md">
            <span className="text-label-md uppercase tracking-wider text-primary">
              Spatial Intelligence Dispatch
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary max-w-xl">
              Receive Uncompromising Architectural Critique Every Friday
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              Join 45,000+ architects, interior designers, and spatial theorists who
              rely on Form &amp; Field for weekly dispatches.
            </p>
            <form
              className="flex flex-col sm:flex-row w-full max-w-md gap-space-xs mt-space-sm"
              action="#"
            >
              <input
                type="email"
                placeholder="Enter your professional email"
                className="bg-surface-offwhite border border-border-subtle px-4 py-3 text-body-md w-full focus:outline-none focus:border-primary-container text-on-surface"
              />
              <button
                type="submit"
                className="bg-primary-container text-on-primary px-8 py-3 text-label-md uppercase tracking-wider hover:bg-surface hover:text-primary border border-primary-container transition-all whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <span className="text-body-sm text-on-surface-variant mt-space-xs">
              No spam. Unsubscribe at any time with a single click.
            </span>
          </section>
        </div>
      </main>
    </>
  );
}

// "use client";

// import { HomeDecorLiveSection } from "@/components/pages/HomeDecorLiveSection";

// export default function HomePage() {

//   return (
//     <>
//       <main className="w-full bg-surface">
//         <div className="flex flex-col w-full bg-surface text-on-surface">
//           {/* ── Hero ─────────────────────────────────────────────── */}
//           <section className="relative w-full min-h-192 flex flex-col justify-center px-gutter pb-space-xl pt-space-xl overflow-hidden bg-surface-offwhite">
//             <div
//               className="absolute inset-0 opacity-40 mix-blend-multiply bg-cover bg-center pointer-events-none"
//               aria-hidden="true"
//               style={{
//                 backgroundImage:
//                   "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnH3eGIMntHVYNzBV5p_jyNrFYwCv3K-f_t7ZfSOCpNr0HRPTVOdi-WaH6-6ZHm4I3Oq5lBgWuGol7vvy5nrDnEy96pXlIN2juztr1ag8hy8giwDdMfFp7d2V3Sf64wndfMwGWMtLnnkyccW5cAp6qyUBSvtL18J16hPHIIBVHfexVgtK0ZDwkRlVn6ccS0lGK8vtzedaKthSbie9JmILDt1AJy7dPdC27aVJ3sn46j0uyPJ6JkhSt')",
//               }}
//             />
//             <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-space-md items-end">
//               <div className="lg:col-span-8 flex flex-col gap-space-sm">
//                 <div className="flex items-center gap-space-xs text-label-md uppercase tracking-wider text-primary">
//                   <span>Seasonal Monograph</span>
//                   <span>/</span>
//                   <span>Vol. 42</span>
//                 </div>
//                 <h1 className="font-headline-xl text-headline-xl text-primary max-w-3xl">
//                   The Architecture of Stillness: Materiality &amp; Domestic Space
//                 </h1>
//                 <p className="font-body-lg text-body-lg font-normal max-w-2xl mt-space-xs">
//                   An inquiry into how raw tactile surfaces, restrained geometry and
//                   controlled illumination cultivate psychological refuge in
//                   contemporary residential design.
//                 </p>
//               </div>
//               <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
//                 <a
//                   href="#featured-articles"
//                   className="bg-primary-container text-on-primary px-8 py-4 text-label-md uppercase tracking-wider hover:bg-surface hover:text-primary transition-all border border-primary-container"
//                 >
//                   Explore Edition
//                 </a>
//               </div>
//             </div>
//           </section>

//    <HomeDecorLiveSection/>

//           {/* ── Editorial Ticker ─────────────────────────────────── */}
//           <section className="w-full bg-surface-container-low py-space-sm px-gutter">
//             <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-space-md text-body-sm text-on-surface-variant">
//               <div className="flex items-center gap-space-sm">
//                 <span className="text-primary font-bold">Curated Essays</span>
//                 <span>•</span>
//                 <span>Spatial Interventions</span>
//                 <span>•</span>
//                 <span>Lighting Studies</span>
//                 <span>•</span>
//                 <span>Material Science</span>
//               </div>
//               <div className="flex items-center gap-space-sm">
//                 <span className="material-symbols-outlined text-sm">schedule</span>
//                 <span>Estimated reading time: 45 min total</span>
//               </div>
//             </div>
//           </section>

//           {/* ── Seasonal Spotlight Bento Grid ────────────────────── */}
//           <section
//             className="max-w-7xl mx-auto w-full px-gutter py-space-xl"
//             id="featured-articles"
//           >
//             <div className="flex justify-between items-end mb-space-lg">
//               <div>
//                 <span className="text-label-md uppercase tracking-wider text-primary">
//                   Seasonal Spotlight
//                 </span>
//                 <h2 className="font-headline-lg text-headline-lg text-primary mt-space-xs">
//                   Critical Dispatches
//                 </h2>
//               </div>
//               <a
//                 href="#"
//                 className="hidden sm:flex items-center gap-space-xs text-label-md uppercase tracking-wider text-primary hover:opacity-75"
//               >
//                 View All Articles
//                 <span className="material-symbols-outlined text-sm">
//                   arrow_forward
//                 </span>
//               </a>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
//               {/* Main spotlight */}
//               <article className="lg:col-span-8 flex flex-col group cursor-pointer">
//                 <div
//                   className="w-full h-[480px] bg-cover bg-center overflow-hidden mb-space-sm"
//                   style={{
//                     backgroundImage:
//                       "url('https://lh3.googleusercontent.com/aida-public/AB6AXuChs67t1arrBliqhetC11CUYTlDKgE8ygNwPwv23BqZ-AqEvp-T4BNTsxjpFtvkdvVynj4qeWLy-WCJlH-WjeyQlz319-0v-V0URQhUyNGRzzz_lrNMiNj5sC4VFR0TSb2I_zGQYez3N2E91N7IvVIAQCl1I8rO0oXIjQBgEBFlombaanlEYVqqjMtCxr0d1AeB_ZrLuAz6TJ9Bp-6kxWwot2nQ3rZ00Otum9C6PV5wHGMow8Jsg_-a')",
//                   }}
//                 >
//                   <div className="w-full h-full bg-primary/0 group-hover:bg-primary/10 transition-colors" />
//                 </div>
//                 <div className="flex flex-col gap-space-xs">
//                   <div className="flex items-center gap-space-sm text-label-md uppercase tracking-wider text-primary">
//                     <span>Minimalist Architecture</span>
//                     <span>—</span>
//                     <span>Oct 2024</span>
//                   </div>
//                   <h3 className="font-headline-md text-headline-md text-primary group-hover:opacity-80 transition-opacity">
//                     Subtractions in Space: The Brutalist Domus in Kyoto
//                   </h3>
//                   <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
//                     By stripping away decorative excess, local architects have framed
//                     an introspective dialogue between raw structural concrete and
//                     seasonal garden elements.
//                   </p>
//                 </div>
//               </article>

//               {/* Secondary stack */}
//               <div className="lg:col-span-4 flex flex-col justify-between gap-space-md">
//                 <article className="flex flex-col group cursor-pointer">
//                   <div
//                     className="w-full h-52 bg-cover bg-center overflow-hidden mb-space-sm"
//                     style={{
//                       backgroundImage:
//                         "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEWN6wmdsQGhmn_ZU8AUa3Gen2AAAGm6fyqsDdZu6WGv860q3bbcJbs-3erxg6IRhIQg7siDd7VSoi8EQtqfZEXac79D2SjGQ-7HdaKXFK6vP8NMY3xPk62l0NGdo9Utwp6N2G7mHgzoL5Ww8YVufqLMIev6t2Cf56KjDA_5P3f1XwAtiIptBJIojyjymI2nU6xGqH3Ae_r5zWBXFcWdhIJyYBs1Suo578pTEOYAVLLAa-YeNB3bIE')",
//                     }}
//                   />
//                   <div className="flex flex-col gap-space-xs">
//                     <span className="text-label-md uppercase tracking-wider text-primary">
//                       Spatial Intervention
//                     </span>
//                     <h4 className="font-headline-sm text-headline-sm text-primary">
//                       The Art of the Threshold: Vertical Circulation
//                     </h4>
//                     <p className="font-body-sm text-body-sm text-on-surface-variant">
//                       Reimagining staircases not merely as connectors, but as
//                       suspended sculptural installations.
//                     </p>
//                   </div>
//                 </article>

//                 <article className="flex flex-col group cursor-pointer">
//                   <div
//                     className="w-full h-52 bg-cover bg-center overflow-hidden mb-space-sm"
//                     style={{
//                       backgroundImage:
//                         "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-7kFZwGncs39ahU9-fxIZBUy6HAmLn80BEoriVg4hGqvwr7GoTL0m0HLA_YW9yWu3LH-ccRyq4raQRUk_vSKFg44nFlRA5lVJ1M-pOxrfJr7bQPsTJpGpOgneAhginv5zz766oNFV1EDMH_lR7b_tc6lQnDnI5-CZ-foRjO5Fk9kNdALw-NEw1P6km3epr07mIZlF5cmRIwIfxHnbJU1KkgMhCuTx3Qfpvx85P5DKo8fFcXjsQxaZ')",
//                     }}
//                   />
//                   <div className="flex flex-col gap-space-xs">
//                     <span className="text-label-md uppercase tracking-wider text-primary">
//                       Material Science
//                     </span>
//                     <h4 className="font-headline-sm text-headline-sm text-primary">
//                       Rammed Earth &amp; Thermal Mass Dynamics
//                     </h4>
//                     <p className="font-body-sm text-body-sm text-on-surface-variant">
//                       How ancient soil compositions regulate indoor climates with
//                       absolute zero mechanical energy.
//                     </p>
//                   </div>
//                 </article>
//               </div>
//             </div>
//           </section>

//           {/* ── Pull Quote ───────────────────────────────────────── */}
//           <section className="w-full bg-surface-container py-space-xl px-gutter my-space-lg">
//             <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-space-md">
//               <div className="w-12 h-px bg-primary" />
//               <blockquote className="font-headline-lg text-headline-lg text-primary italic font-normal leading-relaxed">
//                 “Architecture is not merely about enclosing space, but about
//                 choreographing the passage of light through time and matter.”
//               </blockquote>
//               <span className="text-label-md uppercase tracking-wider text-on-surface-variant">
//                 — Juhani Pallasmaa, Spatial Discourse Monograph
//               </span>
//               <div className="w-12 h-px bg-primary" />
//             </div>
//           </section>

//           {/* ── Lighting Studies & Materiality ───────────────────── */}
//           <section className="max-w-7xl mx-auto w-full px-gutter py-space-xl">
//             <div className="flex justify-between items-end mb-space-lg">
//               <div>
//                 <span className="text-label-md uppercase tracking-wider text-primary">
//                   Specialized Focus
//                 </span>
//                 <h2 className="font-headline-lg text-headline-lg text-primary mt-space-xs">
//                   Lighting Studies &amp; Materiality
//                 </h2>
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
//               {[
//                 {
//                   label: "Lighting Study",
//                   idx: "01",
//                   title: "Heliotropic Interiors: Tracking the Equinox",
//                   copy: "An empirical study on orienting domestic living zones to capture optimal diurnal solar arcs.",
//                   img: "https://lh3.googleusercontent.com/aida-public/AB6AXuASgP0EJcelq9YCIqctC-grdCjQFLZNZyL4aaxb7NsJao5XwZKyiQzSnNGQY0pUvGuKgFfni0t6yWorclo_0WgsX1sP_fK7poP-kUBDhzZst_110UJxdb_LcQqyjwOCUVviKKalGi5eXm-gMq_JGQOewZMYSSBYJU17gDYyDboJ2UAddezgfAn6ePx1AiKnBwPa7_zasnUi6pgfbQBg1joZWGIWW0SZJGL3xgaHVi1MXKBRuOIfZz8O",
//                 },
//                 {
//                   label: "Material Science",
//                   idx: "02",
//                   title: "The Patina Index: Aging in Architectural Surfaces",
//                   copy: "Embracing the wear of time through living metals, unsealed stones, and vegetable-tanned leathers.",
//                   img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXIkgkO9Tc0ffoJUPmdXo0AsJ-npwiLSSCAKTI0emiqBq4-5vSOFaqwvg776m1jtcvCsEXoN9vupX-UrBUabXgV2OCs2VtsrJvd8UAItdmht6NKBiAIIrgZRzaKk6WB7KtQkXrnUUCWc0jdnT1FcMo6e5-2GP-pYrZsB5CK2ybcX1F-ir8iLefUakxLRxK1MtjfVgLsyhYTmx9ukj183x8vMCD7KEtVK_TwlelU529IZYIn1w1rOc-",
//                 },
//                 {
//                   label: "Spatial Intervention",
//                   idx: "03",
//                   title: "Carving the Subterranean: Light in Dark Volumes",
//                   copy: "Translating subterranean excavation into tranquil meditative chambers using optical light pipes.",
//                   img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9Z3BubUIIY14DJeBnULNV4FgXbia1GMQIWIW7ksgivuSoqxqSyydgAij4Fw9k3-OaoH9jcVoljRlLdNd3mHQCD0lfW5WjqO2z2qOQat-jLBDZwA6wIJMxYJ971a0rea6H6xotD0k7FEnNbAmY4R1RLFUN9JRC-gZ5J4Pvqp0vwO07Fi99HuBnLD8atcKgBSit-KJDFEpV6kz-Zxg10nc7pJI3lpGLYPGtY3LeOF6JZpsLEIJhl_2s",
//                 },
//               ].map((c) => (
//                 <article
//                   key={c.idx}
//                   className="flex flex-col group cursor-pointer"
//                 >
//                   <div
//                     className="w-full h-80 bg-cover bg-center overflow-hidden mb-space-sm"
//                     style={{ backgroundImage: `url('${c.img}')` }}
//                   />
//                   <div className="flex flex-col gap-space-xs">
//                     <div className="flex items-center justify-between">
//                       <span className="text-label-md uppercase tracking-wider text-primary">
//                         {c.label}
//                       </span>
//                       <span className="text-body-sm text-on-surface-variant">
//                         {c.idx}
//                       </span>
//                     </div>
//                     <h3 className="font-headline-sm text-headline-sm text-primary">
//                       {c.title}
//                     </h3>
//                     <p className="font-body-sm text-body-sm text-on-surface-variant">
//                       {c.copy}
//                     </p>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </section>

//           {/* ── Archive Preview ──────────────────────────────────── */}
//           <section className="w-full bg-surface-offwhite py-space-xl px-gutter my-space-lg">
//             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
//               <div className="lg:col-span-5 flex flex-col gap-space-md">
//                 <span className="text-label-md uppercase tracking-wider text-primary">
//                   Archive Index
//                 </span>
//                 <h2 className="font-headline-lg text-headline-lg text-primary">
//                   Explore by Typology &amp; Scale
//                 </h2>
//                 <p className="font-body-lg text-body-lg text-on-surface-variant">
//                   Filter our complete digital library of architectural critiques,
//                   interior monographs, and technical construction details spanning
//                   the past decade.
//                 </p>
//                 <div className="flex flex-wrap gap-space-xs pt-space-xs">
//                   <button className="bg-primary-container text-on-primary px-4 py-2 text-label-md uppercase tracking-wider">
//                     All Works
//                   </button>
//                   {["Residential", "Cultural", "Adaptive Reuse", "Interiors"].map(
//                     (l) => (
//                       <button
//                         key={l}
//                         className="bg-surface border border-border-subtle text-on-surface px-4 py-2 text-label-md uppercase tracking-wider hover:border-primary"
//                       >
//                         {l}
//                       </button>
//                     ),
//                   )}
//                 </div>
//               </div>

//               <div className="lg:col-span-7 flex flex-col gap-space-sm">
//                 {[
//                   ["Milan, Italy", "The Brera Gallery Apartment Renovation"],
//                   ["Hokkaido, Japan", "Concrete Monolith Amidst Snowscapes"],
//                   ["Oaxaca, Mexico", "Sun-Dried Brick Courtyard Residence"],
//                   ["Zurich, Switzerland", "Adaptive Reuse of an Industrial Flour Mill"],
//                 ].map(([loc, title]) => (
//                   <a
//                     key={title}
//                     href="#"
//                     className="flex items-center justify-between py-space-sm border-b border-border-subtle group cursor-pointer hover:pl-space-xs transition-all"
//                   >
//                     <div className="flex flex-col">
//                       <span className="text-label-md text-on-surface-variant">
//                         {loc}
//                       </span>
//                       <h4 className="font-headline-sm text-headline-sm text-primary">
//                         {title}
//                       </h4>
//                     </div>
//                     <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary">
//                       arrow_outward
//                     </span>
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </section>

//           {/* ── Newsletter CTA ───────────────────────────────────── */}
//           <section className="max-w-5xl mx-auto w-full px-gutter py-space-xl text-center flex flex-col items-center gap-space-md">
//             <span className="text-label-md uppercase tracking-wider text-primary">
//               Spatial Intelligence Dispatch
//             </span>
//             <h2 className="font-headline-lg text-headline-lg text-primary max-w-xl">
//               Receive Uncompromising Architectural Critique Every Friday
//             </h2>
//             <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
//               Join 45,000+ architects, interior designers, and spatial theorists who
//               rely on Form &amp; Field for weekly dispatches.
//             </p>
//             <form
//               className="flex flex-col sm:flex-row w-full max-w-md gap-space-xs mt-space-sm"
//               action="#"
//             >
//               <input
//                 type="email"
//                 placeholder="Enter your professional email"
//                 className="bg-surface-offwhite border border-border-subtle px-4 py-3 text-body-md w-full focus:outline-none focus:border-primary-container text-on-surface"
//               />
//               <button
//                 type="submit"
//                 className="bg-primary-container text-on-primary px-8 py-3 text-label-md uppercase tracking-wider hover:bg-surface hover:text-primary border border-primary-container transition-all whitespace-nowrap"
//               >
//                 Subscribe
//               </button>
//             </form>
//             <span className="text-body-sm text-on-surface-variant mt-space-xs">
//               No spam. Unsubscribe at any time with a single click.
//             </span>
//           </section>
//         </div>
//       </main>
//     </>
//   );
// }