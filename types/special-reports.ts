export interface SpecialReportItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  read_time: number;
  category: string[];
  featured_image_url: string;
  published_at: string | null;
}

export interface SpecialReportsResponse {
  news: SpecialReportItem[];
}
