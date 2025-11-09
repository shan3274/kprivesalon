import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { branches, contactChannels, navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Our Branches | K Privé Salon Destinations Across South Mumbai",
  description:
    "Discover every K Privé Salon destination across South Mumbai. Explore couture salons, private suites, and concierge contact details to reserve your visit.",
  alternates: {
    canonical: "/our-branches",
  },
  openGraph: {
    title: "Our Branches | K Privé Salon Destinations Across South Mumbai",
    description:
      "Immerse yourself in K Privé Salon's luxury network—from Gamdevi to Pedder Road—with private suites, concierge arrivals, and signature rituals.",
    url: "https://kprivesalon.com/our-branches",
  },
};

const conciergeContacts = contactChannels.filter((channel) => channel.href.startsWith("tel"));

const arrivalNotes = [
  {
    title: "Private Lounges",
    description: "Every destination features discreet waiting lounges, aroma teas, and curated playlists to ease you in.",
  },
  {
    title: "Suite Readiness",
    description: "Concierge prepares your suite 15 minutes before arrival with custom lighting, refreshments, and tools ready.",
  },
  {
    title: "Travel Support",
    description: "Need valet or car service? Let us know while booking and we will coordinate seamless drop-offs and parking.",
  },
];

const experienceHighlights = [
  {
    title: "Artistry Calendar",
    description: "Stylist availability differs by location. Share your preferred artist or service and we will route you accordingly.",
  },
  {
    title: "Group Celebrations",
    description: "Planning a bridal brigade or squad ritual? Gamdevi and Pedder Road salons feature adjoining suites for groups.",
  },
  {
    title: "Late Evenings",
    description: "Select branches extend hours for red carpet and bridal finishings. Concierge confirms after-hours slots on request.",
  },
];

export default function OurBranchesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:items-start">
            <div className="space-y-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Our Destinations</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Six couture salons choreographing calm across South Mumbai.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Each K Privé destination blends private suites, glow labs, and concierge touchpoints to create restorative rituals.
                Select your preferred neighbourhood below or speak with our team to curate the ideal address for your celebration.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Share your service focus, artist preference, and timeline. We will align the perfect salon, suite, and specialist for
                your itinerary.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Book A Visit
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Connect With Concierge
                </Link>
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-[#f3e2c8]/70 bg-white/85 p-8 shadow-[0_22px_58px_rgba(31,26,23,0.12)]">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Hotlines</p>
                <p className="text-sm leading-6 text-[#5f574f]">
                  Call any location directly or message our central concierge for availability, artist pairings, and valet support.
                </p>
              </div>
              <div className="grid gap-3">
                {conciergeContacts.map((channel) => (
                  <Link
                    key={channel.label}
                    href={channel.href}
                    className="flex items-center justify-between rounded-2xl border border-[#f1e4cf] bg-white/90 px-5 py-3 text-sm text-[#1f1a17] transition hover:border-[#c19a4a]"
                  >
                    <span className="font-medium">{channel.label}</span>
                    <span className="text-[#5f574f]">{channel.value}</span>
                  </Link>
                ))}
              </div>
              <div className="rounded-3xl bg-[#fdf8ef] p-6 text-sm leading-6 text-[#5f574f]">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">Weekday Privileges</p>
                <p className="mt-3">
                  Weekday visits before 2 PM unlock complimentary scalp detox or hand hydration upgrades. Ask concierge while
                  reserving.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Arrival Rituals</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">What to expect when you arrive.</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[#6f655c]">
                Your concierge will share exact directions, parking cues, and suite details once your booking is confirmed.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {arrivalNotes.map((note) => (
                <div
                  key={note.title}
                  className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{note.title}</p>
                  <p className="mt-3">{note.description}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {experienceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{item.title}</p>
                  <p className="mt-3">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <BranchesSection branches={branches} />

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Want us to recommend the perfect salon?</h2>
            <p className="mt-4 text-sm leading-6 text-[#5f574f]">
              Share your occasion, preferred timeline, and any artist you love. We will coordinate the ideal branch, suite, and
              concierge touches within minutes.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
              >
                Plan My Visit
              </Link>
              <Link
                href="tel:+919136126644"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Call Concierge
              </Link>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#b59c7a]">Gamdevi • Pedder Road • PDP Garden • Petit Hall • Agripada</p>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
