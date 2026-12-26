import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="bg-beige/70 border-t border-border-warm text-cocoa mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandMark showTagline />
            <p className="text-sm text-cocoa-soft leading-relaxed max-w-xs">
              Slow-made crochet bags, floral totes, and keepsake accessories stitched with soft
              cotton yarn and gentle care in India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Happy Hookers on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream border border-border-warm text-cocoa-soft hover:text-cocoa hover:border-sage-deep transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Happy Hookers on Pinterest"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream border border-border-warm text-cocoa-soft hover:text-cocoa hover:border-sage-deep transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.19-5.04 1.19-5.04s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29l-.28 1.14c-.04.18-.15.22-.34.13-1.26-.59-2.05-2.43-2.05-3.91 0-3.18 2.31-6.11 6.67-6.11 3.5 0 6.22 2.5 6.22 5.83 0 3.48-2.19 6.28-5.23 6.28-1.02 0-1.98-.53-2.31-1.16l-.63 2.4c-.23.88-.85 1.98-1.26 2.65.95.29 1.96.45 3.01.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </a>
              <a
                href="mailto:hello@happyhookers.in"
                aria-label="Email Happy Hookers"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream border border-border-warm text-cocoa-soft hover:text-cocoa hover:border-sage-deep transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-cocoa mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-cocoa-soft">
              <li>
                <Link href="/" className="hover:text-cocoa transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-cocoa transition-colors">
                  Shop All Creations
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=custom-orders"
                  className="hover:text-cocoa transition-colors"
                >
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cocoa transition-colors">
                  About Happy Hookers
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-cocoa transition-colors">
                  Your Wishlist
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-cocoa transition-colors">
                  Account &amp; Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-cocoa mb-4">Customer Care</h3>
            <ul className="space-y-2.5 text-sm text-cocoa-soft">
              <li>
                <Link href="/contact" className="hover:text-cocoa transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-cocoa transition-colors">
                  Shipping &amp; Return Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-cocoa transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/about#care" className="hover:text-cocoa transition-colors">
                  Yarn Care Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-cocoa mb-4">Say Hello</h3>
            <ul className="space-y-3 text-sm text-cocoa-soft">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 text-sage-deep shrink-0" />
                <a href="mailto:hello@happyhookers.in" className="hover:text-cocoa transition-colors">
                  hello@happyhookers.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-sage-deep shrink-0" />
                <span>+91 98204 51234 (Mon–Sat, 10–6 IST)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-sage-deep shrink-0" />
                <span>Studio 14, Jaipur &amp; shipping pan-India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-beige-deep flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cocoa-muted">
          <p>© {new Date().getFullYear()} Happy Hookers. All rights reserved.</p>
          <p>Handmade with Love ♡ in small batches</p>
        </div>
      </div>
    </footer>
  );
}
