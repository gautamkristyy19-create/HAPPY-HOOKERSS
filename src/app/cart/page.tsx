"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductColorPrice, PRODUCTS, PROMO_CODES } from "@/lib/catalog";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, showToast } = useStore();
  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const enrichedItems = cart
    .map((ci) => {
      const product = PRODUCTS.find((p) => p.slug === ci.productSlug);
      if (!product) return null;
      const colorMatch = product.colors.find((c) => c.name === ci.color);
      const image =
        typeof colorMatch?.imageIndex === "number" && product.images[colorMatch.imageIndex]
          ? product.images[colorMatch.imageIndex]
          : product.images[0];
      return { ...ci, product, unitPrice: getProductColorPrice(product, ci.color), image };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const discount = appliedCode
    ? Math.round((cartSubtotal * PROMO_CODES[appliedCode].percent) / 100)
    : 0;
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 1499 ? 0 : 99;
  const total = Math.max(0, cartSubtotal - discount + shippingFee);

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedCode(code);
      showToast(`Applied ${code}: ${PROMO_CODES[code].label} ♡`, "info");
    } else {
      showToast("Try code LOVE10 or HAPPY15", "info");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2">
          Your bag
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">Shopping Cart</h1>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="max-w-lg mx-auto rounded-[2rem] bg-cream-soft border border-border-warm py-16 px-8 text-center shadow-[var(--shadow-card)]">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush-soft text-cocoa-soft mb-5">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
          </span>
          <h2 className="font-serif text-2xl font-medium text-cocoa">Your cart is feeling light</h2>
          <p className="text-sm text-cocoa-soft mt-2 mb-7">
            Explore our handmade crochet bags, floral totes, and sweet charms to fill it with joy.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-cocoa text-cream px-7 py-3.5 text-sm font-medium hover:bg-cocoa-soft transition-colors"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {enrichedItems.map(({ product, color, quantity, unitPrice, image }) => (
              <div
                key={`${product.slug}-${color}`}
                className="flex flex-col sm:flex-row gap-5 rounded-3xl bg-cream-soft border border-border-warm p-4 sm:p-5 shadow-[var(--shadow-card)]"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-beige/50"
                >
                  <Image
                    src={image}
                    alt={product.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-serif text-xl font-medium text-cocoa hover:text-sage-deep transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-cocoa-muted mt-0.5">Shade: {color}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.slug, color)}
                      className="text-cocoa-muted hover:text-blush-deep transition-colors p-1 cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center rounded-full border border-border-warm bg-cream px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.slug, color, quantity - 1)}
                        className="h-7 w-7 inline-flex items-center justify-center rounded-full text-cocoa-soft hover:bg-beige transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium text-cocoa">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(product.slug, color, quantity + 1)}
                        className="h-7 w-7 inline-flex items-center justify-center rounded-full text-cocoa-soft hover:bg-beige transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <p className="text-base font-semibold text-cocoa">
                      {formatINR(unitPrice * quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 rounded-3xl bg-cream-soft border border-border-warm p-6 sm:p-7 shadow-[var(--shadow-card)] lg:sticky lg:top-28">
            <h2 className="font-serif text-2xl font-medium text-cocoa mb-5">Order Summary</h2>

            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Tag className="h-3.5 w-3.5 text-cocoa-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="LOVE10 or HAPPY15"
                  className="w-full rounded-full bg-cream border border-border-warm pl-9 pr-3 py-2 text-xs text-cocoa uppercase placeholder:normal-case focus:outline-none focus:border-sage-deep"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-beige px-4 py-2 text-xs font-medium text-cocoa hover:bg-cocoa hover:text-cream transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>

            <div className="space-y-3 text-sm text-cocoa-soft border-b border-border-warm pb-5">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-cocoa font-medium">{formatINR(cartSubtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sage-deep">
                  <span>Discount ({appliedCode})</span>
                  <span>− {formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-cocoa font-medium">
                  {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="text-[11px] text-cocoa-muted">
                  Add {formatINR(1499 - cartSubtotal)} more for free shipping across India.
                </p>
              )}
            </div>

            <div className="flex justify-between items-baseline py-5">
              <span className="font-serif text-xl font-medium text-cocoa">Total</span>
              <span className="text-xl font-semibold text-cocoa">{formatINR(total)}</span>
            </div>

            <Link
              href={appliedCode ? `/checkout?promo=${appliedCode}` : "/checkout"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-cocoa text-cream px-6 py-3.5 text-sm font-medium hover:bg-cocoa-soft transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="text-[11px] text-center text-cocoa-muted mt-4">
              Every order ships gift-wrapped in cream tissue ♡
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
