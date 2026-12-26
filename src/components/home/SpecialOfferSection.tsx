"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { StarRating } from "@/components/ui/StarRating";
import { formatINR } from "@/lib/format";

const SPECIAL_PRODUCT = {
  slug: "floral-vine-charger-cover",
  name: "Blossom Vine Charger Cover",
  price: 699,
  originalPrice: 899,
  defaultColor: "Pink & White Blossoms",
  image: "/images/special-floral-charger.jpg",
};

export function SpecialOfferSection() {
  const { addToCart } = useStore();

  return (
    <section className="py-10 sm:py-14 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-blush-soft border border-blush/80 shadow-[var(--shadow-soft)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 px-8 py-12 sm:px-14 sm:py-16 flex flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-cream/95 px-4 py-1.5 text-xs font-medium tracking-wide text-cocoa-soft mb-5 border border-border-warm/60">
                <Sparkles className="h-3.5 w-3.5 text-sage-deep" />
                Special Product · Limited Small Batch
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cocoa leading-tight">
                Handmade Happiness Awaits!
              </h2>

              <p className="mt-4 text-sm sm:text-base text-cocoa-soft leading-relaxed max-w-lg">
                Meet our viral <span className="font-medium text-cocoa">Blossom Vine Charger Cover</span>{" "}
                — a leafy green hand-crocheted cable wrap sprinkled with pink &amp; cream flowers
                and a matching pastel pink adapter sleeve.
              </p>

              {/* Special Product Summary Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-cocoa">
                    {formatINR(SPECIAL_PRODUCT.price)}
                  </span>
                  <span className="text-sm text-cocoa-muted line-through">
                    {formatINR(SPECIAL_PRODUCT.originalPrice)}
                  </span>
                </div>
                <StarRating rating={5} count={42} size="sm" />
                <span className="text-xs text-cocoa-muted">
                  Use <span className="font-semibold text-cocoa">HAPPY15</span> for extra 15% off
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(SPECIAL_PRODUCT.slug, SPECIAL_PRODUCT.defaultColor, 1)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-cream hover:bg-cocoa-soft transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart
                </button>
                <Link
                  href={`/products/${SPECIAL_PRODUCT.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-beige-deep px-6 py-3.5 text-sm font-medium text-cocoa hover:border-sage-deep hover:bg-sage-soft/50 transition-colors"
                >
                  View Special Product
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Special Product Showcase Column */}
            <div className="relative min-h-[340px] lg:min-h-[440px] lg:col-span-5 p-5 sm:p-7 flex items-center justify-center bg-beige/40">
              <Link
                href={`/products/${SPECIAL_PRODUCT.slug}`}
                className="group relative w-full h-full min-h-[300px] overflow-hidden rounded-[1.5rem] border border-border-warm shadow-[var(--shadow-card)] bg-[#222]"
              >
                <Image
                  src={SPECIAL_PRODUCT.image}
                  alt={SPECIAL_PRODUCT.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium text-cocoa shadow-sm">
                  Special Pick ♡
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
