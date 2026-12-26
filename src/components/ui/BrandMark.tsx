import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  compact?: boolean;
  showTagline?: boolean;
}

export function BrandMark({ compact = false, showTagline = false }: BrandMarkProps) {
  const sizeClass = compact ? "h-10 w-10" : showTagline ? "h-14 w-14" : "h-12 w-12";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus:outline-none"
      aria-label="Happy Hookers — Home"
    >
      <span
        className={`relative shrink-0 overflow-hidden rounded-full border border-border-warm bg-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03] ${sizeClass}`}
      >
        <Image
          src="/images/logo.jpg"
          alt="Happy Hookers Est. 2026 logo"
          fill
          sizes="64px"
          priority
          className="object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-tight text-cocoa ${
            compact ? "text-xl" : showTagline ? "text-2xl" : "text-[1.4rem] sm:text-2xl"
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
