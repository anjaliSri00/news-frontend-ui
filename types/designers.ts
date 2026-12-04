export interface Designer {
  id: string;
  name: string;
  slug: string;
  excerpt: string;
  read_time: number;
  city: string;
  country: string;
  specialization: string;
  featured_image_url: string | null;
  avatar_url: string | null;
  layout_type: string;
}

export interface DesignersResponse {
  designers: Designer[];
}