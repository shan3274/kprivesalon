import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Rate Card | K Privé Salon Signature Pricing",
  description:
    "Browse K Privé Salon's signature rate card across hair couture, glow lab skincare, bridal artistry, nail couture, and concierge upgrades.",
  alternates: { canonical: "/rate-card" },
  openGraph: {
    title: "Rate Card | K Privé Salon Signature Pricing",
    description:
      "Explore transparent pricing for K Privé Salon services, including hair couture, glow lab rituals, bridal command suites, and luxury add-ons.",
    url: "https://kprivesalon.com/rate-card",
  },
};

/* ---------------- DATA (UNCHANGED) ---------------- */

const rateSuites = [
  {
    category: "Hair Couture",
    lead: "Precision colour contouring, keratin smoothing, and couture cutting guided by our creative directors.",
    entries: [
      { name: "Signature Haircut & Finish", price: "₹2,900+", duration: "60 mins", note: "Creative Director upgrade +₹1,200" },
      { name: "Global Colour + Gloss", price: "₹6,500+", duration: "2 hrs", note: "Includes bond therapy" },
      { name: "Keratin Couture Smoothing", price: "₹10,500+", duration: "2.5 hrs", note: "Add gloss contour +₹2,800" },
      { name: "Event Styling & Blowdry", price: "₹2,400+", duration: "75 mins", note: "On-location glam available" },
    ],
  },
  {
    category: "Glow Lab Skincare",
    lead: "Clinical-grade facials layered with lymphatic sculpting and sensorial calm inside our glow suites.",
    entries: [
      { name: "Signature Glow Facial", price: "₹5,200", duration: "75 mins", note: "LED enhancement included" },
      { name: "Hydra-Infusion Therapy", price: "₹6,500", duration: "90 mins", note: "Custom ampoules" },
      { name: "Dermal Reset Peels", price: "₹4,800", duration: "60 mins", note: "Series pricing on request" },
      { name: "Bridal Glow Ritual", price: "₹7,800", duration: "105 mins", note: "Includes sculpt massage" },
    ],
  },
  {
    category: "Bridal Command",
    lead: "Private suites, travel-ready glam squads, and couture finishing for every ceremony moment.",
    entries: [
      { name: "Bridal Trial Day", price: "₹8,500", duration: "Half day", note: "Hair + makeup with creative director" },
      { name: "Wedding Day Artistry", price: "₹28,000", duration: "Full day", note: "Includes changeover look" },
      { name: "Destination Glam Squad", price: "On request", duration: "Multi-day", note: "Travel & concierge planning" },
      { name: "Pre-Bridal Ritual Sequence", price: "₹19,500", duration: "3 sessions", note: "Glow lab + hair couture + nails" },
    ],
  },
  {
    category: "Nail & PMU Couture",
    lead: "Japanese gel artistry, luxury pedicures, and hyper-realistic PMU for long-lasting definition.",
    entries: [
      { name: "Japanese Gel Manicure", price: "₹2,800", duration: "75 mins", note: "Chrome or velvet upgrade +₹600" },
      { name: "Luxury Spa Pedicure", price: "₹2,400", duration: "70 mins", note: "Paraffin add-on +₹500" },
      { name: "PMU Brows / Lip Blush", price: "₹22,000", duration: "2 sessions", note: "Includes refinement visit" },
      { name: "10-Day Concierge Touch-Up", price: "Complimentary", duration: "30 mins", note: "For Privé members & referrals" },
    ],
  },
];

