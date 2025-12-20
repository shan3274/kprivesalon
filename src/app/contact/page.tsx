"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { branches, contactChannels, navLinks, quickLinks, socialLinks } from "@/data/home";

// Metadata must be exported from a non-client component
// Moving metadata to a separate layout or keeping it simple
export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fdf8ef] text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-22rem] -z-10 h-[32rem] bg-gradient-to-b from-[#fcf0dc] via-[#fdf5e7] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/3 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-15%] bottom-[-8rem] -z-10 h-96 w-96 rounded-full bg-[#f3e5cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="max-w-2xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Team</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Reserve your next couture beauty experience.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                From red carpet hair rituals to destination bridal collaborations, our specialists curate signature
                journeys tailored to your timeline. Connect with the concierge for availability, at-home requests, and
                bespoke itineraries across our Mumbai destinations.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+919136126644"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Call Concierge
                </a>
                <a
                  href="mailto:kprive.mumbai@gmail.com"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Email The Team
                </a>
                <Link
                  href="https://kprivesalon.com/contact-us/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  WhatsApp Booking ↗
                </Link>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">Visiting Hours</h2>
                <p className="text-lg font-semibold text-[#1f1a17]">Open daily, 10:00 AM – 8:00 PM</p>
                <p className="text-sm leading-6 text-[#5f574f]">
                  Private suites and atelier appointments are available on request. We recommend advance reservations for
                  bridal, PMU, and multi-day rituals.
                </p>
              </div>
              <div className="space-y-2 rounded-3xl bg-white/70 p-5 text-sm text-[#5f574f]">
                <p className="font-medium text-[#1f1a17]">Travel Assistance?</p>
                <p>
                  Our concierge can coordinate parking, chauffeured transfers, and on-location beauty teams for celebrations across Mumbai and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6 rounded-3xl border border-[#f1e4cf] bg-white/70 p-8 sm:p-12">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Quick Enquiry</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Send us your details</h2>
                <p className="text-sm leading-6 text-[#5f574f]">
                  Share your celebration timeline, desired services, and preferred dates. Our concierge will confirm availability and craft a bespoke itinerary.
                </p>
              </div>
              <form 
                className="space-y-4"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setIsSubmitting(true);
                  setError(null);

                  const form = event.currentTarget;
                  const formData = new FormData(form);
                  const supabase = createClient();

                  try {
                    const { error: submitError } = await supabase
                      .from('contact_inquiries')
                      .insert({
                        name: formData.get('name') as string,
                        email: formData.get('email') as string,
                        phone: formData.get('phone') as string,
                        message: `Date: ${formData.get('date') || 'Not specified'}\nService: ${formData.get('service') || 'Not specified'}\n\n${formData.get('message')}`,
                        status: 'new'
                      });

                    if (submitError) throw submitError;

                    setIsSubmitted(true);
                    form.reset();
                  } catch (err) {
                    console.error('Error submitting contact inquiry:', err);
                    setError('Failed to submit enquiry. Please try calling us directly.');
                  } finally {
                    setIsSubmitting(false);
                  }
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address"
                    className="rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                  />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="w-full rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="date"
                    name="date"
                    className="rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                  />
                  <select 
                    name="service"
                    className="rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                  >
                    <option value="">Select Service</option>
                    <option value="hair">Hair Couture</option>
                    <option value="skincare">Skincare Rituals</option>
                    <option value="nails">Nail Artistry</option>
                    <option value="bridal">Luxury Bridal Studio</option>
                    <option value="texture">Texture & Repair</option>
                    <option value="pmu">Permanent Makeup</option>
                  </select>
                </div>
                <textarea
                  name="message"
                  required
                  placeholder="Tell us about your celebration, preferences, or special requests..."
                  rows={4}
                  className="w-full rounded-2xl border border-[#e6dccb] bg-[#fdf8ef] px-4 py-3 text-sm text-[#1f1a17] placeholder-[#9c8d7f] transition focus:border-[#c19a4a] focus:outline-none focus:ring-2 focus:ring-[#c19a4a]/20"
                />

                {error && (
                  <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">
                    {error}
                  </div>
                )}

                {isSubmitted && (
                  <div className="rounded-2xl bg-green-50 border border-green-200 p-4 text-sm text-green-600">
                    Thank you! Our concierge will contact you within 24 hours.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                </button>
                <p className="text-xs text-[#9c8d7f]">
                  Our concierge will confirm availability within 24 hours. For urgent bookings, call +91 91361 26644.
                </p>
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
