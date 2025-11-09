import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Rate Card | K Privé Salon Signature Pricing",
  description:
    "Browse K Privé Salon's signature rate card across hair couture, glow lab skincare, bridal artistry, nail couture, and concierge upgrades.",
  alternates: {
    canonical: "/rate-card",
  },
  openGraph: {
    title: "Rate Card | K Privé Salon Signature Pricing",
    description:
      "Explore transparent pricing for K Privé Salon services, including hair couture, glow lab rituals, bridal command suites, and luxury add-ons.",
    url: "https://kprivesalon.com/rate-card",
  },
};

const rateSuites = [
  {
    category: "Hair Couture",
    lead: "Precision colour contouring, keratin smoothing, and couture cutting guided by our creative directors.",
    entries: [
      {
        name: "Signature Haircut & Finish",
        price: "₹2,900+",
        duration: "60 mins",
        note: "Creative Director upgrade +₹1,200",
      },
      {
        name: "Global Colour + Gloss",
        price: "₹6,500+",
        duration: "2 hrs",
        note: "Includes bond therapy",
      },
      {
        name: "Keratin Couture Smoothing",
        price: "₹10,500+",
        duration: "2.5 hrs",
        note: "Add gloss contour +₹2,800",
      },
      {
        name: "Event Styling & Blowdry",
        price: "₹2,400+",
        duration: "75 mins",
        note: "On-location glam available",
      },
    ],
  },
  {
    category: "Glow Lab Skincare",
    lead: "Clinical-grade facials layered with lymphatic sculpting and sensorial calm inside our glow suites.",
    entries: [
      {
        name: "Signature Glow Facial",
        price: "₹5,200",
        duration: "75 mins",
        note: "LED enhancement included",
      },
      {
        name: "Hydra-Infusion Therapy",
        price: "₹6,500",
        duration: "90 mins",
        note: "Custom ampoules",
      },
      {
        name: "Dermal Reset Peels",
        price: "₹4,800",
        duration: "60 mins",
        note: "Series pricing on request",
      },
      {
        name: "Bridal Glow Ritual",
        price: "₹7,800",
        duration: "105 mins",
        note: "Includes sculpt massage",
      },
    ],
  },
  {
    category: "Bridal Command",
    lead: "Private suites, travel-ready glam squads, and couture finishing for every ceremony moment.",
    entries: [
      {
        name: "Bridal Trial Day",
        price: "₹8,500",
        duration: "Half day",
        note: "Hair + makeup with creative director",
      },
      {
        name: "Wedding Day Artistry",
        price: "₹28,000",
        duration: "Full day",
        note: "Includes changeover look",
      },
      {
        name: "Destination Glam Squad",
        price: "On request",
        duration: "Multi-day",
        note: "Travel & concierge planning",
      },
      {
        name: "Pre-Bridal Ritual Sequence",
        price: "₹19,500",
        duration: "3 sessions",
        note: "Glow lab + hair couture + nails",
      },
    ],
  },
  {
    category: "Nail & PMU Couture",
    lead: "Japanese gel artistry, luxury pedicures, and hyper-realistic PMU for long-lasting definition.",
    entries: [
      {
        name: "Japanese Gel Manicure",
        price: "₹2,800",
        duration: "75 mins",
        note: "Chrome or velvet upgrade +₹600",
      },
      {
        name: "Luxury Spa Pedicure",
        price: "₹2,400",
        duration: "70 mins",
        note: "Paraffin add-on +₹500",
      },
      {
        name: "PMU Brows / Lip Blush",
        price: "₹22,000",
        duration: "2 sessions",
        note: "Includes refinement visit",
      },
      {
        name: "10-Day Concierge Touch-Up",
        price: "Complimentary",
        duration: "30 mins",
        note: "For Privé members & referrals",
      },
    ],
  },
];

const conciergeAddOns = [
  {
    label: "Bond Therapy Upgrade",
    value: "₹1,900",
  },
  {
    label: "Scalp Detox Prelude",
    value: "₹1,400",
  },
  {
    label: "LED Dome Enhancement",
    value: "₹1,200",
  },
  {
    label: "Express Bridal Changeover",
    value: "₹6,500",
  },
  {
    label: "At-Home Concierge Visit",
    value: "₹2,500 travel retainer",
  },
];

