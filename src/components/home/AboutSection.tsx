import Image from "next/image";
import Link from "next/link";
import { Heart, Leaf, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Heart,
    title: "Stitched by Hand",
    text: "Every bag and charm takes hours of mindful loops and neat finishing — zero factory shortcuts.",
  },
  {
    icon: Leaf,
    title: "Soft Cotton Yarn",
    text: "Thoughtfully chosen breathable, durable cotton yarns in calm, wearable pastel tones.",
  },
  {
    icon: Sparkles,
    title: "Made in Small Batches",
    text: "Fresh pieces crafted to order so every creation feels personal and reduces waste.",
  },
];

export function AboutSection() {
  return (
    <section className="py-18 sm:py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-warm shadow-[var(--shadow-soft)] bg-beige/50">
              <Image
                src="/images/cat-custom-orders.jpg"
                alt="Pastel cotton yarn cakes, wooden crochet hook, and an unfinished flower motif"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Story */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium">
              About Happy Hookers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cocoa leading-tight">
              Slow-made pieces filled with warmth, patience &amp; quiet joy.
            </h2>
            <p className="text-sm sm:text-base text-cocoa-soft leading-relaxed">
              Happy Hookers began with a single wooden hook, soft cream cotton yarn, and a love for
              making things that feel gentle and meaningful. In a world of rushed fast fashion, we
              choose slower stitches — crafting bags, flowers, and little keepsakes meant to be
              treasured and carried with a smile.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-cream-soft border border-border-warm/80 p-4"
                >
                  <item.icon className="h-4.5 w-4.5 text-sage-deep mb-2.5" strokeWidth={1.7} />
                  <h3 className="font-serif text-lg font-medium text-cocoa">{item.title}</h3>
                  <p className="text-xs text-cocoa-muted mt-1 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-beige-deep bg-cream-soft px-6 py-3 text-sm font-medium text-cocoa hover:border-sage-deep hover:bg-sage-soft/50 transition-colors"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
