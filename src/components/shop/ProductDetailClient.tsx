"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronRight,
  Clock,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { StarRating } from "@/components/ui/StarRating";
import { ProductCard } from "@/components/shop/ProductCard";
import { CATEGORY_LABELS, getProductColorPrice } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "Cream");
  const [quantity, setQuantity] = useState(1);

  const saved = isWishlisted(product.slug);
  const activePrice = getProductColorPrice(product, selectedColor);
  const hasVariantPrices = product.colors.some(
    (c) => typeof c.price === "number" && c.price !== product.price
  );

  function handleBuyNow() {
    addToCart(product.slug, selectedColor, quantity);
    router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-cocoa-muted mb-8">
        <Link href="/" className="hover:text-cocoa transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-cocoa transition-colors">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-cocoa transition-colors"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-cocoa truncate">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-beige/50 border border-border-warm shadow-[var(--shadow-soft)]">
            <Image
              src={product.images[selectedImage] ?? product.images[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex flex-wrap items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSelectedImage(idx);
                    const matchedColor = product.colors.find((c) => c.imageIndex === idx);
                    if (matchedColor) setSelectedColor(matchedColor.name);
                  }}
                  className={`relative h-18 w-18 sm:h-20 sm:w-20 overflow-hidden rounded-2xl border-2 transition-colors cursor-pointer ${
                    selectedImage === idx ? "border-sage-deep" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <span className="rounded-full bg-sage-soft px-3.5 py-1 text-[11px] font-medium text-sage-deep">
              {CATEGORY_LABELS[product.category]}
            </span>
            {product.isNew && (
              <span className="rounded-full bg-blush-soft px-3.5 py-1 text-[11px] font-medium text-cocoa-soft">
                New Arrival
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-cocoa leading-tight">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <StarRating rating={product.rating} count={product.reviewCount} size="md" showValue />
            <span className="text-xs text-cocoa-muted">· {product.reviewCount} reviews</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-semibold text-cocoa">
              {formatINR(activePrice)}
            </span>
            {!hasVariantPrices && product.originalPrice && (
              <span className="text-base text-cocoa-muted line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
            <span className="text-xs text-cocoa-muted">Incl. of all taxes</span>
          </div>

          <p className="mt-5 text-sm sm:text-base text-cocoa-soft leading-relaxed">
            {product.description}
          </p>

          {/* Yarn Color Picker */}
          {product.colors.length > 0 && (
            <div className="mt-7">
              <p className="text-xs uppercase tracking-wider text-cocoa-muted mb-2.5">
                Yarn Shade: <span className="text-cocoa font-medium normal-case">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color.name);
                        if (
                          typeof color.imageIndex === "number" &&
                          color.imageIndex >= 0 &&
                          color.imageIndex < product.images.length
                        ) {
                          setSelectedImage(color.imageIndex);
                        }
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? "border-cocoa bg-cream-soft text-cocoa shadow-sm"
                          : "border-border-warm bg-cream text-cocoa-soft hover:border-sage-deep"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-cocoa/15 flex items-center justify-center"
                        style={{ backgroundColor: color.hex }}
                      >
                        {active && (
                          <Check
                            className={`h-2.5 w-2.5 ${
                              ["#5b1822", "#1e1c21"].includes(color.hex.toLowerCase())
                                ? "text-white"
                                : "text-cocoa"
                            }`}
                          />
                        )}
                      </span>
                      {color.name}
                      {typeof color.price === "number" && (
                        <span className="text-[11px] text-cocoa-muted font-normal">
                          · {formatINR(color.price)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <div className="inline-flex items-center rounded-full border border-border-warm bg-cream-soft px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-8 w-8 inline-flex items-center justify-center rounded-full text-cocoa-soft hover:bg-beige transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-medium text-cocoa">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="h-8 w-8 inline-flex items-center justify-center rounded-full text-cocoa-soft hover:bg-beige transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.slug, selectedColor, quantity)}
              className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-2 rounded-full bg-cocoa text-cream px-7 py-3.5 text-sm font-medium hover:bg-cocoa-soft transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              className={`h-12 w-12 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
                saved
                  ? "border-blush-deep bg-blush-soft text-blush-deep"
                  : "border-border-warm bg-cream-soft text-cocoa-soft hover:text-blush-deep hover:border-blush-deep"
              }`}
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleBuyNow}
            className="mt-3 w-full rounded-full bg-sage-soft border border-sage/70 text-cocoa px-7 py-3 text-sm font-medium hover:bg-sage/60 transition-colors cursor-pointer"
          >
            Buy Now — Quick Checkout
          </button>

          {/* Craft Details */}
          <div className="mt-9 rounded-3xl bg-cream-soft border border-border-warm p-5 sm:p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Ruler className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-cocoa">Size &amp; Dimensions</p>
                <p className="text-cocoa-soft text-xs mt-0.5">{product.dimensions}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-cocoa">Yarn &amp; Care</p>
                <p className="text-cocoa-soft text-xs mt-0.5">
                  {product.material} — {product.careInstructions}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-cocoa">Handmade Dispatch Time</p>
                <p className="text-cocoa-soft text-xs mt-0.5">
                  Dispatched within {product.makingTime}. Free shipping above ₹1,499.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 pt-14 border-t border-border-warm">
        <h2 className="font-serif text-3xl font-medium text-cocoa mb-8">You May Also Love</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
