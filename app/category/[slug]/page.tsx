// app/category/[slug]/page.tsx
import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getAllCategories } from "@/lib/services";
import { CategoryPage } from "@/components/pages/CategoryPage";
import EventsPage from "@/components/pages/EventsPage";
import type { Article, CategorySlug } from "@/lib/models";
import { Link } from "@/lib/router";
import fetchApiResponse from "@/helper/api_data_store";
import ShowroomsPage from "../../showroom-showcase/page";
import type {
  DesignTechExtra,
  DesignTechItem,
  FurnitureItem,
  NewsArticle,
  ProductItem,
  ProjectItem,
} from "@/types/editorial";
import { mapNewsToArticle } from "@/lib/mappers/news";
import TrendsCategoryPage from "@/app/trends/page";
import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { ProductsPage } from "@/components/pages/ProductsPage";
import { FurniturePage } from "@/components/pages/FurniturePage";
import { FurnitureProduct } from "@/types/furniture";
// import { SpecialReportsPage } from "@/components/pages/SpecialReportsPage";
import {
  SpecialReportsPage,
  type NewsItem,
} from "@/components/pages/SpecialReportsPage";

interface DesignerItem {
  id: string;
  name: string;
  slug: string;
  excerpt: string;
  city: string;
  country: string;
  specialization: string;
  featured_image_url: string | null;
  avatar_url: string | null;
}

