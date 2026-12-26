import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SpecialOfferSection() {
  return (
    <section className="py-6 sm:py-10 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-blush-soft border border-blush/80 shadow-[var(--shadow-soft)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 px-8 py-12 sm:px-14 sm:py-16">
              <span className="inline-block rounded-full bg-cream/90 px-4 py-1 text-xs font-medium tracking-wide text-cocoa-soft mb-5">
                Welcome Gift · Code <span className="font-semibold text-cocoa">HAPPY15</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cocoa leading-tight">
                Handmade Happiness Awaits!
              </h2>
              <p className="mt-4 text-sm sm:text-base text-cocoa-soft leading-relaxed max-w-lg">
                Enjoy 15% off your first crochet bag or accessory set, wrapped lovingly in soft
                cream tissue with a handwritten care note.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-cream hover:bg-cocoa-soft transition-colors"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop?category=custom-orders"
                  className="text-sm font-medium text-cocoa underline underline-offset-4 decoration-blush-deep hover:text-sage-deep transition-colors"
                >
                  Request a custom color
                </Link>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:min-h-[380px] lg:col-span-5">
              <Image
                src="/images/cat-accessories.jpg"
                alt="Pastel ruffled crochet scrunchies, cream bow clip, and scalloped coaster"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
