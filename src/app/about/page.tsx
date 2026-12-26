import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Droplets, Heart, Leaf, Sun } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Happy Hookers — slow-made handmade crochet bags, floral totes, and keepsake accessories crafted with love.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-20">
      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa leading-tight">
            Born from soft yarn, quiet mornings &amp; a love for handmade detail.
          </h1>
          <p className="text-sm sm:text-base text-cocoa-soft leading-relaxed">
            Happy Hookers started around a sunlit desk with three pastel cotton skeins and a
            simple belief: everyday things should feel gentle, personal, and joyful. What began as
            daisy totes and tulip charms for friends quickly blossomed into a cozy little crochet
            studio shipping across India.
          </p>
          <p className="text-sm sm:text-base text-cocoa-soft leading-relaxed">
            We never rush a stitch. Every bag, flower pouch, and keychain is handmade in small
            batches, inspected loop by loop, and tucked into cream tissue with a handwritten thank
            you note.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-cocoa text-cream px-7 py-3 text-sm font-medium hover:bg-cocoa-soft transition-colors"
            >
              Explore Collection
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-beige-deep bg-cream-soft px-7 py-3 text-sm font-medium text-cocoa hover:border-sage-deep transition-colors"
            >
              Request Custom Order
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-warm shadow-[var(--shadow-soft)]">
            <Image
              src="/images/cat-custom-orders.jpg"
              alt="Handmade crochet yarn cakes and wooden hook"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Heart,
            title: "Truly Handmade",
            text: "No machines can replicate the warmth and texture of hand-crocheted stitches. Each piece carries its own delicate personality.",
          },
          {
            icon: Leaf,
            title: "Thoughtful Materials",
            text: "We choose breathable, soft combed cotton yarns and durable brass clasps meant to stay lovely season after season.",
          },
          {
            icon: Sun,
            title: "Slow Fashion Ethos",
            text: "Making to order keeps our studio mindful and waste-free while giving you the freedom to choose your favorite shade.",
          },
        ].map((v) => (
          <div
            key={v.title}
            className="rounded-3xl bg-cream-soft border border-border-warm p-7 shadow-[var(--shadow-card)]"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-soft text-cocoa mb-4">
              <v.icon className="h-5 w-5" strokeWidth={1.65} />
            </span>
            <h2 className="font-serif text-2xl font-medium text-cocoa">{v.title}</h2>
            <p className="text-sm text-cocoa-soft mt-2 leading-relaxed">{v.text}</p>
          </div>
        ))}
      </section>

      {/* Care Guide */}
      <section
        id="care"
        className="rounded-[2rem] bg-beige/60 border border-border-warm p-8 sm:p-12 scroll-mt-24"
      >
        <div className="flex items-center gap-3 mb-4">
          <Droplets className="h-5 w-5 text-sage-deep" />
          <h2 className="font-serif text-3xl font-medium text-cocoa">Yarn Care Guide</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-cocoa-soft leading-relaxed mt-6">
          <div>
            <p className="font-medium text-cocoa mb-1">1. Gentle Hand Wash</p>
            <p>
              Wash separately in cool water with a mild liquid detergent. Swirl gently — avoid
              wringing or twisting the stitches.
            </p>
          </div>
          <div>
            <p className="font-medium text-cocoa mb-1">2. Dry Flat in Shade</p>
            <p>
              Press excess water out with a clean towel, reshape lightly with your hands, and lay
              flat away from direct sunlight.
            </p>
          </div>
          <div>
            <p className="font-medium text-cocoa mb-1">3. Store with Care</p>
            <p>
              Keep crochet bags folded or softly stuffed with tissue paper so handles and floral
              petals stay plump and pretty.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
