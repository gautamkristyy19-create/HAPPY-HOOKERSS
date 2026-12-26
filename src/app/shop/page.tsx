import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/shop/ShopClient";
import { fetchAllProducts } from "@/lib/supabase/queries";

export const metadata: Metadata = {
  title: "Shop Handmade Crochet",
  description:
    "Browse handmade crochet bags, daisy tote bags, flower pouches, cute keychains, and custom crochet orders.",
};

export default async function ShopPage() {
  const products = await fetchAllProducts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-cocoa-muted">
          Loading collection...
        </div>
      }
    >
      <ShopClient products={products} />
    </Suspense>
  );
}
