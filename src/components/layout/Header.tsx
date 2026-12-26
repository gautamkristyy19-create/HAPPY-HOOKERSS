"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useStore } from "@/components/providers/StoreProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, user } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-border-warm shadow-[0_2px_18px_rgba(62,47,39,0.04)]"
          : "bg-cream border-border-warm/60"
      }`}
    >
      {/* Delicate announcement strip */}
      <div className="bg-blush-soft text-cocoa-soft text-[11px] sm:text-xs text-center py-2 px-4 tracking-wide">
        Complimentary shipping across India on orders above ₹1,499 · Use{" "}
        <span className="font-semibold text-cocoa">LOVE10</span> for 10% off ♡
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa hover:bg-beige/70 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <BrandMark />
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm tracking-wide transition-colors py-1 ${
                    active
                      ? "text-cocoa font-medium"
                      : "text-cocoa-soft hover:text-cocoa"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-sage-deep" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa-soft hover:text-cocoa hover:bg-beige/70 transition-colors"
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.65} />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa-soft hover:text-cocoa hover:bg-beige/70 transition-colors"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.65} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blush-deep px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-2.5 text-cocoa-soft hover:text-cocoa hover:bg-beige/70 transition-colors"
              aria-label="Account"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.65} />
              {user && (
                <span className="hidden lg:inline text-xs font-medium text-cocoa max-w-20 truncate">
                  {user.fullName.split(" ")[0]}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-cocoa hover:bg-beige/70 transition-colors"
              aria-label={`Shopping cart (${cartCount} items)`}
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.65} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sage-deep px-1 text-[10px] font-semibold text-cream">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="pb-4 pt-1 flex items-center gap-2 max-w-xl mx-auto"
          >
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-cocoa-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search daisy tote, tulip keychain, blush bag..."
                autoFocus
                className="w-full rounded-full bg-cream-soft border border-border-warm pl-11 pr-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:border-sage-deep transition-colors"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-cocoa text-cream px-5 py-2.5 text-sm font-medium hover:bg-cocoa-soft transition-colors"
            >
              Search
            </button>
          </form>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-warm bg-cream-soft px-6 py-5 space-y-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-xl px-3 py-2.5 text-base transition-colors ${
                  active
                    ? "bg-blush-soft text-cocoa font-medium"
                    : "text-cocoa-soft hover:bg-beige/60 hover:text-cocoa"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-3 border-t border-border-warm flex items-center gap-4 px-3">
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-2 text-sm text-cocoa-soft hover:text-cocoa"
            >
              <Heart className="h-4 w-4" />
              Wishlist ({wishlist.length})
            </Link>
            <Link
              href="/account"
              className="inline-flex items-center gap-2 text-sm text-cocoa-soft hover:text-cocoa"
            >
              <User className="h-4 w-4" />
              {user ? user.fullName.split(" ")[0] : "Sign In"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
