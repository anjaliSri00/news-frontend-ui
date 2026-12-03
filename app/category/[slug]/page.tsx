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
import { ArrowRight } from "lucide-react";
import type { FurnitureItem, NewsArticle } from "@/types/editorial";
import { mapNewsToArticle } from "@/lib/mappers/news";
import TrendsCategoryPage from "@/app/trends/page";
import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { ProductsPage } from "@/components/pages/ProductsPage";
import { FurniturePage } from "@/components/pages/FurniturePage";
import { FurnitureProduct } from "@/types/furniture";
import { SpecialReportsPage } from "@/components/pages/SpecialReportsPage";

// ─── Local interfaces for existing branches (unchanged) ───────────────────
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
  const matches = (f).price_range?.match(/[\d,]+/g);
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

interface DesignTechItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  read_time: number;
  category: string[];
  featured_image_url: string | null;
  layout_type: "featured" | "card" | "compact";
}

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

    if (articles.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-serif text-navy mb-4">
            No Design Tech Articles Found
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            Check back soon for the latest in spatial technology.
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

    const featured = articles.find((a) => a.layout_type === "featured");
    const rest = articles.filter((a) => a !== featured);

    return (
      <div className="bg-white min-h-screen">
        <section className="bg-slate-50 border-b border-slate-200 py-12 sm:py-16">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3B6BB0] block mb-3">
              Category
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-navy leading-tight mb-4">
              Design Tech
            </h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl leading-relaxed">
              Where technology meets spatial intelligence — from smart-home
              systems to the tools quietly reshaping how we design.
            </p>
          </div>
        </section>

        <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          {featured && (
            <div className="mb-16 sm:mb-20 pb-16 sm:pb-20 border-b border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-navy" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy">
                  Featured Story
                </span>
              </div>

              {featured.featured_image_url ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <div className="lg:col-span-7">
                    <Link
                      href={`/article/${featured.slug}?type=design_tech`}
                      className="block aspect-[16/10] overflow-hidden bg-slate-100 group"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featured.featured_image_url}
                        alt={featured.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                  <div className="lg:col-span-5">
                    <span className="text-[11px] uppercase font-bold tracking-[0.2em] text-[#3B6BB0] block mb-3">
                      {featured.category?.[0] || "Design Tech"}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-navy leading-[1.15] mb-5">
                      <Link
                        href={`/article/${featured.slug}?type=design_tech`}
                        className="hover:text-accent-blue transition-colors"
                      >
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="text-slate-600 leading-relaxed mb-6 text-base">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mb-6">
                      <span>{featured.read_time || 5} min read</span>
                    </div>
                    <Link
                      href={`/article/${featured.slug}?type=design_tech`}
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] font-bold text-navy border-b-2 border-navy pb-1 hover:gap-3 transition-all"
                    >
                      Read the story <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-navy text-white p-8 sm:p-12 lg:p-16">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-[11px] uppercase font-bold tracking-[0.2em] text-amber-300">
                        {featured.category?.[0] || "Design Tech"}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-white/40" />
                      <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                        Featured · Text only
                      </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-[1.15] mb-6">
                      <Link
                        href={`/article/${featured.slug}?type=design_tech`}
                        className="hover:text-amber-300 transition-colors"
                      >
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-8 text-xs text-white/50">
                      <span>{featured.read_time || 5} min read</span>
                      <Link
                        href={`/article/${featured.slug}?type=design_tech`}
                        className="inline-flex items-center gap-2 uppercase tracking-[0.15em] font-bold text-white hover:gap-3 transition-all"
                      >
                        Read the story <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {rest.map((article) =>
                article.featured_image_url ? (
                  <Link
                    key={article.id}
                    href={`/article/${article.slug}?type=design_tech`}
                    className="group flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 mb-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.featured_image_url}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#3B6BB0] mb-2.5">
                      {article.category?.[0] || "Design Tech"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-navy leading-snug mb-3 group-hover:text-accent-blue transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>
                    <div className="mt-auto pt-3 border-t border-slate-100 text-xs text-slate-400">
                      {article.read_time || 5} min read
                    </div>
                  </Link>
                ) : (
                  <Link
                    key={article.id}
                    href={`/article/${article.slug}?type=design_tech`}
                    className="group flex flex-col bg-navy text-white p-7 hover:bg-slate-900 transition-colors h-full min-h-[360px]"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-amber-300">
                        {article.category?.[0] || "Design Tech"}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-white/40" />
                      <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                        Text only
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif leading-snug mb-3 group-hover:text-amber-300 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed line-clamp-4 mb-4 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                      <span>{article.read_time || 5} min read</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if(slug === "products"){
    return <ProductsPage/>
  }
  
  if (slug === "showroom-showcase") {
    return <ShowroomsPage />;
  }
  if(slug=== "trends"){
    return <TrendsCategoryPage/>
  }
  if(slug === "projects"){
    return <ProjectsPage/>
  }
  if(slug==="special-reports"){
    return <SpecialReportsPage/>
  }
  if (slug === "furniture") {
  let products: FurnitureProduct[] = [];

  try {
    const res = await fetchApiResponse<{ furniture: FurnitureItem[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/furniture?status=published&limit=48`,
      { cache: "no-store" },
    );
    if (res.meta?.status === 200 && Array.isArray(res.data?.furniture)) {
      products = res.data.furniture.map(mapFurnitureItem);
    }
  } catch (err) {
    console.error("[furniture] fetch failed", err);
  }

  if (products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-serif text-navy mb-4">
          No Furniture Pieces Yet
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          New pieces from the furniture desk will appear here as soon as they are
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

  return <FurniturePage />;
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