const conciergeAddOns = [
  { label: "Bond Therapy Upgrade", value: "₹1,900" },
  { label: "Scalp Detox Prelude", value: "₹1,400" },
  { label: "LED Dome Enhancement", value: "₹1,200" },
  { label: "Express Bridal Changeover", value: "₹6,500" },
  { label: "At-Home Concierge Visit", value: "₹2,500 travel retainer" },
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

/* ---------------- PAGE ---------------- */

export default function RateCardPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)] overflow-hidden">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* INTRO */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Transparent Luxury</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
                Signature pricing designed for every celebration.
              </h1>
              <p className="text-base leading-7 text-[var(--ink-soft)]">
                Every service pairs couture artistry with concierge precision.
                Review starting tariffs below and curate your personalised itinerary.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  href="/book-a-visit"
                  className="rounded-full bg-[var(--gold)] px-6 py-3
                    text-sm font-semibold text-black hover:opacity-90">
                  Book A Visit
                </Link>
                <Link
                  href="https://kprivesalon.com/rate-card/"
                  target="_blank"
                  className="rounded-full border border-[var(--border)]
                    px-6 py-3 text-sm font-semibold text-[var(--ink)]
                    hover:border-[var(--gold)] hover:text-[var(--gold)]">
                  Download Full Rate Card ↗
                </Link>
              </div>
            </div>

            <div className="rounded-3xl bg-[var(--surface)]
              ring-1 ring-black/5 dark:ring-white/10
              p-8 shadow-[0_22px_58px_rgba(0,0,0,0.15)]">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Concierge Spotlight
              </p>
              <p className="mt-4 text-sm leading-6 text-[var(--ink-soft)]">
                Group bookings of three or more services unlock tiered savings
                plus complimentary weekday scalp detox.
              </p>
            </div>
          </div>
        </section>

        {/* RATE SUITES */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-16">
            {rateSuites.map((suite) => (
              <div key={suite.category} className="space-y-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">{suite.category}</p>
                  <h2 className="font-display mt-2 text-3xl sm:text-4xl">
                    Signature selections
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm text-[var(--ink-soft)]">
                    {suite.lead}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {suite.entries.map((entry) => (
                    <div
                      key={entry.name}
                      className="rounded-3xl bg-[var(--surface)]
                        ring-1 ring-black/5 dark:ring-white/10
                        p-6 shadow-[0_18px_46px_rgba(0,0,0,0.12)]">
                      <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                        {entry.duration}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold">{entry.name}</h3>
                      <p className="mt-1 text-sm text-[var(--ink-soft)]">{entry.note}</p>
                      <p className="mt-4 text-sm font-semibold">{entry.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ADD-ONS & MEMBERSHIP */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Concierge Add-Ons</p>
              <h2 className="font-display text-3xl sm:text-4xl">
                Elevate every ritual
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {conciergeAddOns.map((addOn) => (
                  <div
                    key={addOn.label}
                    className="flex justify-between rounded-2xl
                      bg-[var(--surface)]
                      ring-1 ring-black/5 dark:ring-white/10
                      px-5 py-4 text-sm">
                    <span>{addOn.label}</span>
                    <span className="font-medium">{addOn.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[var(--surface)]
              ring-1 ring-black/5 dark:ring-white/10
              p-8 shadow-[0_20px_52px_rgba(0,0,0,0.14)]">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Membership Privileges
              </p>
              <h3 className="mt-2 font-display text-2xl">
                Privé member benefits
              </h3>

              <div className="mt-5 space-y-4">
                {membershipPrivileges.map((perk) => (
                  <div key={perk.title}
                    className="rounded-2xl bg-[var(--surface-soft)] p-5 text-sm">
                    <p className="font-semibold">{perk.title}</p>
                    <p className="mt-2 text-[var(--ink-soft)]">
                      {perk.description}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-full bg-[var(--gold)]
                  px-6 py-3 text-sm font-semibold text-black hover:opacity-90">
                Request Membership
              </Link>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24 text-center">
          <h2 className="font-display text-3xl sm:text-4xl">
            Ready to design your itinerary?
          </h2>
          <p className="mt-4 text-sm text-[var(--ink-soft)] max-w-xl mx-auto">
            Share your preferred services, artist level, and destination.
            Our concierge responds within business hours.
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/book-a-visit"
              className="rounded-full bg-[var(--gold)]
                px-6 py-3 text-sm font-semibold text-black hover:opacity-90">
              Book A Visit
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[var(--border)]
                px-6 py-3 text-sm font-semibold text-[var(--ink)]
                hover:border-[var(--gold)] hover:text-[var(--gold)]">
              Talk To Concierge
            </Link>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
