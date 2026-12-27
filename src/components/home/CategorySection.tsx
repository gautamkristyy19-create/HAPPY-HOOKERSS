import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/catalog";

export function CategorySection() {
  return (
    <section id="categories" className="py-16 sm:py-20 bg-cream scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2.5">
            Explore our studio
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cocoa">
            Shop by Category
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cocoa-soft leading-relaxed">
            Soft pastels, floral textures, and thoughtful everyday pieces crafted by hand.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-7">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.35rem)] rounded-3xl bg-cream-soft border border-border-warm/80 overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-beige/50">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-4 sm:p-5 text-center">
                <h3 className="font-serif text-lg sm:text-xl font-medium text-cocoa group-hover:text-sage-deep transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-cocoa-muted mt-1 hidden sm:block">
                  {category.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
