import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-20 space-y-6">
      <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium">Policies</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">Privacy Policy</h1>
      <p className="text-xs text-cocoa-muted">Last updated: December 2026</p>

      <div className="rounded-3xl bg-cream-soft border border-border-warm p-7 sm:p-10 space-y-6 text-sm text-cocoa-soft leading-relaxed">
        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">
            1. Information We Collect
          </h2>
          <p>
            When you create an account, place an order, or submit a custom inquiry, we collect only
            the details needed to craft and deliver your pieces: your name, email address, phone
            number, shipping address, and order preferences.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">
            2. How We Use Your Details
          </h2>
          <p>
            We use your information to fulfill orders, share handmade progress or dispatch updates,
            respond to custom order requests, and improve your shopping experience. We never sell
            or rent your personal data to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">
            3. Data Storage &amp; Security
          </h2>
          <p>
            Authentication and order records are securely managed through Supabase with row-level
            security policies ensuring customers can only view and manage their own profile,
            wishlist, cart, and order history.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">4. Contact Us</h2>
          <p>
            If you would like to update or remove your personal data, please email us anytime at{" "}
            <a href="mailto:hello@happyhookers.in" className="text-cocoa underline">
              hello@happyhookers.in
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
