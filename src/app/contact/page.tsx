"use client";

import React, { useState } from "react";
import { CheckCircle2, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useStore } from "@/components/providers/StoreProvider";

export default function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState<"general" | "custom-order" | "bulk-gifting">(
    "general"
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const supabase = createClient();
    if (supabase) {
      await supabase.from("inquiries").insert({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        inquiry_type: inquiryType,
        message: message.trim(),
      });
    }

    setSubmitting(false);
    setSent(true);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    showToast("Message received! We'll reply within 24 hours ♡", "info");
  }

  const inputClass =
    "w-full rounded-2xl bg-cream border border-border-warm px-4 py-3 text-sm text-cocoa placeholder:text-cocoa-muted focus:outline-none focus:border-sage-deep transition-colors";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-sage-deep font-medium mb-2">
          Get in touch
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-cocoa">
          Contact &amp; Custom Orders
        </h1>
        <p className="mt-3 text-sm sm:text-base text-cocoa-soft leading-relaxed">
          Questions about sizing, shipping, or dreaming up a custom pastel bag? We&apos;d love to
          hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-cream-soft border border-border-warm p-7 space-y-5 shadow-[var(--shadow-card)]">
            <h2 className="font-serif text-2xl font-medium text-cocoa">Studio Details</h2>
            <div className="space-y-4 text-sm text-cocoa-soft">
              <p className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
                <span>hello@happyhookers.in</span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
                <span>+91 98204 51234 · Mon–Sat, 10 AM – 6 PM IST</span>
              </p>
              <p className="flex items-start gap-3">
                <Instagram className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
                <span>@happyhookers.in</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-sage-deep mt-0.5 shrink-0" />
                <span>Studio 14, C-Scheme, Jaipur · Shipping across India</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-blush-soft border border-blush p-6 text-sm text-cocoa-soft leading-relaxed">
            <p className="font-serif text-xl font-medium text-cocoa mb-1.5">Custom Order Tip</p>
            Tell us your favorite color palette, bag style, and occasion date — we&apos;ll send
            matching cotton yarn photos before starting!
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-cream-soft border border-border-warm p-6 sm:p-9 shadow-[var(--shadow-card)]">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage-deep">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h2 className="font-serif text-3xl font-medium text-cocoa">Message Sent ♡</h2>
              <p className="text-sm text-cocoa-soft max-w-sm mx-auto">
                Thank you for writing to Happy Hookers. Our maker will get back to you within 24
                hours.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 rounded-full border border-beige-deep px-6 py-2.5 text-xs font-medium text-cocoa hover:border-sage-deep transition-colors cursor-pointer"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-medium text-cocoa mb-2">Write to Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ishita Verma"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                    Email Address *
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                    Phone / WhatsApp (optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98204 51234"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-cocoa-soft mb-1.5">Topic</label>
                  <select
                    value={inquiryType}
                    onChange={(e) =>
                      setInquiryType(
                        e.target.value as "general" | "custom-order" | "bulk-gifting"
                      )
                    }
                    className={inputClass}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="custom-order">Custom Crochet Order</option>
                    <option value="bulk-gifting">Bulk / Return Gifting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-cocoa-soft mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your dream colors, piece idea, or question..."
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-cocoa text-cream px-8 py-3.5 text-sm font-medium hover:bg-cocoa-soft disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
