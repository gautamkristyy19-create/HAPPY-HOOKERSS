import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-beige/60 border border-border-warm shadow-[var(--shadow-soft)]">
          {/* Desktop full-bleed hero image with calm left scrim */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:min-h-[580px]">
            <div className="relative z-10 flex flex-col justify-center px-7 py-12 sm:px-12 lg:col-span-6 lg:px-16 lg:py-16 bg-gradient-to-br from-cream/98 via-cream/94 to-cream/75 lg:bg-none">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blush-soft border border-blush px-4 py-1.5 text-xs font-medium tracking-wide text-cocoa-soft mb-6">
                Small-batch handmade studio · India
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-cocoa leading-[1.1] tracking-tight">
                Handmade with Love,{" "}
                <span className="italic text-cocoa-soft">Made Just for You</span> ♡
              </h1>

              <p className="mt-5 text-base sm:text-lg text-cocoa-soft leading-relaxed max-w-md">
                Discover beautiful handmade crochet creations that make every moment special.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-cream shadow-sm hover:bg-cocoa-soft transition-colors"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#categories"
                  className="inline-flex items-center justify-center rounded-full bg-cream border border-beige-deep px-7 py-3.5 text-sm font-medium text-cocoa hover:border-sage-deep hover:bg-sage-soft/50 transition-colors"
                >
                  Explore Collection
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-6 text-xs text-cocoa-muted">
                <span>100% Cotton Yarn</span>
                <span className="h-1 w-1 rounded-full bg-sage-deep" aria-hidden="true" />
                <span>Made to Order</span>
                <span className="h-1 w-1 rounded-full bg-sage-deep" aria-hidden="true" />
                <span>Gift-Ready Packaging</span>
              </div>
            </div>

            <div className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-full lg:col-span-6">
              <Image
                src="/images/hero-crochet.jpg"
                alt="Handmade cream crochet tote bag with pastel pink and sage green floral motifs on soft linen"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[65%_center]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
