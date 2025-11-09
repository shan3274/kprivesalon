import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OffersSection } from "@/components/sections/OffersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import {
  navLinks,
  quickLinks,
  services,
  signatureHighlights,
} from "@/data/home";

export const metadata: Metadata = {
  title: "Services | K Privé Salon Signature Rituals",
  description:
    "Explore the full spectrum of K Privé Salon services—from couture hair and luxury bridal artistry to glow lab skincare and PMU studios.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | K Privé Salon Signature Rituals",
    description:
      "Discover K Privé Salon's tailored services, including hair couture, skincare rituals, nail artistry, bridal suites, and clinical PMU in Mumbai.",
    url: "https://kprivesalon.com/services",
  },
};

const ritualSpotlights = [
  {
    title: "Hair Couture",
    description:
      "Editorial colour contouring, keratin glossing, and bespoke cutting guided by our creative directors.",
    tag: "Hair Lab",
    media: {
      type: "video" as const,
      src: "https://www.pexels.com/download/video/3997173/",
      poster: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
  },
  {
    title: "Glow Lab",
    description:
      "Clinical facials, lymphatic sculpting, and dermal therapies layered with sensorial calm.",
    tag: "Skin Studio",
    media: {
      type: "image" as const,
      src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
  },
  {
    title: "Privé Nails",
    description:
      "Japanese gel artistry, signature chrome finishes, and immaculate hand detailing.",
    tag: "Nail Atelier",
    media: {
      type: "image" as const,
      src: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
  },
  {
    title: "Bridal Command",
    description:
      "Private suites, travel-ready glam teams, and aisle-to-after-party looks for multi-day celebrations.",
    tag: "Bridal",
    media: {
      type: "video" as const,
      src: "https://www.pexels.com/download/video/3997030/",
      poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
  },
];

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr,0.95fr] lg:items-start">
            <div className="space-y-7 lg:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Signature Services</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Immersive rituals tailored to your every celebration.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                From coiffed couture blowouts to glow lab skin therapies and bespoke bridal suites, each service is curated by
                specialists who balance technique with hospitality.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Select your focus area below or connect with our concierge to choreograph a multi-service itinerary designed for
                your timeline and milestones.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Reserve A Ritual
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Speak To Concierge
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {signatureHighlights.map((highlight) => (
                  <Link
                    key={highlight.title}
                    href={highlight.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-3xl border border-[#f1e4cf] bg-[#fdf8ef] p-5 text-sm text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)] transition hover:-translate-y-1 hover:border-[#c19a4a] hover:text-[#c19a4a]"
                  >
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">
                      {highlight.tag ?? "Spotlight"}
                    </span>
                    <span className="mt-3 block text-base font-semibold text-[#1f1a17]">{highlight.title}</span>
                    <span className="mt-2 block text-sm leading-6">{highlight.description}</span>
                    <span className="mt-4 inline-flex text-sm font-medium">
                      Discover More
                      <span className="ml-2">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {ritualSpotlights.map((ritual) => (
                <div
                  key={ritual.title}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#f3e2c8]/70 bg-white/85 shadow-[0_20px_48px_rgba(31,26,23,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_68px_rgba(31,26,23,0.16)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {ritual.media.type === "image" ? (
                      <Image
                        src={ritual.media.src}
                        alt={ritual.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                        priority={ritual.title === "Hair Couture"}
                      />
                    ) : (
                      <video
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        src={ritual.media.src}
                        poster={ritual.media.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/60" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-white/70">{ritual.tag}</p>
                      <p className="mt-2 text-base leading-snug">{ritual.title}</p>
                    </div>
                  </div>
                    <div className="flex flex-1 flex-col justify-between space-y-4 p-5 text-sm leading-6 text-[#5f574f]">
                    <p>{ritual.description}</p>
                    <div>
                      <Link
                        href="/book-a-visit"
                        className="inline-flex items-center text-sm font-semibold text-[#c19a4a] transition hover:text-[#a98140]"
                      >
                        Create Your Itinerary<span className="ml-2 text-base">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection services={services} />
        <OffersSection />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
