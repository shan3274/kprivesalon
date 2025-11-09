import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OffersSection } from "@/components/sections/OffersSection";
import { navLinks, quickLinks, signatureHighlights } from "@/data/home";

export const metadata: Metadata = {
  title: "Offers | K Privé Salon Seasonal Indulgences",
  description:
    "Unlock exclusive K Privé Salon offers featuring bridal command suites, glow lab memberships, and concierge-only indulgences across Mumbai.",
  alternates: {
    canonical: "/offers",
  },
  openGraph: {
    title: "Offers | K Privé Salon Seasonal Indulgences",
    description:
      "Explore current K Privé Salon offers—from couture bridal packages to glow lab memberships crafted for our inner circle.",
    url: "https://kprivesalon.com/offers",
  },
};

const offerCards = [
  {
    title: "Glow Lab Luminosity Pack",
    description: "Four bespoke facials with LED enhancement and lymphatic sculpting to maintain a year-round runway glow.",
    discount: "Save 20%",
    services: ["4 × Glow Lab facials", "LED rejuvenation add-on", "Lymphatic sculpt massage"],
    validity: "Valid through 31 Dec 2025",
    href: "https://kprivesalon.com/offers/",
  },
  {
    title: "Bridal Command Suite",
    description: "Aisle-to-after-party artistry with concierge-managed schedule and couture suite access for your celebrations.",
    discount: "Complimentary Trial Day",
    services: ["2 bridal look trials", "On-location glam squad", "Suite concierge with refreshments"],
    validity: "Book 90 days in advance",
    href: "https://kprivesalon.com/bridal-services/",
  },
  {
    title: "Keratin Couture Duo",
    description: "Bond-building keratin smoothing paired with gloss toning and take-home care to seal luminous shine.",
    discount: "Save ₹4,000",
    services: ["Keratin couture session", "Gloss contour toning", "Take-home care kit"],
    validity: "Weekdays only",
    href: "https://kprivesalon.com/hair-care/",
  },
  {
    title: "Privé Nail Artistry",
    description: "Editorial Japanese gel artistry featuring chrome finishes and concierge touch-up within 10 days.",
    discount: "Complimentary Touch-Up",
    services: ["Japanese gel design", "Chrome or velvet finish", "10-day concierge touch-up"],
    validity: "Valid for members and referrals",
    href: "https://kprivesalon.com/nail-art-south-bomaby/",
  },
  {
    title: "Texture & Repair Ritual",
    description: "Strengthen and revitalise with scalp detox, bond therapy, and steam infusion for resilient hair.",
    discount: "Save 15%",
    services: ["Scalp detox therapy", "Bond-building masque", "Steam infusion blowout"],
    validity: "Till 31 Jan 2026",
    href: "https://kprivesalon.com/hair-care/",
  },
  {
    title: "PMU Perfecting Plan",
    description: "Hyper-realistic brows or lip blush with refinement session plus post-care kit for lasting definition.",
    discount: "Bonus Refinement",
    services: ["PMU brow or lip session", "Follow-up refinement", "Medical-grade aftercare kit"],
    validity: "Limited to first 30 bookings",
    href: "https://kprivesalon.com/permanent-makeup-service-pmu/",
  },
];

export default function OffersPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr,1.1fr] lg:items-start">
            <div className="space-y-7 lg:pr-12">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Seasonal Indulgences</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Curated offers tailored to your glow goals.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Discover limited-edition rituals, memberships, and bridal suites designed for our inner circle. Each offer blends
                concierge precision with couture artistry to elevate every milestone.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Reserve directly through our concierge or explore the highlights below before securing your preferred date.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Reserve Offer
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  View Services
                </Link>
              </div>
              <div className="mt-10 grid gap-4 rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef]/70 p-6 text-sm text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">Highlights</p>
                <div className="grid gap-3">
                  {signatureHighlights.map((highlight) => (
                    <Link
                      key={highlight.title}
                      href={highlight.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#f3e2c8]/70 bg-white/70 px-4 py-3 text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                    >
                      <span className="text-sm font-medium">{highlight.title}</span>
                      <span className="text-base">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {offerCards.map((card) => (
                <div
                  key={card.title}
                  className="flex h-full flex-col rounded-[24px] border border-[#f3e2c8]/70 bg-white/85 p-6 shadow-[0_18px_48px_rgba(31,26,23,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_68px_rgba(31,26,23,0.16)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c19a4a]">Privé Offer</p>
                    <span className="inline-flex rounded-full bg-[#f7e8cf] px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#a98140]">
                      {card.discount}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-[#1f1a17]">{card.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[#5f574f]">{card.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[#6f655c]">
                    {card.services.map((service) => (
                      <li key={service} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#c19a4a]" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#b59c7a]">{card.validity}</p>
                  <Link
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center text-sm font-semibold text-[#c19a4a] transition hover:text-[#a98140]"
                  >
                    View Details<span className="ml-2 text-base">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        <OffersSection />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
