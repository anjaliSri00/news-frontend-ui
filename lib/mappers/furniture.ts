import { FurnitureItem } from "@/types/editorial";
import { FurnitureProduct } from "@/types/furniture";

function mapFurnitureItem(f: FurnitureItem): FurnitureProduct {
  // price_range like "£150 - £300" or "$1,250" → first number
  const priceMatch = (f as any).price_range?.match(/[\d,]+/g);
  const price = priceMatch ? Number(priceMatch[0].replace(/,/g, "")) : 0;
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