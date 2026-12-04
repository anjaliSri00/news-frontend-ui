export interface HomeDecorArticle {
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

export interface HomeDecorResponse {
  home_decor: HomeDecorArticle[];
}