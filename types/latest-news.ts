export interface LatestNewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  read_time: number;
  category: string[];
  featured_image_url: string;
  published_at: string | null;
  layout_type: "card" | "featured" | "compact";
}

export interface LatestNewsResponse {
  news: LatestNewsItem[];
}