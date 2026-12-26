import Link from "next/link";

interface BrandMarkProps {
  compact?: boolean;
  showTagline?: boolean;
}

export function BrandMark({ compact = false, showTagline = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Happy Hookers — Home"
    >
      <span
        className={`flex items-center justify-center rounded-full bg-blush-soft border border-blush/80 text-cocoa transition-colors group-hover:bg-blush/60 ${
          compact ? "h-8 w-8" : "h-10 w-10"
        }`}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={compact ? "h-4.5 w-4.5" : "h-5 w-5"}
          aria-hidden="true"
        >
          {/* Minimal yarn loop heart with a subtle crochet hook line */}
          <path
            d="M14 21.8C14 21.8 5.5 16.5 5.5 10.7C5.5 8.1 7.6 6.2 10 6.2C11.7 6.2 13.2 7.1 14 8.5C14.8 7.1 16.3 6.2 18 6.2C20.4 6.2 22.5 8.1 22.5 10.7C22.5 16.5 14 21.8 14 21.8Z"
            stroke="#3E2F27"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 17.5L18.2 8.8"
            stroke="#6F8467"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M17.2 7.9C17.9 7.2 19 7.2 19.6 7.8C20.1 8.3 20.1 9.2 19.4 9.8"
            stroke="#6F8467"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-tight text-cocoa ${
            compact ? "text-xl" : "text-2xl"
          }`}
        >
          Happy Hookers
        </span>
        {showTagline && (
          <span className="text-[11px] tracking-[0.14em] uppercase text-cocoa-muted mt-1">
            Handmade with Love ♡
          </span>
        )}
      </span>
    </Link>
  );
}
