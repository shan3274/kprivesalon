import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OffersSection } from "@/components/sections/OffersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import { branches, contactChannels, navLinks, quickLinks, services, socialLinks } from "@/data/home";

const experiencePillars = [
  {
    title: "Signature Ritual Planning",
    description:
      "Outline your desired services, preferred specialists, and event timelines so the concierge can custom-build your visit.",
  },
  {
    title: "Private Suite Coordination",
    description:
      "Select from couture treatment suites, bridal ateliers, or on-location glam teams depending on the celebration scale.",
  },
  {
    title: "Final Confirmation & Care",
    description:
      "Receive a personalised itinerary, pre-appointment prep, and aftercare recommendations to extend every result.",
  },
];

const bookingTimeSlots = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
];

const branchLocations = branches.map((branch) => branch.name);

const conciergePhone =
  contactChannels.find((channel) => channel.label === "Concierge")?.value ?? "+91 91361 26644";

export const metadata: Metadata = {
  title: "Book A Visit | K Privé Salon Luxury Appointments",
  description:
    "Schedule your next K Privé Salon experience. Coordinate couture hair, skincare, nail, and bridal rituals with our Mumbai concierge team.",
  alternates: {
    canonical: "/book-a-visit",
  },
  openGraph: {
    title: "Book A Visit | K Privé Salon Luxury Appointments",
    description:
      "Reserve bespoke beauty journeys with the K Privé Salon concierge. Arrange private suites, bridal artists, and signature rituals across Mumbai.",
    url: "https://kprivesalon.com/book-a-visit",
  },
};

export default function BookVisitPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

  <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="grid gap-10 rounded-[44px] border border-[#efe3d1]/70 bg-white/80 p-10 shadow-[0_24px_60px_rgba(31,26,23,0.12)] backdrop-blur sm:p-14 lg:grid-cols-[1.05fr,0.95fr]">
            <div className="max-w-2xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Private Reservations</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Let our concierge choreograph your next indulgence.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Share your desired experience—whether it’s a glow lab immersion, editorial hair couture, or a multi-day bridal
                celebration. Our team aligns schedules, artists, and suites to ensure every visit feels effortless.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+919136126644"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Speak To Concierge
                </a>
                <Link
                  href="https://wa.me/919136126644"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  WhatsApp Scheduling ↗
                </Link>
                <Link
                  href="https://kprivesalon.com/offers/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  View Privé Offers ↗
                </Link>
              </div>
            </div>
            <BookingRequestForm
              locations={branchLocations}
              timeSlots={bookingTimeSlots}
              conciergePhone={conciergePhone}
            />
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="rounded-[36px] border border-[#efe3d1]/70 bg-white/70 p-10 shadow-[0_18px_48px_rgba(31,26,23,0.1)] backdrop-blur sm:p-14">
            <div className="mb-10 max-w-3xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Your Journey</p>
              <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">How we curate every visit.</h2>
              <p className="text-sm leading-6 text-[#6f655c]">
                Share your vision, and the concierge aligns our specialists, suites, and treatments to keep your timeline relaxed.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {experiencePillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef] p-6 shadow-[0_16px_36px_rgba(31,26,23,0.09)]"
                >
                  <h3 className="text-lg font-semibold text-[#1f1a17]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f574f]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection services={services} />
        <OffersSection />
        <ContactSection contactChannels={contactChannels} socialLinks={socialLinks} />
        <BranchesSection branches={branches} />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
