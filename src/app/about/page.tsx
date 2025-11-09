import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { branches, navLinks, quickLinks, services } from "@/data/home";

export const metadata: Metadata = {
  title: "About K Privé Salon | Couture Beauty, Bridal & Skin Experts",
  description:
    "Discover the story behind K Privé Salon—Mumbai's couture beauty collective crafting bespoke hair, skin, and bridal rituals since 2018.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About K Privé Salon | Couture Beauty, Bridal & Skin Experts",
    description:
      "Explore the heritage, artistry, and concierge rituals that define K Privé Salon's luxury beauty destinations across Mumbai.",
    url: "https://kprivesalon.com/about",
  },
};

const atelierPillars = [
  {
    title: "Couture Craft",
    description:
      "Global colourists, skincare specialists, and nail artists design rituals that are as technical as they are sensorial.",
  },
  {
    title: "Concierge Rituals",
    description:
      "Each appointment is orchestrated by our concierge team—from private suite readiness to post-care follow-ups.",
  },
  {
    title: "Collective Heritage",
    description:
      "Founded in 2018, K Privé Salon now spans six Mumbai destinations, each celebrating slow luxury and discreet care.",
  },
];

const leadershipSpotlights = [
  {
    name: "Kajal Pujara",
    role: "Founder & Creative Director",
    description:
      "Leads our couture hair and bridal collectives, curating immersive transformations with a signature editorial finish.",
    media: {
      type: "image" as const,
      src: "https://images.pexels.com/photos/331989/pexels-photo-331989.jpeg?auto=compress&cs=tinysrgb&w=1920",
    },
  },
  {
    name: "Concierge Ensemble",
    role: "Guest Experience Command",
    description:
      "From first call to final detail, our concierge navigates schedules, travel support, and multi-day celebrations.",
    media: {
      type: "video" as const,
      src: "https://www.pexels.com/download/video/3997800/",
      poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
  },
  {
    name: "Clinical Allies",
    role: "Skin & PMU Specialists",
    description:
      "Medical-grade partners blend scientific protocols with indulgent lounges to deliver luminous, lasting results.",
    media: {
      type: "image" as const,
      src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
  },
];

const milestoneMoments = [
  {
    year: "2018",
    headline: "First atelier opens in Gamdevi",
    description: "Private suites and couture colour lab introduce South Mumbai to the Privé experience.",
  },
  {
    year: "2019",
    headline: "Bridal command launches",
    description: "Destination-ready artistry and on-location glam squads expand our ceremonial reach.",
  },
  {
    year: "2021",
    headline: "Glow Lab & PMU studios debut",
    description: "Clinical-grade skincare meets sensorial wellness with dermal partners and PMU specialists.",
  },
  {
    year: "2024",
    headline: "Sixth destination unveiled",
    description: "Our collective now spans six Mumbai salons, each tailored to distinct neighbourhood lifestyles.",
  },
];

const heritageStats = [
  { label: "Luxury Salons", value: "6 Destinations" },
  { label: "Artistry Team", value: "38 Specialists" },
  { label: "Established", value: "Since 2018" },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <div className="space-y-7 lg:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Our Story</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                The couture beauty collective redefining luxury rituals in Mumbai.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                K Privé Salon choreographs immersive experiences where artistry and hospitality move in synchrony. Private
                suites, destination bridal ateliers, and glow labs blend editorial technique with restorative calm.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Our global specialists and concierge team tailor every detail—from colour contouring and clinical skincare to
                aftercare gifting—so each visit feels like a signature celebration.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heritageStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef] p-5 text-center shadow-[0_16px_38px_rgba(31,26,23,0.1)]"
                  >
                    <p className="text-xs uppercase tracking-[0.28em] text-[#b59c7a]">{stat.label}</p>
                    <p className="mt-2 text-sm font-semibold text-[#1f1a17]">{stat.value}</p>
                  </div>
                ))}
              </div>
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

            <div className="relative flex flex-col gap-6 lg:pl-8">
              <div className="relative overflow-hidden rounded-[36px] shadow-[0_32px_86px_rgba(31,26,23,0.16)] ring-1 ring-[#f3e2c8]/70">
                <video
                  className="h-full w-full object-cover"
                  src="https://www.pexels.com/download/video/3997198/"
                  poster="https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1"
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/45 to-black/75" />
                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/70">Inside Privé</p>
                  <p className="mt-2 text-lg leading-snug">
                    Couture finishing rooms host bridal artistry, scalp-to-skin rituals, and cinematic reveal moments.
                  </p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_22px_60px_rgba(31,26,23,0.14)] ring-1 ring-[#f3e2c8]/70">
                  <Image
                    src="https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1"
                    alt="Signature glow facial ritual"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/35 via-black/15 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/70">Glow Lab</p>
                    <p className="mt-2 text-sm leading-6">Clinical facials layered with sensorial wellness therapies.</p>
                  </div>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_22px_60px_rgba(31,26,23,0.14)] ring-1 ring-[#f3e2c8]/70">
                  <Image
                    src="https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1"
                    alt="Bridal artistry session"
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/35 via-black/15 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs uppercase tracking-[0.28em] text-white/70">Bridal Atelier</p>
                    <p className="mt-2 text-sm leading-6">Dedicated suites and teams for multi-day celebrations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-12 sm:space-y-16">
            <div className="grid gap-8 lg:grid-cols-[0.85fr,1.15fr] lg:items-center">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Atelier Pillars</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">
                  Three guiding principles shape every Privé journey.
                </h2>
                <p className="text-sm leading-6 text-[#6f655c]">
                  Each touchpoint is intentional—from curated lighting and aroma therapy to the artistry that unfolds inside our
                  glow labs, nail couture bars, and bridal ateliers.
                </p>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {atelierPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef] p-6 shadow-[0_18px_44px_rgba(31,26,23,0.1)]"
                  >
                    <h3 className="text-lg font-semibold text-[#1f1a17]">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#5f574f]">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {leadershipSpotlights.map((spotlight) => (
                <div
                  key={spotlight.name}
                  className="group overflow-hidden rounded-3xl border border-[#f1e4cf] bg-white/80 shadow-[0_18px_52px_rgba(31,26,23,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(31,26,23,0.14)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {spotlight.media.type === "image" ? (
                      <Image
                        src={spotlight.media.src}
                        alt={spotlight.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                      />
                    ) : (
                      <video
                        className="h-full w-full object-cover"
                        src={spotlight.media.src}
                        poster={spotlight.media.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/50" />
                  </div>
                  <div className="space-y-3 p-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#c19a4a]">{spotlight.role}</p>
                    <h3 className="text-lg font-semibold text-[#1f1a17]">{spotlight.name}</h3>
                    <p className="text-sm leading-6 text-[#5f574f]">{spotlight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Milestones of the Privé Collective</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#6f655c]">
              A timeline of how we expanded from a single couture salon into a multi-destination beauty collective celebrated
              across South Mumbai.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {milestoneMoments.map((milestone) => (
                <div
                  key={milestone.year}
                  className="rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef] p-6 shadow-[0_16px_36px_rgba(31,26,23,0.09)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c19a4a]">{milestone.year}</p>
                  <h3 className="mt-3 text-lg font-semibold text-[#1f1a17]">{milestone.headline}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f574f]">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection services={services} />
        <OffersSection />
        <BranchesSection branches={branches} />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
