import Image from "next/image";
import { Heart, Instagram } from "lucide-react";
import { INSTAGRAM_GALLERY } from "@/lib/catalog";

export function InstagramSection() {
  return (
    <section className="py-16 sm:py-20 bg-beige/35 border-t border-border-warm/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2">
              @happyhookers.in
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cocoa">
              From Our Crochet Table
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-cream border border-beige-deep px-5 py-2.5 text-sm font-medium text-cocoa hover:border-sage-deep hover:bg-sage-soft/50 transition-colors w-fit"
          >
            <Instagram className="h-4 w-4" />
            Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INSTAGRAM_GALLERY.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl bg-beige/60 border border-border-warm/60"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-cocoa/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 text-center text-cream">
                <Heart className="h-4 w-4 fill-blush text-blush mb-1" />
                <span className="text-xs font-medium">{post.likes}</span>
                <p className="text-[11px] leading-snug text-cream/90 mt-1.5 line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
