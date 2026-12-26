import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: "sm" | "md";
  showValue?: boolean;
}

export function StarRating({
  rating,
  count,
  size = "sm",
  showValue = false,
}: StarRatingProps) {
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const rounded = Math.round(rating);

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconClass} ${
              star <= rounded
                ? "fill-[#D9A760] text-[#D9A760]"
                : "fill-transparent text-beige-deep"
            }`}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs font-medium text-cocoa-soft">{rating.toFixed(1)}</span>
      )}
      {typeof count === "number" && (
        <span className="text-xs text-cocoa-muted">({count})</span>
      )}
    </div>
  );
}
