import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "The Couture Bridal Glow Playbook | K Privé Salon",
  description:
    "Follow the ultimate K Privé Salon bridal glow timeline featuring glow lab facials, hair couture rehearsals, and concierge touchpoints for runway-worthy radiance.",
  alternates: {
    canonical: "/blog/the-couture-bridal-glow-playbook",
  },
  openGraph: {
    title: "The Couture Bridal Glow Playbook | K Privé Salon",
    description:
      "Discover K Privé Salon's signature bridal glow ritual with curated timelines, glow lab essentials, hair couture notes, and concierge insights.",
    url: "https://kprivesalon.com/blog/the-couture-bridal-glow-playbook",
  },
};

const timeline = [
  {
    title: "8 Weeks Out — Ritual Mapping",
    description:
      "Begin with a concierge consultation to align artists, bridal suites, and travel plans. We map glow lab sessions, keratin couture touchpoints, and bridal trials based on your ceremony schedule.",
  },
  {
    title: "6 Weeks Out — Glow Lab Series",
    description:
      "Launch a trilogy of facials layering dermal exfoliation, LED rejuvenation, and lymphatic sculpting. Expect improved clarity, tone, and calm hydration with every visit.",
  },
  {
    title: "4 Weeks Out — Hair Couture Preview",
    description:
      "Secure your couture cut, colour contouring, and bond therapy. This rehearsal locks in movement, ensures tonal richness, and captures reference imagery for event day.",
  },
  {
    title: "2 Weeks Out — Bridal Trial Day",
    description:
      "Spend a full day inside our bridal suite perfecting ceremony and after-party looks. Accessories, veil placements, and timing cues are choreographed alongside our creative directors.",
  },
  {
    title: "3 Days Out — Reset Ritual",
    description:
      "The final glow lab appointment combines oxygenation, cryo-globes, and scalp detox to keep the canvas luminous without over-stimulating skin.",
  },
];

const essentials = [
  {
    heading: "Glow Lab Protocol",
    points: [
      "Pair clinical-grade actives with sensorial calm—LED domes, botanical compresses, and sculpting wands.",
      "Pause intense resurfacing a week prior; opt for lymphatic drainage, oxygen mists, and hyaluronic hydration.",
      "Hydrate diligently. Our concierge stocks electrolyte infusions and collagen elixirs tailored to your routine.",
    ],
  },
  {
    heading: "Hair Couture Notes",
    points: [
      "Keratin couture smoothing resists humidity; schedule gloss toning two weeks out for luminous depth.",
      "Pack the couture finishing kit: mini serum, humidity shield, couture brush, and silk turban for travel.",
      "Trial every accessory in-suite to balance weight distribution and avoid day-of adjustments.",
    ],
  },
  {
    heading: "Concierge Touches",
    points: [
      "Use our travel desk to coordinate artists across venues or destination weddings.",
      "Reserve adjoining suites for bridal brigades; we customise refreshments, playlists, and calm lighting.",
      "Request photo concierge support to align mirror angles, lighting, and reveal choreography.",
    ],
  },
];

const faqs = [
  {
    question: "Can the entire bridal party get ready together?",
    answer:
      "Absolutely. Gamdevi and Pedder Road salons feature adjoining suites for multi-person glam squads. Share your guest list so we can assign multiple artists and stagger glow lab rituals.",
  },
  {
    question: "Do you service destination weddings?",
    answer:
      "Yes—we travel across India and internationally. Bridal command handles logistics, artist visas, and kit customs with a minimum four-week notice.",
  },
  {
    question: "When should I secure my bookings?",
    answer:
      "Prime weekends are reserved eight to ten weeks in advance. Contact us as soon as your ceremony dates are confirmed for a personalised itinerary.",
  },
];

export default function CoutureBridalGlowPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <article className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto flex max-w-5xl flex-col gap-12">
            <header className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Bridal Atelier Journal</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                The Couture Bridal Glow Playbook
              </h1>
              <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.28em] text-[#b59c7a]">
                <span>By K Privé Concierge</span>
                <span>Updated: November 2025</span>
                <span>Reading Time: 6 mins</span>
              </div>
            </header>

            <section className="space-y-6 text-base leading-7 text-[#5f574f]">
              <p>
                Bridal moments deserve a glow that feels timeless in photographs and luminous in person. This playbook captures our
                choreography—from glow lab appointments and hair couture rehearsals to concierge cues that keep every reveal serene.
              </p>
              <p>
                Use it as your blueprint, then consult the concierge to personalise each step around your celebration, travel plans,
                and inner-circle schedule.
              </p>
            </section>

            <section className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Timeline Blueprint</p>
              <div className="grid gap-5 md:grid-cols-2">
                {timeline.map((entry) => (
                  <div
                    key={entry.title}
                    className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                  >
                    <h2 className="text-base font-semibold text-[#1f1a17]">{entry.title}</h2>
                    <p className="mt-3">{entry.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Ritual Essentials</p>
              <div className="grid gap-5 md:grid-cols-3">
                {essentials.map((card) => (
                  <div
                    key={card.heading}
                    className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                  >
                    <h3 className="text-base font-semibold text-[#1f1a17]">{card.heading}</h3>
                    <ul className="mt-4 space-y-3">
                      {card.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#c19a4a]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Insights</p>
              <div className="space-y-4 text-base leading-7 text-[#5f574f]">
                <p>
                  Share accommodation details early so we can route artists efficiently and pre-set glow lab kits at your hotel or
                  celebration suite. For multi-city weddings, we align travel buffers and duplicate kits to maintain consistency.
                </p>
                <p>
                  If you are planning a reveal or pre-function shoot, request a dry run with our photo concierge. They position
                  lighting and mirror angles to ensure every candid sparkles.
                </p>
              </div>
            </section>

            <section className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">FAQs</p>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                  >
                    <p className="font-semibold text-[#1f1a17]">{faq.question}</p>
                    <p className="mt-3">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[32px] border border-[#f1e4cf] bg-white/85 p-8 text-sm leading-6 text-[#5f574f] shadow-[0_22px_58px_rgba(31,26,23,0.12)]">
              <h2 className="text-base font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Ready to craft your couture glow?</h2>
              <p className="mt-3">
                Whatsapp or call the concierge with your celebration dates, destinations, and inspiration moodboard. We will send a
                personalised ritual calendar within 24 hours.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Book Bridal Consultation
                </Link>
                <Link
                  href="tel:+919136126644"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-5 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Call Concierge
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
