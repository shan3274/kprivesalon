"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  branches,
  contactChannels,
  navLinks,
  quickLinks,
  socialLinks,
} from "@/data/home";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-x-0 top-[-22rem] -z-10 h-[32rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/3 -z-10 h-72 w-72
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-15%] bottom-[-8rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* HERO */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="max-w-2xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                Concierge Team
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
                Reserve your next couture beauty experience.
              </h1>

              <p className="leading-7 text-[var(--ink-soft)]">
                From red carpet hair rituals to destination bridal collaborations,
                our specialists curate signature journeys tailored to your timeline.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+919136126644"
                  className="rounded-full bg-[var(--gold)]
                    px-6 py-2.5 text-sm font-semibold text-black hover:opacity-90"
                >
                  Call Concierge
                </a>

                <a
                  href="mailto:kprive.mumbai@gmail.com"
                  className="rounded-full border border-[var(--border)]
                    px-6 py-2.5 text-sm font-semibold
                    hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  Email The Team
                </a>

                <Link
                  href="https://kprivesalon.com/contact-us/"
                  target="_blank"
                  className="rounded-full border border-[var(--border)]
                    px-6 py-2.5 text-sm font-semibold
                    hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  WhatsApp Booking ↗
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                  Visiting Hours
                </h2>
                <p className="text-lg font-semibold">
                  Open daily, 10:00 AM – 8:00 PM
                </p>
                <p className="text-sm text-[var(--ink-soft)]">
                  Private suites and atelier appointments are available on request.
                </p>
              </div>

              <div className="rounded-3xl bg-[var(--surface-soft)]
                p-5 text-sm text-[var(--ink-soft)]
                ring-1 ring-black/5 dark:ring-white/10">
                <p className="font-medium text-[var(--ink)]">
                  Travel Assistance?
                </p>
                <p>
                  Our concierge can coordinate parking, transfers, and on-location
                  beauty teams.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl bg-[var(--surface)]
              p-8 sm:p-12 ring-1 ring-black/5 dark:ring-white/10">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Quick Enquiry
              </p>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl">
                Send us your details
              </h2>

              <form
                className="mt-6 space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setError(null);

                  const form = e.currentTarget;
                  const data = new FormData(form);
                  const supabase = createClient();

                  try {
                    const { error } = await supabase
                      .from("contact_inquiries")
                      .insert({
                        name: data.get("name"),
                        email: data.get("email"),
                        phone: data.get("phone"),
                        message: data.get("message"),
                        status: "new",
                      });

                    if (error) throw error;
                    setIsSubmitted(true);
                    form.reset();
                  } catch {
                    setError("Submission failed. Please call us directly.");
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <input className="
  w-full rounded-2xl
  bg-[var(--surface)]
  px-4 py-3 text-sm text-[var(--ink)]
  placeholder:text-[var(--ink-soft)]
  ring-1 ring-black/10 dark:ring-white/10
  shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]
  transition
  focus:outline-none
  focus:ring-2 focus:ring-[var(--gold)]/40
"

                  name="name" placeholder="Your Name" required />

                <input className="
  w-full rounded-2xl
  bg-[var(--surface)]
  px-4 py-3 text-sm text-[var(--ink)]
  placeholder:text-[var(--ink-soft)]
  ring-1 ring-black/10 dark:ring-white/10
  shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]
  transition
  focus:outline-none
  focus:ring-2 focus:ring-[var(--gold)]/40
"

                  name="email" type="email" placeholder="Email Address" required />

                <textarea
                  className="
  w-full rounded-2xl
  bg-[var(--surface)]
  px-4 py-3 text-sm text-[var(--ink)]
  placeholder:text-[var(--ink-soft)]
  ring-1 ring-black/10 dark:ring-white/10
  shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]
  transition
  focus:outline-none
  focus:ring-2 focus:ring-[var(--gold)]/40
"

                  rows={4}
                  name="message"
                  placeholder="Tell us about your requirements..."
                  required
                />

                {error && (
                  <div className="rounded-2xl bg-red-500/10 p-4 text-sm text-red-400">
                    {error}
                  </div>
                )}

                {isSubmitted && (
                  <div className="rounded-2xl bg-green-500/10 p-4 text-sm text-green-400">
                    Thank you! Our concierge will contact you shortly.
                  </div>
                )}

                <button
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-[var(--gold)]
                    px-6 py-3 text-sm font-semibold text-black hover:opacity-90"
                >
                  {isSubmitting ? "Sending..." : "Send Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </section>

        <ContactSection contactChannels={contactChannels} socialLinks={socialLinks} />
        <BranchesSection branches={branches} />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
