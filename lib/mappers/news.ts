import type { Article, Author, CategorySlug } from "@/lib/models";
import type { NewsArticle } from "@/types/editorial";

const KNOWN_SLUGS: CategorySlug[] = [
  "home-decor",
  "events",
  "trends",
  "designers",
  "design-tech",
  "furniture",
  "special-reports",
  "showroom-showcase",
  "projects",
  "products",
];

const DEFAULT_AUTHOR: Author = {
  id: "editorial-desk",
  name: "Editorial Desk",
  role: "Staff Writer",
};

function toContentParagraphs(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function toCategorySlug(raw: string[] | null | undefined): CategorySlug {
  const first = raw?.[0]?.toLowerCase().replace(/\s+/g, "-") ?? "";
  return (KNOWN_SLUGS as string[]).includes(first)
    ? (first as CategorySlug)
    : "home-decor";
}

function toReadTimeString(minutes: number | undefined): string {
  return `${minutes ?? 5} min read`;
}

function toReadCount(views: number): string | undefined {
  if (!views) return undefined;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}k`;
  return String(views);
}

export function mapNewsToArticle(n: NewsArticle): Article {
  return {
    id: n.id,
    title: n.title,
    deck: n.excerpt,
    category: toCategorySlug(n.category),
    categoryName: n.category?.[0] ?? "Uncategorized",
    author: DEFAULT_AUTHOR,
    date: n.published_at ?? n.created_at,
    readTime: toReadTimeString(n.read_time),
    imageUrl: n.featured_image_url ?? "",
    imageAlt: n.title,
    content: toContentParagraphs(n.content),
    tags: [],
    featured: n.layout_type === "featured",
    readCount: toReadCount(n.views),
    slug: n.slug,        // requires slug?: string on Article — see note below
  };
}