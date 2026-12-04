// types/overview.ts
export interface OverviewArticle {
  type: string;
  category: string;
  title: string;
  date: string | null;
  read_time: string;
  link: string;
  image_url?: string | null;
}

export interface OverviewResponse {
  header: {
    badge: string;
    subtitle: string;
  };
  hero_left: (OverviewArticle & {
    location?: string;
    excerpt: string;
    author: string;
  }) | null;
  middle_grid: (OverviewArticle & { image_url: string | null })[];
  right_radar: OverviewArticle[];
  editor_note: {
    quote: string;
    author_name: string;
  } | null;
}


// lib/overview.ts
export function getArticleUrl(link: string | undefined | null, type: string): string {
  if (!link) return '#';
  if (link.startsWith('/article/')) {
    return `${link}?type=${type}`;
  }
  const segments = link.split('/').filter(Boolean);
  const slug = segments[segments.length - 1];
  return `/article/${slug}?type=${type}`;
}

export function formatType(type: string): string {
  if (!type) return '';
  return type.replace(/_/g, ' ');
}