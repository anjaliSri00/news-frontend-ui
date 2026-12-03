export interface FurnitureProduct {
  id: string;
  slug: string;
  title: string;
  designer: string;
  price: number;                // parsed from price_range
  category: string;             // Chairs | Sofas | Tables | Storage | Beds | Lighting
  material: string;             // Oak | Walnut | Travertine | Brass | Leather | Linen
  badge?: string;               // "New" | "Best Seller"
  imageUrl: string;
}