import { PRODUCTS } from "@/lib/catalog";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { CategorySlug, Product, ProductColor } from "@/lib/types";

interface DbProductRow {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  original_price: number | null;
  rating: number;
  review_count: number;
  short_description: string;
  description: string;
  dimensions: string;
  material: string;
  care_instructions: string;
  making_time: string;
  colors: ProductColor[];
  images: string[];
  is_featured: boolean;
  is_new: boolean;
  in_stock: boolean;
  stock_count: number;
}

function mapRowToProduct(row: DbProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : null,
    rating: Number(row.rating),
    reviewCount: Number(row.review_count),
    shortDescription: row.short_description,
    description: row.description,
    dimensions: row.dimensions,
    material: row.material,
    careInstructions: row.care_instructions,
    makingTime: row.making_time,
    colors: Array.isArray(row.colors) ? row.colors : [],
    images: Array.isArray(row.images) ? row.images : [],
    isFeatured: Boolean(row.is_featured),
    isNew: Boolean(row.is_new),
    inStock: Boolean(row.in_stock),
    stockCount: Number(row.stock_count),
  };
}

export async function fetchAllProducts(): Promise<Product[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return PRODUCTS;

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return PRODUCTS;
    }

    return (data as DbProductRow[]).map(mapRowToProduct);
  } catch {
    return PRODUCTS;
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return PRODUCTS.find((p) => p.slug === slug) ?? null;
    }

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      return PRODUCTS.find((p) => p.slug === slug) ?? null;
    }

    return mapRowToProduct(data as DbProductRow);
  } catch {
    return PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
}
