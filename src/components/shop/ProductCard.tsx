"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { StarRating } from "@/components/ui/StarRating";
import { getProductPriceRange } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.slug);
  const defaultColor = product.colors[0]?.name ?? "Cream";
  const priceRange = getProductPriceRange(product);
  const hasPriceRange = priceRange.min !== priceRange.max;

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <article className="group flex flex-col rounded-3xl bg-cream-soft border border-border-warm/80 overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-beige/40">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle Badge */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium text-cocoa tracking-wide shadow-sm">
              New
            </span>
          )}
          {discountPercent && (
            <span className="rounded-full bg-sage-soft/95 px-3 py-1 text-[11px] font-medium text-sage-deep tracking-wide">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/95 backdrop-blur-sm shadow-sm transition-colors ${
            saved ? "text-blush-deep" : "text-cocoa-soft hover:text-blush-deep"
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} strokeWidth={1.75} />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <StarRating rating={product.rating} count={product.reviewCount} />
        </div>

        <Link href={`/products/${product.slug}`} className="group/title">
          <h3 className="font-serif text-xl font-medium text-cocoa leading-snug group-hover/title:text-sage-deep transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-cocoa-muted mt-1 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {product.colors.length > 1 && (
          <div className="mt-2.5 flex items-center gap-1.5" aria-label={`${product.colors.length} colors available`}>
            {product.colors.slice(0, 6).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3.5 w-3.5 rounded-full border border-cocoa/15 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.4)]"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[11px] text-cocoa-muted ml-0.5">
              {product.colors.length} colors
            </span>
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-cocoa">
              {hasPriceRange
                ? `${formatINR(priceRange.min)}–${formatINR(priceRange.max)}`
                : formatINR(product.price)}
            </span>
            {!hasPriceRange && product.originalPrice && (
              <span className="text-xs text-cocoa-muted line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.slug, defaultColor, 1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-beige px-4 py-2 text-xs font-medium text-cocoa hover:bg-cocoa hover:text-cream transition-colors duration-200 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
