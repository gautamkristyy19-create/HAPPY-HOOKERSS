"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, LogOut, Package, Sparkles, User } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatDate, formatINR } from "@/lib/format";

export default function AccountPage() {
  const { user, orders, wishlist, isSupabaseReady, signIn, signUp, signOut } = useStore();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [feedback, setFeedback] = useState<{ type: "error" | "notice"; text: string } | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    if (mode === "login") {
      const res = await signIn(email, password);
      if (res.error) setFeedback({ type: "error", text: res.error });
    } else {
      const res = await signUp(fullName, email, password);
      if (res.error) setFeedback({ type: "error", text: res.error });
      else if (res.notice) setFeedback({ type: "notice", text: res.notice });
    }
    setLoading(false);
  }

  const inputClass =
    "w-full rounded-2xl bg-cream border border-border-warm px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:border-sage-deep transition-colors";

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
        <div className="rounded-[2rem] bg-cream-soft border border-border-warm p-7 sm:p-10 shadow-[var(--shadow-soft)]">
          <div className="text-center mb-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blush-soft text-cocoa mb-4">
              <User className="h-5 w-5" />
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-cocoa">
              {mode === "login" ? "Welcome Back" : "Join Happy Hookers"}
            </h1>
            <p className="text-xs sm:text-sm text-cocoa-soft mt-2">
              {mode === "login"
                ? "Sign in to view your saved pieces and order history."
                : "Create an account for faster checkout and order updates."}
            </p>
          </div>

          <div className="flex rounded-full bg-beige/70 p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setFeedback(null);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === "login" ? "bg-cream text-cocoa shadow-sm" : "text-cocoa-soft"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setFeedback(null);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-medium transition-colors cursor-pointer ${
                mode === "signup" ? "bg-cream text-cocoa shadow-sm" : "text-cocoa-soft"
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Rhea Menon"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className={inputClass}
              />
            </div>

            {feedback && (
              <p
                className={`rounded-2xl px-4 py-2.5 text-xs ${
                  feedback.type === "error"
                    ? "bg-blush-soft border border-blush text-cocoa"
                    : "bg-sage-soft border border-sage text-sage-deep"
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-cocoa text-cream py-3.5 text-sm font-medium hover:bg-cocoa-soft disabled:opacity-60 transition-colors cursor-pointer"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          {!isSupabaseReady && (
            <p className="mt-5 rounded-2xl bg-sage-soft/60 border border-sage/60 px-4 py-3 text-[11px] text-cocoa-soft leading-relaxed">
              <Sparkles className="h-3.5 w-3.5 inline mr-1 text-sage-deep" />
              Supabase env keys aren&apos;t connected yet — sign-in currently runs in local demo
              mode so you can preview the full account &amp; order history experience.
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-8 border-b border-border-warm">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-1">
            My Account
          </p>
          <h1 className="font-serif text-4xl font-medium text-cocoa">
            Hello, {user.fullName} ♡
          </h1>
          <p className="text-sm text-cocoa-soft mt-1">{user.email}</p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/wishlist"
            className="inline-flex items-center gap-2 rounded-full bg-cream-soft border border-border-warm px-5 py-2.5 text-xs font-medium text-cocoa hover:border-sage-deep transition-colors"
          >
            <Heart className="h-3.5 w-3.5 text-blush-deep" />
            Wishlist ({wishlist.length})
          </Link>
          <button
            type="button"
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 rounded-full border border-beige-deep px-5 py-2.5 text-xs font-medium text-cocoa-soft hover:text-cocoa hover:bg-beige/60 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Order History */}
      <section>
        <div className="flex items-center gap-2.5 mb-6">
          <Package className="h-5 w-5 text-sage-deep" />
          <h2 className="font-serif text-3xl font-medium text-cocoa">Order History</h2>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl bg-cream-soft border border-border-warm py-14 px-6 text-center">
            <p className="font-serif text-2xl text-cocoa mb-2">No orders yet</p>
            <p className="text-sm text-cocoa-soft mb-6">
              When you order a handmade piece, it will appear right here with live status details.
            </p>
            <Link
              href="/shop"
              className="inline-flex rounded-full bg-cocoa text-cream px-7 py-3 text-sm font-medium hover:bg-cocoa-soft transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl bg-cream-soft border border-border-warm p-5 sm:p-7 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-border-warm">
                  <div>
                    <p className="font-serif text-xl font-medium text-cocoa">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-cocoa-muted">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-sage-soft px-3.5 py-1 text-xs font-medium text-sage-deep capitalize">
                      {order.status}
                    </span>
                    <span className="text-base font-semibold text-cocoa">
                      {formatINR(order.total)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {order.items.map((item, idx) => (
                    <div key={`${item.productSlug}-${idx}`} className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-beige/50">
                        <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-cocoa truncate">{item.name}</p>
                        <p className="text-xs text-cocoa-muted">
                          {item.color} · Qty {item.quantity} · {formatINR(item.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
