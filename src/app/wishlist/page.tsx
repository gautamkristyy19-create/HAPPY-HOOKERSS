"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import { PRODUCTS } from "@/lib/catalog";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2">
          Saved favourites
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">Your Wishlist</h1>
        <p className="mt-3 text-sm text-cocoa-soft">
          Keep your favorite handmade creations in one cozy spot.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="max-w-lg mx-auto rounded-[2rem] bg-cream-soft border border-border-warm py-16 px-8 text-center shadow-[var(--shadow-card)]">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-soft text-blush-deep mb-5">
            <Heart className="h-6 w-6" strokeWidth={1.6} />
          </span>
          <h2 className="font-serif text-2xl font-medium text-cocoa">No saved pieces yet</h2>
          <p className="text-sm text-cocoa-soft mt-2 mb-7">
            Tap the heart icon on any crochet creation to save it for later.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-cocoa text-cream px-7 py-3.5 text-sm font-medium hover:bg-cocoa-soft transition-colors"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {savedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
