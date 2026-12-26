"use client";

import React, { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, CreditCard, Lock, Smartphone, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { getProductColorPrice, PRODUCTS, PROMO_CODES } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import type { OrderRecord } from "@/lib/types";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const promoParam = (searchParams.get("promo") || "").toUpperCase();
  const appliedPromo = PROMO_CODES[promoParam] ? promoParam : null;

  const { cart, cartSubtotal, user, placeOrder } = useStore();

  const [customerName, setCustomerName] = useState(user?.fullName || "");
  const [customerEmail, setCustomerEmail] = useState(user?.email || "");
  const [customerPhone, setCustomerPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const enrichedItems = useMemo(
    () =>
      cart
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
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
    [cart]
  );

  const discount = appliedPromo
    ? Math.round((cartSubtotal * PROMO_CODES[appliedPromo].percent) / 100)
    : 0;
  const shippingFee = cartSubtotal === 0 || cartSubtotal >= 1499 ? 0 : 99;
  const total = Math.max(0, cartSubtotal - discount + shippingFee);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      !customerName.trim() ||
      !customerEmail.trim() ||
      !customerPhone.trim() ||
      !shippingAddress.trim() ||
      !city.trim() ||
      !stateName.trim() ||
      !pincode.trim()
    ) {
      setError("Please fill in all required shipping details.");
      return;
    }

    setSubmitting(true);
    const result = await placeOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: shippingAddress.trim(),
      city: city.trim(),
      state: stateName.trim(),
      pincode: pincode.trim(),
      paymentMethod,
      discount,
      notes: notes.trim() || undefined,
    });
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.order) {
      setConfirmedOrder(result.order);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:py-22 text-center">
        <div className="rounded-[2rem] bg-cream-soft border border-border-warm p-8 sm:p-12 shadow-[var(--shadow-soft)]">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage-soft text-sage-deep mb-5">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium">
            Order confirmed
          </p>
          <h1 className="font-serif text-4xl font-medium text-cocoa mt-2">
            Thank you, {confirmedOrder.customerName.split(" ")[0]}!
          </h1>
          <p className="text-sm text-cocoa-soft mt-3 leading-relaxed">
            Your handmade order <span className="font-semibold text-cocoa">{confirmedOrder.orderNumber}</span>{" "}
            has been received. We&apos;ll start preparing your crochet pieces with love and send
            updates to {confirmedOrder.customerEmail}.
          </p>

          <div className="mt-8 rounded-2xl bg-cream border border-border-warm p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-cocoa-muted">Total Paid</span>
              <span className="font-semibold text-cocoa">{formatINR(confirmedOrder.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cocoa-muted">Payment Method</span>
              <span className="uppercase text-cocoa">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-cocoa-muted shrink-0">Deliver To</span>
              <span className="text-right text-cocoa">
                {confirmedOrder.city}, {confirmedOrder.state} — {confirmedOrder.pincode}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/account"
              className="rounded-full bg-cocoa text-cream px-7 py-3 text-sm font-medium hover:bg-cocoa-soft transition-colors"
            >
              View Order History
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-beige-deep bg-cream px-7 py-3 text-sm font-medium text-cocoa hover:border-sage-deep transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <div className="rounded-[2rem] bg-cream-soft border border-border-warm p-10">
          <h1 className="font-serif text-3xl font-medium text-cocoa">Nothing to checkout yet</h1>
          <p className="text-sm text-cocoa-soft mt-2 mb-6">
            Add a handmade piece to your bag before checking out.
          </p>
          <Link
            href="/shop"
            className="inline-flex rounded-full bg-cocoa text-cream px-7 py-3 text-sm font-medium hover:bg-cocoa-soft transition-colors"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-2xl bg-cream border border-border-warm px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:border-sage-deep transition-colors";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2">
          Safe &amp; simple
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">Checkout</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        {/* Left: Shipping + Payment */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-cream-soft border border-border-warm p-6 sm:p-8 space-y-5 shadow-[var(--shadow-card)]">
            <h2 className="font-serif text-2xl font-medium text-cocoa">Shipping Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Sharma"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98204 51234"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="House / Flat no., Street, Landmark"
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">City *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Jaipur"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">State *</label>
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="Rajasthan"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  placeholder="302001"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                Gift Note or Custom Request (optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add a sweet handwritten note or color preference..."
                className={inputClass}
              />
            </div>
          </div>

          <div className="rounded-3xl bg-cream-soft border border-border-warm p-6 sm:p-8 space-y-4 shadow-[var(--shadow-card)]">
            <h2 className="font-serif text-2xl font-medium text-cocoa">Payment Option</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "upi" as const, label: "UPI", sub: "GPay / PhonePe", icon: Smartphone },
                { id: "card" as const, label: "Card", sub: "Debit / Credit", icon: CreditCard },
                { id: "cod" as const, label: "Cash on Delivery", sub: "Pay on arrival", icon: Truck },
              ].map((method) => {
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-sage-deep bg-sage-soft/50 text-cocoa"
                        : "border-border-warm bg-cream text-cocoa-soft hover:border-beige-deep"
                    }`}
                  >
                    <method.icon className="h-4.5 w-4.5 mb-2 text-sage-deep" />
                    <p className="text-sm font-medium text-cocoa">{method.label}</p>
                    <p className="text-[11px] text-cocoa-muted mt-0.5">{method.sub}</p>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-cocoa-muted flex items-center gap-1.5 pt-1">
              <Lock className="h-3.5 w-3.5" />
              Order checkout demo — connect your preferred payment gateway (e.g. Razorpay) when going live.
            </p>
          </div>
        </div>

        {/* Right: Summary */}
        <aside className="lg:col-span-5 rounded-3xl bg-cream-soft border border-border-warm p-6 sm:p-8 shadow-[var(--shadow-card)] lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-5">Your Creations</h2>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-1 border-b border-border-warm pb-5">
            {enrichedItems.map(({ product, color, quantity, unitPrice, image }) => (
              <div key={`${product.slug}-${color}`} className="flex items-center gap-3.5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-beige/50">
                  <Image src={image} alt={product.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base font-medium text-cocoa truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-cocoa-muted">
                    {color} · Qty {quantity}
                  </p>
                </div>
                <p className="text-sm font-medium text-cocoa">
                  {formatINR(unitPrice * quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 text-sm text-cocoa-soft py-5 border-b border-border-warm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-cocoa">{formatINR(cartSubtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sage-deep">
                <span>Discount ({appliedPromo})</span>
                <span>− {formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-cocoa">
                {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-baseline py-5">
            <span className="font-serif text-2xl font-medium text-cocoa">Total</span>
            <span className="text-2xl font-semibold text-cocoa">{formatINR(total)}</span>
          </div>

          {error && (
            <p className="mb-4 rounded-2xl bg-blush-soft border border-blush px-4 py-2.5 text-xs text-cocoa">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-cocoa text-cream px-6 py-4 text-sm font-medium hover:bg-cocoa-soft disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting ? "Placing Order..." : `Place Order · ${formatINR(total)}`}
          </button>
        </aside>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-cocoa-muted">
          Preparing checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
