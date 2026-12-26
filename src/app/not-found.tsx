import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <div className="rounded-[2rem] bg-cream-soft border border-border-warm p-10 shadow-[var(--shadow-card)]">
        <p className="text-xs uppercase tracking-[0.2em] text-sage-deep font-medium mb-3">
          404 · Page not found
        </p>
        <h1 className="font-serif text-4xl font-medium text-cocoa">A dropped stitch!</h1>
        <p className="text-sm text-cocoa-soft mt-3 mb-7 leading-relaxed">
          We couldn&apos;t find the page you were looking for, but plenty of handmade treasures
          are waiting in our shop.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-cocoa text-cream px-7 py-3 text-sm font-medium hover:bg-cocoa-soft transition-colors"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