function mapFurnitureItem(f: FurnitureItem): FurnitureProduct {
  // price_range like "£150 - £300" or "$1,250" → first number
  const matches = f.price_range?.match(/[\d,]+/g);
  const price = matches ? Number(matches[0].replace(/,/g, "")) : 0;

  return {
    id: f.id,
    slug: f.slug,
    title: f.title,
    designer: f.designer ?? f.brand ?? "Independent Studio",
    price,
    category: f.category?.[0] ?? "Chairs",
    material: f.tags?.[0] ?? "Oak",
    imageUrl: f.featured_image_url ?? "",
  };
}
interface DesignTechPayload extends Partial<DesignTechItem> {
  extra?: DesignTechExtra;
}
const emptyDraft: DesignTechPayload = {
  title: "",
  excerpt: "",
  content: "",
  category: ["design_tech"],
  featured_image_url: "",
  read_time: 5,
  layout_type: "featured",
  status: "draft",
  is_active: true,
  extra: {
    checklistTitle: "Before you specify a smart home",
    checklistDesc:
      "Four questions to ask before adding another connected device:",
    checklistItems: [
      "Does it work offline?",
      "Who owns the data?",
      "Can it be repaired?",
      "Will it age gracefully?",
    ],
    buttonText: "Read the checklist",
    buttonUrl: "/category/design-tech",
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ─── New helpers ──────────────────────────────────────────────────────────
async function fetchCategoryArticles(title: string): Promise<Article[]> {
  try {
    const res = await fetchApiResponse<{ news: NewsArticle[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?category=${encodeURIComponent(
        title,
      )}&status=published&limit=100`,
      { cache: "no-store" },
    );
    if (res.meta?.status === 200 && Array.isArray(res.data?.news)) {
      return res.data.news.map(mapNewsToArticle);
    }
  } catch (err) {
    console.error(`[category] fetch failed for "${title}"`, err);
  }
  return [];
}

async function fetchTrendingArticles(): Promise<Article[]> {
  try {
    const res = await fetchApiResponse<{ news: NewsArticle[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=trending&status=published&limit=4`,
      { cache: "no-store" },
    );
    if (res.meta?.status === 200 && Array.isArray(res.data?.news)) {
      return res.data.news.map(mapNewsToArticle);
    }
  } catch (err) {
    console.error("[trending] fetch failed", err);
  }
  return [];
}

// ─── Static / metadata (unchanged) ────────────────────────────────────────
export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "events") {
    return {
      title: "Events & Biennials · Form & Field | Lumen Journal",
      description: "Key gatherings across design capitals.",
    };
  }
  if (slug === "designers") {
    return {
      title: "Designers · Form & Field | Lumen Journal",
      description: "Profiles of leading architects and designers.",
    };
  }
  if (slug === "design-tech") {
    return {
      title: "Design Tech · Form & Field | Lumen Journal",
      description: "Where technology meets spatial intelligence.",
    };
  }

  const category = getCategoryBySlug(slug as CategorySlug);
  if (!category) return { title: "Category Not Found · Form & Field" };
  return {
    title: `${category.title} · Form & Field | Lumen Journal`,
    description: category.description,
  };
}

// ─── Content router ───────────────────────────────────────────────────────
async function CategoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Events
  if (slug === "events") {
    return <EventsPage />;
  }

  // 2. Designers
  if (slug === "designers") {
    let designers: DesignerItem[] = [];

    try {
      const res = await fetchApiResponse<{ designers: DesignerItem[] }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/designers?limit=20`,
        { cache: "no-store" },
      );
      if (res.meta?.status === 200 && res.data?.designers) {
        designers = res.data.designers;
      }
    } catch (error) {
      console.error("Failed to load designers:", error);
    }

    if (designers.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Designers Found
          </h1>
        </div>
      );
    }

    return (
      <div className="bg-white min-h-screen py-12">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
          <div className="mb-12 border-b border-gray-200 pb-6">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B6BB0] block mb-2">
              Directory
            </span>
            <h1 className="font-serif text-4xl text-navy">Designers</h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {designers.map((designer) => {
              const imageUrl =
                designer.featured_image_url || designer.avatar_url || "";

              return (
                <Link
                  key={designer.id}
                  href={`/designers/${designer.slug}`}
                  className="group flex flex-col"
                >
                  <div className="aspect-3/5 w-full overflow-hidden bg-slate-100 mb-4 relative">
                    {imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imageUrl}
                        alt={designer.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#3B6BB0] mb-1.5">
                    {designer.specialization || "Designer"} • {designer.city}
                  </div>

                  <h3 className="text-[20px] font-serif text-navy leading-snug mb-2 transition-colors">
                    {designer.name}
                  </h3>

                  <p className="text-[13px] text-gray-500 line-clamp-2">
                    {designer.excerpt}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 3. Design Tech
  if (slug === "design-tech") {
    let articles: DesignTechItem[] = [];

    try {
      const res = await fetchApiResponse<{ design_tech: DesignTechItem[] }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/design-tech`,
        { cache: "no-store" },
      );
      if (res.meta?.status === 200 && Array.isArray(res.data?.design_tech)) {
        articles = res.data.design_tech;
      }
    } catch (error) {
      console.error("Failed to load design tech articles:", error);
    }

    /* ── Empty state ── */
    if (articles.length === 0) {
      return (
        <div className="min-h-screen bg-surface-container-lowest px-gutter py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase font-semibold block">
              Design Tech
            </span>
            <h1 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight leading-tight">
              No Design Tech Dispatches Filed
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
              Check back soon for the latest in spatial technology.
            </p>
            <Link
              href="/"
              className="inline-block bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest px-8 py-3.5 hover:bg-accent-rust transition-colors font-semibold"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      );
    }

   /* ── Header ── */
const headerItem = articles.find((a) => a.layout_type === "header");
const headerExtra = headerItem?.extra ?? {};
const asText = (v: unknown, fallback: string) =>
  typeof v === "string" && v.trim() ? v.trim() : fallback;

const headerData = {
  subtitle: asText(headerExtra.headerSubtitle, "Spatial Intelligence"),
  title: asText(headerExtra.headerTitle, "Design Tech"),
  description: asText(
    headerExtra.headerDescription,
    "Where technology meets spatial intelligence — from smart-home systems to the tools quietly reshaping how we design."
  ),
  edition: asText(headerExtra.headerEdition, "Spatial Intelligence Edition"),
  updateText: asText(headerExtra.headerUpdateText, "Updated Weekly"),
};

/* ── Everything except the header ── */
const contentArticles = articles.filter((a) => a.layout_type !== "header");

const byNewest = (a: DesignTechItem, b: DesignTechItem) =>
  new Date(b.published_at ?? 0).getTime() -
  new Date(a.published_at ?? 0).getTime();

/* ── Hero: latest featured (fallback: latest card, then first content item) ── */
const featuredPool = contentArticles.filter(
  (a) => a.layout_type === "featured"
);

const featured =
  featuredPool.sort(byNewest)[0] ||
  contentArticles
    .filter((a) => a.layout_type === "card")
    .sort(byNewest)[0] ||
  contentArticles[0];

/* ── Remaining featured → demote into the card pool ── */
const extraFeatured = contentArticles.filter(
  (a) => a.layout_type === "featured" && a.id !== featured.id
);

const cardPool = contentArticles.filter(
  (a) => a.layout_type === "card" && a.id !== featured.id
);

/* Sort the merged pool newest-first so older featured blend in naturally */
const cards = contentArticles
  .filter((a) => a.id !== featured.id && a.layout_type !== "compact")
  .sort(byNewest);

const compactBoxes = contentArticles.filter(
  (a) => a.layout_type === "compact"
);

/* Split cards by image presence */
const cardsWithImage = cards.filter((a) => !!a.featured_image_url);
const cardsWithoutImage = cards.filter((a) => !a.featured_image_url);
const compactItemsForGrid = compactBoxes.filter(
  (box) =>
    !!box.title?.trim() &&
    !!box.slug?.trim() &&
    !!box.featured_image_url?.trim()
);

/* Sidebar: no-image cards + compact briefs */
const sideCards = cardsWithoutImage;
const gridArticles = [...cardsWithImage, ...compactItemsForGrid].sort(byNewest);


    if (contentArticles.length === 0) {
      return (
        <div className="min-h-screen bg-surface-container-lowest px-gutter py-20">
          {/* render the header section first (optional) */}
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase font-semibold block">
              {headerData.title}
            </span>
            <h1 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight leading-tight">
              No Design Tech Dispatches Filed
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
              {headerData.description}
            </p>
            <Link
              href="/"
              className="inline-block bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest px-8 py-3.5 hover:bg-accent-rust transition-colors font-semibold"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-surface-container-lowest min-h-screen">
        {/* ───── Section 1: Category header ───── */}
        <section className="w-full px-gutter pt-8 pb-10 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto flex flex-col">
            <div className="flex items-center gap-3 font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase mb-4">
              <span>Category</span>
              <span className="text-outline-variant">/</span>
              <span className="text-on-surface-variant font-medium">
                {headerData.subtitle}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8">
              <div className="lg:col-span-8 space-y-4">
                <h1 className="font-headline-xl text-headline-xl tracking-tight text-primary max-sm:text-4xl uppercase leading-none">
                  {headerData.title}
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl font-light leading-relaxed">
                  {headerData.description}
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <div className="bg-surface-offwhite px-5 py-4 w-full lg:w-auto flex flex-col gap-1.5">
                  <span className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold">
                    Editorial Registry
                  </span>
                  <div className="font-label-md text-label-md text-secondary tracking-wider uppercase flex items-center gap-2">
                    <span>{contentArticles.length} Dispatches</span>
                    <span className="text-outline-variant">•</span>
                    <span>{headerData.updateText}</span>
                  </div>
                  <span className="font-label-md text-label-md text-accent-rust tracking-widest uppercase font-semibold">
                    {headerData.edition}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───── Section 2: Featured story (7/5 triptych) ───── */}
        <section className="w-full px-gutter py-8 bg-surface-offwhite">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/* Lead article — col 7 */}
              <article className="lg:col-span-7 bg-surface-container-lowest flex flex-col group cursor-pointer transition-colors">
                <Link
                  href={`/article/${featured.slug}?type=design_tech`}
                  className="relative overflow-hidden w-full aspect-[16/10] block"
                >
                  {featured.featured_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.featured_image_url}
                      alt={featured.title || ""}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary flex items-center justify-center">
                      <span className="font-headline-md text-headline-md font-serif text-primary-fixed-dim uppercase tracking-wider">
                        {featured.category?.[0] || "Design Tech"}
                      </span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-primary text-on-primary font-label-md text-label-md uppercase px-3 py-1.5 tracking-widest font-medium">
                    Featured Dossier
                  </div>
                </Link>

                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-3">
                    <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-accent-rust font-semibold block">
                      {featured.category?.[0] || "Design Tech"} • Spatial
                      Intelligence
                    </span>
                    <h2 className="font-headline-lg text-headline-lg font-serif text-primary tracking-tight leading-tight group-hover:text-accent-rust transition-colors">
                      <Link href={`/article/${featured.slug}?type=design_tech`}>
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 font-body-sm text-body-sm text-secondary">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-on-surface">
                        Editorial Desk
                      </span>
                      <span className="text-outline-variant">•</span>
                      <span>{featured.read_time || 5} min read</span>
                    </div>
                    <Link
                      href={`/article/${featured.slug}?type=design_tech`}
                      className="font-label-md text-label-md uppercase tracking-widest text-primary font-semibold group-hover:translate-x-1 transition-transform"
                    >
                      Read Report →
                    </Link>
                  </div>
                </div>
              </article>

              {/* Side column — col 5 (cards + compact briefs) */}
              <div className="lg:col-span-5 flex flex-col gap-gutter">
                {sideCards.map((article) => {
                  const hasImage = !!article.featured_image_url;
                  return (
                    <article
                      key={article.id}
                      className="bg-surface-container-lowest p-6 flex flex-col gap-4 group cursor-pointer"
                    >
                      {hasImage && (
                        <Link
                          href={`/article/${article.slug}?type=design_tech`}
                          className="aspect-[16/10] overflow-hidden block"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={article.featured_image_url!}
                            alt={article.title || ""}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </Link>
                      )}

                      <div className="flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-accent-rust font-semibold">
                            {article.category?.[0] || "Design Tech"} • Dispatch
                          </span>
                          <h3 className="font-headline-md text-headline-md font-serif text-primary tracking-tight leading-snug group-hover:text-accent-rust transition-colors">
                            <Link
                              href={`/article/${article.slug}?type=design_tech`}
                            >
                              {article.title}
                            </Link>
                          </h3>
                          <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2 font-body-sm text-body-sm text-secondary">
                          <span>{article.read_time || 5} min read</span>
                          <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">
                            →
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {/* Compact "Practical Brief" boxes */}
                {compactBoxes.map((box) =>  {
                 const checklistItems = box.extra?.checklistItems ?? [];

  return (
                  <article
                    key={box.id}
                    className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col"
                  >
                    <span className="font-label-md text-label-md uppercase tracking-[0.1em] text-accent-rust font-bold mb-3">
                      The Practical Brief
                    </span>

                    <h3 className="font-headline-md text-headline-md font-serif text-primary mb-3 leading-snug">
                      {box.extra?.checklistTitle ||
                        "Before you specify a smart home"}
                    </h3>

                    <p className="font-body-md text-body-md text-on-surface-variant mb-5 leading-relaxed">
                      {box.extra?.checklistDesc ||
                        "Four questions to ask before adding another connected device:"}
                    </p>

                    {checklistItems.length > 0 && (
                      <ol className="space-y-3 font-body-md text-body-md text-on-surface">
                        {checklistItems.map(
                          (item: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="font-mono text-[11px] font-bold text-accent-rust mt-0.5 shrink-0">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="leading-tight">{item}</span>
                            </li>
                          ),
                        )}
                      </ol>
                    )}

                    <div className="pt-5 border-t border-outline-variant mt-6">
                      <Link
                        href={box.extra?.buttonUrl || "/category/design-tech"}
                        className="inline-flex items-center gap-1.5 font-label-md text-label-md uppercase tracking-wider font-bold text-accent-rust hover:text-primary transition-colors"
                      >
                        <span>
                          {box.extra?.buttonText || "Read the checklist"}
                        </span>
                        <span>→</span>
                      </Link>
                    </div>
                  </article>
  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ───── Section 3: Filter bar (static) ───── */}
        <section className="w-full px-gutter py-6 bg-surface-container-lowest z-30 shadow-sm backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {[
                { label: `All Dispatches (${articles.length})`, active: true },
                { label: "Smart Systems", active: false },
                { label: "Materials & Tools", active: false },
                { label: "Spatial Interfaces", active: false },
                { label: "Ambient Tech", active: false },
              ].map((f) => (
                <button
                  key={f.label}
                  type="button"
                  className={`font-label-md text-label-md uppercase tracking-wider px-4 py-2 font-semibold whitespace-nowrap transition-colors ${
                    f.active
                      ? "bg-primary text-on-primary"
                      : "bg-surface-offwhite text-on-surface hover:bg-surface-variant hover:text-primary"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search design tech archives..."
                  className="w-full bg-surface-offwhite font-body-sm text-body-sm px-3 py-2 pl-9 text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
                />
                <span className="material-symbols-outlined text-outline absolute left-2.5 top-2.5 text-[18px]">
                  search
                </span>
              </div>
              <div className="relative">
                <select className="appearance-none bg-surface-offwhite font-label-md text-label-md uppercase tracking-wider px-4 py-2 pr-8 text-primary font-semibold focus:outline-none cursor-pointer">
                  <option>Latest Dispatches</option>
                  <option>Most Read</option>
                  <option>Editorial Choice</option>
                </select>
                <span className="material-symbols-outlined text-primary absolute right-2 top-2.5 text-[16px] pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ───── Section 4: Grid of remaining CARD dispatches ───── */}
        {gridArticles.length > 0 && (
          <section className="w-full px-gutter py-16 bg-surface-container-lowest">
            <div className="max-w-7xl mx-auto space-y-12">
              <div className="flex flex-col md:flex-row items-baseline justify-between pb-6">
                <div>
                  <span className="font-label-md text-label-md tracking-[0.2em] text-accent-rust uppercase font-semibold">
                    Field Investigations
                  </span>
                  <h2 className="font-headline-lg text-headline-lg font-serif text-primary uppercase tracking-tight mt-1">
                    Design Tech Dispatches
                  </h2>
                </div>
                <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
                  Showing {gridArticles.length} of {cards.length} Card
                  Dispatches
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {gridArticles.map((article) => {
                  const hasImage = !!article.featured_image_url;
                  return (
                    <article
                      key={article.id}
                      className={`flex flex-col group cursor-pointer ${
                        hasImage
                          ? ""
                          : "bg-surface-container-lowest border border-outline-variant p-6"
                      }`}
                    >
                      {hasImage && (
                        <Link
                          href={`/article/${article.slug}?type=design_tech`}
                          className="aspect-[4/3] w-full overflow-hidden bg-surface-offwhite mb-4 block"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={article.featured_image_url!}
                            alt={article.title || ""}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </Link>
                      )}

                      <div className="space-y-2.5 flex flex-col flex-grow">
                        <div className="flex items-center gap-2 font-label-md text-label-md text-accent-rust uppercase tracking-wider font-semibold">
                          <span>{article.category?.[0] || "Design Tech"}</span>
                          <span className="text-outline-variant">•</span>
                          <span className="text-secondary font-normal">
                            Spatial Intelligence
                          </span>
                        </div>
                        <h3 className="font-headline-md text-headline-md font-serif text-primary leading-snug group-hover:text-accent-rust transition-colors">
                          <Link
                            href={`/article/${article.slug}?type=design_tech`}
                          >
                            {article.title}
                          </Link>
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant font-light line-clamp-3 flex-grow">
                          {article.excerpt}
                        </p>
                        <div className="pt-3 border-t border-outline-variant flex items-center justify-between font-body-sm text-body-sm text-secondary">
                          <span>Editorial Desk</span>
                          <span className="font-label-md text-label-md tracking-wider uppercase text-primary font-semibold">
                            {article.read_time || 5} min read
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              {/* Pagination */}
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
                  Page 01 of 01 • {articles.length} Total Analyses
                </span>
                <div className="flex items-center gap-1 font-label-md text-label-md font-semibold">
                  <span className="w-10 h-10 flex items-center justify-center bg-primary text-on-primary">
                    1
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (slug === "products") {
    let products: ProductItem[] = [];

    try {
      const res = await fetchApiResponse<{
        products: ProductItem[];
      }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/products?status=published&limit=100`,
        {
          cache: "no-store",
        },
      );

      if (res.meta?.status === 200 && Array.isArray(res.data?.products)) {
        products = res.data.products;
      }
    } catch (err) {
      console.error("[products] fetch failed", err);
    }

    if (products.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Products Yet
          </h1>

          <p className="text-sm text-slate-500 mb-6">
            Products will appear here once they are published.
          </p>

          <Link
            href="/"
            className="inline-block px-4 py-2 bg-navy text-white text-xs uppercase tracking-wider"
          >
            Back to Homepage
          </Link>
        </div>
      );
    }

    return <ProductsPage products={products} />;
  }

  if (slug === "showroom-showcase") {
    return <ShowroomsPage />;
  }
  if (slug === "trends") {
    return <TrendsCategoryPage />;
  }
  if (slug === "projects") {
    let projects: ProjectItem[] = [];

    try {
      const res = await fetchApiResponse<{
        projects: ProjectItem[];
      }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/projects?status=published&limit=100`,
        {
          cache: "no-store",
        },
      );

      if (res.meta?.status === 200 && Array.isArray(res.data?.projects)) {
        projects = res.data.projects;
      }
    } catch (err) {
      console.error("[projects] fetch failed", err);
    }

    if (projects.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Projects Yet
          </h1>

          <p className="text-sm text-slate-500">
            Published projects will appear here soon.
          </p>
        </div>
      );
    }

    return <ProjectsPage projects={projects} />;
  }
  if (slug === "special-reports") {
    let reports: NewsItem[] = [];

    try {
      const res = await fetchApiResponse<{
        news: NewsItem[];
      }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=special&status=published&limit=100`,
        {
          cache: "no-store",
        },
      );

      if (res.meta?.status === 200 && Array.isArray(res.data?.news)) {
        reports = res.data.news;
      }
    } catch (err) {
      console.error("[special-reports] fetch failed", err);
    }

    if (reports.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Special Reports Yet
          </h1>

          <p className="text-sm text-slate-500 mb-6">
            Special reports will appear here once published.
          </p>

          <Link
            href="/"
            className="inline-block px-4 py-2 bg-navy text-white text-xs uppercase tracking-wider"
          >
            Back to Homepage
          </Link>
        </div>
      );
    }

    return <SpecialReportsPage reports={reports} />;
  }
  if (slug === "furniture") {
    let furnitureItems: FurnitureItem[] = [];

    try {
      const res = await fetchApiResponse<{ furniture: FurnitureItem[] }>(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/furniture?status=published&limit=48`,
        {
          cache: "no-store",
        },
      );

      if (res.meta?.status === 200 && Array.isArray(res.data?.furniture)) {
        furnitureItems = res.data.furniture;
      }
    } catch (err) {
      console.error("[furniture] fetch failed", err);
    }

    if (furnitureItems.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Furniture Pieces Yet
          </h1>

          <p className="text-sm text-slate-500 mb-6">
            New pieces from the furniture desk will appear here as soon as they
            are published.
          </p>

          <Link
            href="/"
            className="inline-block px-4 py-2 bg-navy text-white text-xs uppercase tracking-wider"
          >
            Back to Homepage
          </Link>
        </div>
      );
    }

    return <FurniturePage items={furnitureItems} />;
  }

  // 5. Default category — FETCH real data
  const category = getCategoryBySlug(slug as CategorySlug);
  if (!category) notFound();

  const [articles, trendingArticles] = await Promise.all([
    fetchCategoryArticles(category.title),
    fetchTrendingArticles(),
  ]);

  if (articles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-serif text-navy mb-4">
          No {category.title} stories yet
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          New stories from this desk will appear here as soon as they are
          published.
        </p>
        <Link
          href="/"
          className="inline-block px-4 py-2 bg-navy text-white text-xs uppercase tracking-wider"
        >
          Back to Homepage
        </Link>
      </div>
    );
  }

  return (
    <CategoryPage
      key={category.slug}
      slug={category.slug as CategorySlug}
      categoryInfo={category}
      articles={articles}
      trendingArticles={trendingArticles}
    />
  );
}

export default function CategoryRoute({ params }: PageProps) {
  return (
    <Suspense fallback={<CategoryShell />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

function CategoryShell() {
  return (
    <div className="bg-white">
      <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="h-3 w-32 bg-slate-200 mb-3" />
            <div className="h-10 w-64 bg-slate-200 mb-4" />
            <div className="h-4 w-80 bg-slate-200" />
          </div>
        </div>
      </section>
    </div>
  );
}
