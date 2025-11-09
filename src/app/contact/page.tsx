import type { Metadata } from "next";
import Link from "next/link";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { branches, contactChannels, navLinks, quickLinks, socialLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Contact K Privé Salon | Reserve a Private Appointment",
  description:
    "Connect with the K Privé Salon concierge team to reserve luxury hair, skincare, nail, and bridal experiences across South Mumbai.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact K Privé Salon | Reserve a Private Appointment",
    description:
      "Speak with the K Privé Salon concierge to arrange bespoke beauty rituals, luxury bridal artistry, and signature treatments across Mumbai.",
    url: "https://kprivesalon.com/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

  <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="grid gap-10 rounded-[44px] border border-[#efe3d1]/70 bg-white/80 p-10 shadow-[0_24px_60px_rgba(31,26,23,0.12)] backdrop-blur sm:p-14 lg:grid-cols-[1.1fr,0.9fr]">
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
            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#fdf8ef] p-8 ring-1 ring-[#efe3d1]/70">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">Visiting Hours</h2>
                <p className="mt-4 text-lg font-semibold text-[#1f1a17]">Open daily, 10:00 AM – 8:00 PM</p>
                <p className="mt-3 text-sm leading-6 text-[#5f574f]">
                  Private suites and atelier appointments are available on request. We recommend advance reservations for
                  bridal, PMU, and multi-day rituals.
                </p>
              </div>
              <div className="space-y-2 text-sm text-[#5f574f]">
                <p className="font-medium text-[#1f1a17]">Need travel arrangements?</p>
                <p>
                  Our concierge can coordinate parking assistance, chauffeured transfers, and on-location beauty teams for
                  celebrations across Mumbai and beyond.
                </p>
              </div>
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
