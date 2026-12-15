// // Types for Website Event API : editorial.ts


export type EventLayoutType = 'banner' | 'list' | 'grid';
export type EventCategory = 'Symposium' | 'Fair' | 'Exhibition' | 'Lecture';

// types/editorial.ts
export interface EventItem {
  id: string;
  code: string;
  title: string;
  slug: string;
  excerpt: string;
  article_url: string | null;
  featured_image: string | null;
  category: string;
  tags: string[];
  published_at: string;   // ISO
  event_type: string;     // 'exhibition' | 'conference' | …
  start_date: string;     // ISO
  end_date: string;       // ISO
  venue: string;
  city: string;
  country: string;
  views: number;
  likes: number;
}

export interface EventsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface EventWebsitePayload {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  start_date: string;
  end_date: string;
  venue: string;
  city: string;
  country: string;
  registration_url: string;
  article_url: string;
  status: string;
  // Extra fields agar chahiye ho
  featured_image?: string;
}

export interface EventsListResponse {
  events: EventWebsitePayload[];
   pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// types/editorial.ts
export interface NewsArticle {
  id: string;
  code: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; 
  read_time: number;
  category: string[];
  news_type: string;
  featured_image_url: string;
  source: string | null;
  source_url: string | null;
  published_at: string | null;
  created_at: string;
  views: number;
  layout_type: 'card' | 'featured' | 'compact'; 
}

export interface DesignerDetail {
  id: string;
  name: string;
  slug: string;
  email: string;
  excerpt: string;
  read_time: number;
  city: string;
  country: string;
  specialization: string;
  portfolio_url: string | null;
  featured_image_url: string | null;
  avatar_url: string | null;
  gallery: string[]; // Array of image URLs
  awards: string[]; // Array of awards
  layout_type: string;
  published_at: string;
}


export interface FurnitureItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  read_time: number;
  category: string[];
  tags?: string[];
  designer?: string;
  brand?: string;
  featured_image_url: string | null;
  layout_type: string;
  published_at: string | null;
  price_range?: string;   // ← add if missing
  // brand?: string;  
}


export interface Designer {
  id: string;
  name: string;
  slug: string;
  email: string;
  excerpt: string;
  specialization: string;
  city: string;
  country: string;
  featured_image_url: string | null;
  avatar_url: string | null;
  portfolio_url: string | null;
  layout_type: string;
  published_at: string | null;
}

export interface ProductItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string[];
  tags?: string[];
  material?: string;       // e.g. "Oak, Brass"
  brand?: string;
  designer?: string;
  price_range?: string;    // e.g. "£150 - £300"
  featured_image_url: string | null;
  published_at: string | null;
  layout_type: string;
}

// types/editorial.ts
export type TrendStatus = 'draft' | 'published' | 'archived';

export interface GalleryImage {
  url: string;
  alt?: string;
  caption?: string;
}

export interface TrendItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  forecast: string | null;
  read_time?: number;
  category: string[];
  tags: string[];
  trend_category: string;
  season: string;
  year: number;
  confidence_level: string;
  region: string;
  colors: string[];
  materials: string[];
  styles: string[];
  sources: string[];
  related_trend_ids: string[];
  featured_image_url: string | null;
  gallery: (GalleryImage | string)[];
  layout_type: string;
  published_at: string | null;
  views: number;
  likes?: number;
  extra: Record<string, unknown>;
  // Admin-visible:
  is_active?: boolean;
  status?: TrendStatus;
}

export interface TrendPayload {
  id?: string;
  slug?: string;
  title: string;
  excerpt: string;
  content: string;
  forecast?: string | null;
  read_time?: number;
  category: string[];
  tags: string[];
  trend_category: string;
  season: string;
  year: number;
  confidence_level: string;
  region: string;
  colors: string[];
  materials: string[];
  styles: string[];
  sources: string[];
  related_trend_ids: string[];
  featured_image_url: string;
  gallery: (GalleryImage | string)[];
  layout_type: string;
  status: TrendStatus;
  is_active: boolean;
  extra: Record<string, unknown>;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string[];
  city?: string;
  country?: string;
  architect?: string;
  year?: number;
  featured_image_url: string | null;
  layout_type: string; // 'featured' | 'card'
  published_at?: string | null;
}


// types/editorial.ts
export interface ShowroomItem {
  id: string;
  code?: string | null;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  read_time?: number | null;

  category?: string[];
  tags?: string[];

  brand?: string | null;
  address?: string | null;          // ← add this
  city?: string | null;
  country?: string | null;

  contact_phone?: string | null;
  contact_email?: string | null;
  website_url?: string | null;

  opening_hours?: Record<string, string> | null; 
  coordinates?: Record<string, number> | null;

  featured_image_url?: string | null;
  gallery?: Array<{ url?: string; alt?: string | null; caption?: string | null }>;

  layout_type?: 'featured' | 'card' | string | null;
  is_featured?: boolean;
  is_active?: boolean;
  status?: 'draft' | 'published' | 'archived';

  published_at?: string | null;
  views?: number;
  extra?: Record<string, unknown>;

  created_at?: string;
  updated_at?: string;
}

export interface EditorialItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string[];
  column_name?: string;
  editor?: string;
  featured_image_url: string | null;
  published_at: string | null;
  read_time?: number;
  layout_type: string;
}

export interface InterviewDesigner {
  id: string;
  name: string;
  slug: string;
  specialization: string;
  city: string;
  country: string;
  excerpt: string; // Used as quote here
  avatar_url: string | null;
  featured_image_url: string | null;
  interview_by?: string;
  published_at?: string | null;
}


export interface HomepageLayout {
  badge: string;
  subtitle: string;
  hero_left_type: string;
  hero_left_id: string;
  middle_top_type: string;
  middle_top_id: string;
  middle_bottom_type: string;
  middle_bottom_id: string;
  radar_1_type: string;
  radar_1_id: string;
  radar_2_type: string;
  radar_2_id: string;
  radar_3_type: string;
  radar_3_id: string;
  editor_note_type: string;
  editor_note_id: string;
}

export interface OverviewArticle {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  category: string[];
  featured_image_url: string | null;
  read_time?: number;
  published_at?: string | null;
}
export interface DesignTechExtra {
  checklistTitle?: string;
  checklistDesc?: string;
  checklistItems?: string[];
  buttonText?: string;
  buttonUrl?: string;
  [key: string]: unknown;
}

export interface DesignTechItem {
  id: string;
  code?: string | null;
  title?: string | null;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  read_time?: number | null;

  category?: string[];
  tags?: string[];

  featured_image_url?: string | null;
  gallery?: Array<{
    url?: string;
    alt?: string | null;
    caption?: string | null;
  }>;

  layout_type?: "featured" | "card" | "compact" | string | null;
  is_active?: boolean;
  is_featured?: boolean;
  status?: "draft" | "published" | "archived";

  published_at?: string | null;
  views?: number;

  extra?: DesignTechExtra | null; 

  created_at?: string;
  updated_at?: string;
}