const membershipPrivileges = [
  {
    title: "Privé Inner Circle",
    description: "Priority bookings, complimentary touch-ups within 7 days, and exclusive access to launch previews.",
  },
  {
    title: "Glow Lab Passport",
    description: "Lock in 4 facial rituals at preferential pricing with lymphatic sculpting upgrades on every visit.",
  },
  {
    title: "Bridal Command Suite Access",
    description: "Dedicated planning concierge, itinerary choreography, and complimentary rehearsal slot in the suite.",
  },
];

export default function RateCardPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <div className="space-y-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Transparent Luxury</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Explore our signature rate card crafted for every celebration.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Every service pairs couture artistry with concierge precision. Review starting tariffs below, then speak with our
                team to choreograph a personalised itinerary across hair, skin, bridal, nails, and PMU.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Prices vary by artist level, length, and customisation. Your concierge will confirm an exact quote during the
                consultation and secure your preferred destination.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Book A Visit
                </Link>
                <Link
                  href="https://kprivesalon.com/rate-card/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Download Full Rate Card ↗
                </Link>
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-[#f3e2c8]/70 bg-white/80 p-8 shadow-[0_22px_58px_rgba(31,26,23,0.12)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Spotlight</p>
                <p className="mt-3 text-lg leading-7 text-[#5f574f]">
                  Group bookings of three or more services unlock tiered savings up to 40% plus a complimentary scalp detox during
                  weekday slots.
                </p>
              </div>
              <div className="rounded-3xl bg-[#fdf8ef] p-6 text-sm text-[#5f574f]">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">Need a bespoke quote?</p>
                <p className="mt-3 leading-6">
                  Whatsapp our concierge on <span className="font-semibold text-[#c19a4a]">+91 91361 26644</span> with your occasion,
                  preferred destination, and guest count. We respond within business hours with tailored options.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-14">
            {rateSuites.map((suite) => (
              <div key={suite.category} className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{suite.category}</p>
                    <h2 className="font-display mt-2 text-3xl text-[#1f1a17] sm:text-4xl">Signature selections</h2>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-[#6f655c]">{suite.lead}</p>
                  </div>
                  <Link
                    href="/book-a-visit"
                    className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-5 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                  >
                    Reserve Now
                  </Link>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {suite.entries.map((entry) => (
                    <div
                      key={entry.name}
                      className="flex flex-col justify-between rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                    >
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{entry.duration}</p>
                        <h3 className="text-lg font-semibold text-[#1f1a17]">{entry.name}</h3>
                        <p className="text-sm leading-6 text-[#5f574f]">{entry.note}</p>
                      </div>
                      <p className="mt-5 text-sm font-semibold text-[#1f1a17]">{entry.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl gap-8 space-y-10 lg:grid lg:grid-cols-[1.1fr,0.9fr] lg:items-start lg:space-y-0">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Add-Ons</p>
              <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Elevate every ritual</h2>
              <p className="text-sm leading-6 text-[#6f655c]">
                Customise your appointment with sensory upgrades or at-home concierge visits. Add-ons can be reserved in advance or
                arranged on arrival, subject to availability.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {conciergeAddOns.map((addOn) => (
                  <div
                    key={addOn.label}
                    className="flex items-center justify-between rounded-2xl border border-[#f1e4cf] bg-white/85 px-5 py-4 text-sm text-[#5f574f]"
                  >
                    <span>{addOn.label}</span>
                    <span className="text-[#1f1a17]">{addOn.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-[#f1e4cf] bg-white/85 p-8 shadow-[0_20px_52px_rgba(31,26,23,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Membership Privileges</p>
              <h3 className="font-display text-2xl text-[#1f1a17]">Privé member benefits</h3>
              <div className="space-y-4">
                {membershipPrivileges.map((perk) => (
                  <div key={perk.title} className="rounded-2xl bg-[#fdf8ef] p-5 text-sm leading-6 text-[#5f574f]">
                    <p className="font-semibold text-[#1f1a17]">{perk.title}</p>
                    <p className="mt-2">{perk.description}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-5 py-2 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
              >
                Request Membership
              </Link>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Ready to design your itinerary?</h2>
            <p className="mt-4 text-sm leading-6 text-[#5f574f]">
              Share your preferred services, artist level, and destination. Our concierge responds within business hours with
              tailored availability and finishing touches that match your schedule.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
              >
                Book A Visit
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Talk To Concierge
              </Link>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#b59c7a]">
              Taxes additional • Final pricing confirmed after consultation
            </p>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
