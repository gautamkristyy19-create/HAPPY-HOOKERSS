import { REVIEWS } from "@/lib/catalog";
import { StarRating } from "@/components/ui/StarRating";

export function ReviewsSection() {
  return (
    <section className="py-18 sm:py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2.5">
            Kind words
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-cocoa">
            Loved by Our Community
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cocoa-soft">
            Notes from customers carrying a little handmade sweetness every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col rounded-3xl bg-cream-soft border border-border-warm/80 p-6 shadow-[var(--shadow-card)]"
            >
              <StarRating rating={review.rating} size="sm" />
              <p className="mt-4 text-sm text-cocoa-soft leading-relaxed flex-1">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="mt-5 pt-4 border-t border-border-warm/70">
                <p className="font-serif text-lg font-medium text-cocoa leading-tight">
                  {review.author}
                </p>
                <p className="text-xs text-cocoa-muted mt-0.5">
                  {review.location} · {review.productName}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
