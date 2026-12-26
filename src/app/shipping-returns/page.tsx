import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Return Policy",
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-20 space-y-6">
      <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium">Policies</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">
        Shipping &amp; Return Policy
      </h1>

      <div className="rounded-3xl bg-cream-soft border border-border-warm p-7 sm:p-10 space-y-6 text-sm text-cocoa-soft leading-relaxed">
        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">
            Handmade Processing Time
          </h2>
          <p>
            Because every Happy Hookers creation is stitched by hand in small batches, ready-to-ship
            keychains and accessories dispatch within 1–3 business days. Crochet bags and totes
            take 3–6 business days, and custom orders take 7–12 business days.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">Shipping Rates</h2>
          <p>
            We offer complimentary pan-India shipping on orders above ₹1,499. Orders below ₹1,499
            carry a flat shipping fee of ₹99. Delivery typically takes 4–7 business days after
            dispatch.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">
            Returns &amp; Exchanges
          </h2>
          <p>
            Due to the handmade, made-to-order nature of our pieces, we do not accept general
            returns. However, if your order arrives damaged or incorrect, please share an unboxing
            photo/video within 48 hours of delivery at{" "}
            <a href="mailto:hello@happyhookers.in" className="text-cocoa underline">
              hello@happyhookers.in
            </a>{" "}
            and we will happily repair, replace, or refund your order.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">Cancellations</h2>
          <p>
            Orders may be cancelled within 12 hours of placing them, before we begin crocheting
            your piece.
          </p>
        </section>
      </div>
    </div>
  );
}
