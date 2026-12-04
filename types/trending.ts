export interface TrendingNewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  read_time: number;
  category: string[];
  news_type: string;
  featured_image_url: string;
  published_at: string | null;
  views: number;
}

export interface TrendingNewsResponse {
  news: TrendingNewsItem[];
}