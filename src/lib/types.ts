export type CategorySlug =
  | "bags"
  | "pouches"
  | "airpods-case"
  | "crochet-bags"
  | "tote-bags"
  | "flower-bags"
  | "keychains"
  | "scrunchies"
  | "crochet-accessories"
  | "custom-orders";

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
  price?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number | null;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  dimensions: string;
  material: string;
  careInstructions: string;
  makingTime: string;
  colors: ProductColor[];
  images: string[];
  isFeatured: boolean;
  isNew: boolean;
  inStock: boolean;
  stockCount: number;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  count: number;
}

export interface CartItem {
  productSlug: string;
  color: string;
  quantity: number;
}

export interface OrderItem {
  productSlug: string;
  name: string;
  image: string;
  color: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: "upi" | "card" | "cod";
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: "confirmed" | "handcrafting" | "shipped" | "delivered";
  notes?: string;
  items: OrderItem[];
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  isSupabaseAuth: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  productName: string;
  quote: string;
  date: string;
}
