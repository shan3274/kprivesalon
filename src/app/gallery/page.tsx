import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Gallery | K Privé Salon Visual Lookbook",
  description:
    "Step inside the K Privé Salon gallery featuring couture hair transformations, glow lab rituals, and bridal artistry captured across our Mumbai destinations.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery | K Privé Salon Visual Lookbook",
    description:
      "Browse cinematic imagery and reels from K Privé Salon's couture hair, skin, nail, and bridal experiences.",
    url: "https://kprivesalon.com/gallery",
  },
};

type MosaicMediaItem =
  | {
      type: "image";
      src: string;
      alt: string;
      label: string;
      copy: string;
      className: string;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      label: string;
      copy: string;
      className: string;
    };

const mosaicMedia: MosaicMediaItem[] = [
  {
    type: "image" as const,
    src: "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    alt: "Glow facial ritual with luminous lighting",
    label: "Glow Lab Ritual",
    copy: "Oxygenating facials layered with LED rejuvenation.",
    className: "sm:col-span-3 lg:col-span-2 aspect-[4/5]",
  },
  {
    type: "video" as const,
    src: "https://www.pexels.com/download/video/3997173/",
    poster: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    label: "Hair Couture",
    copy: "Contour colouring and glass-like keratin finishing.",
    className: "sm:col-span-3 lg:col-span-2 aspect-[3/4]",
  },
  {
    type: "image" as const,
    src: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    alt: "Bridal artist styling a bride",
    label: "Bridal Command",
    copy: "Destination-ready suites with private glam teams.",
    className: "sm:col-span-3 lg:col-span-2 aspect-[4/3]",
  },
  {
    type: "video" as const,
    src: "https://www.pexels.com/download/video/3997800/",
    poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    label: "Concierge Moments",
    copy: "Signature welcome service and bespoke refreshments.",
    className: "sm:col-span-3 lg:col-span-3 aspect-square",
  },
  {
    type: "image" as const,
    src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    alt: "Serene spa interior",
    label: "Private Suites",
    copy: "Ambient lighting, aroma therapy, and curated soundscapes.",
    className: "sm:col-span-3 lg:col-span-2 aspect-[5/6]",
  },
  {
    type: "video" as const,
    src: "https://www.pexels.com/download/video/3997183/",
    poster: "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    label: "Nail Atelier",
    copy: "Japanese gel artistry with chrome finishes.",
    className: "sm:col-span-3 lg:col-span-3 aspect-[16/9]",
  },
];

const reelClips = [
  {
    src: "https://www.pexels.com/download/video/3997030/",
    poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    title: "Bridal Reveal",
  },
  {
    src: "https://www.pexels.com/download/video/3996971/",
    poster: "https://images.pexels.com/photos/331989/pexels-photo-331989.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    title: "Texture Therapy",
  },
  {
    src: "https://www.pexels.com/download/video/3996980/",
    poster: "https://images.pexels.com/photos/1654834/pexels-photo-1654834.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    title: "Glow Lab Cinematics",
  },
  {
    src: "https://www.pexels.com/download/video/3997802/",
    poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    title: "Concierge In Motion",
  },
];

type BehindSceneItem =
  | {
      type: "video";
      src: string;
      poster: string;
      headline: string;
      description: string;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      headline: string;
      description: string;
    };

const behindScenes: BehindSceneItem[] = [
  {
    type: "video" as const,
    src: "https://www.pexels.com/download/video/3996963/",
    poster: "https://images.pexels.com/photos/3993293/pexels-photo-3993293.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    headline: "Colour Lab Craft",
    description:
      "Precision toning and bond-building therapy in our colour command studio for glass-like shine.",
  },
  {
    type: "image" as const,
    src: "https://images.pexels.com/photos/1319462/pexels-photo-1319462.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    alt: "Luxurious salon lounge",
    headline: "Salon Lounges",
    description:
      "Sculpted interiors, curated scent trails, and dedicated hosts create a calm runway-ready environment.",
  },
];

export default function GalleryPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-10 sm:gap-12 lg:grid-cols-[1.05fr,0.95fr] lg:items-start lg:px-8 xl:px-10">
            <div className="space-y-7 lg:pr-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Lookbook</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                A cinematic journal of Privé artistry.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Wander through glow rituals, couture hair finishing, and bridal command suites captured across our Mumbai
                destinations. Each frame reveals the choreography between our specialists and concierge team.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                Hover, pause, and explore. When you are ready to design your own transformation, our concierge awaits.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Book A Visit
                </Link>
                <Link
                  href="https://www.instagram.com/kprivesalon/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Follow On Instagram ↗
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-6">
              {mosaicMedia.map((item) => (
                <div
                  key={item.label}
                  className={`group relative overflow-hidden rounded-[32px] border border-[#f3e2c8]/70 bg-black/80 shadow-[0_24px_64px_rgba(31,26,23,0.14)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_72px_rgba(31,26,23,0.2)] ${item.className}`}
                >
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1280px) 360px, (min-width: 768px) 40vw, 90vw"
                      priority={item.label === "Glow Lab Ritual"}
                    />
                  ) : (
                    <video
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      src={item.src}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/45 to-black/75" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">{item.label}</p>
                    <p className="mt-2 text-sm leading-6">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10 lg:space-y-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Privé Reels</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Flip through moving moments</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f655c]">
                  Swipe sideways to preview cinematic snippets from our colour lab, glow suites, and bridal ateliers. Each reel is
                  a glimpse of the calm choreography inside K Privé.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-8 overflow-x-auto pb-2">
              <div className="flex gap-4 pr-3 sm:gap-5 sm:pr-4">
                {reelClips.map((clip) => (
                  <div
                    key={clip.title}
                    className="group relative w-56 flex-shrink-0 overflow-hidden rounded-[28px] border border-[#f3e2c8]/70 bg-black/80 shadow-[0_18px_52px_rgba(31,26,23,0.14)] sm:w-64"
                  >
                    <video
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      src={clip.src}
                      poster={clip.poster}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/45 to-black/75" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">{clip.title}</p>
                      <p className="mt-2 text-sm font-medium">Press play for 15 seconds of calm.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-10 sm:gap-12 lg:grid-cols-[1fr,1fr] lg:items-center">
            {behindScenes.map((item) => (
              <div
                key={item.headline}
                className="group relative overflow-hidden rounded-[32px] border border-[#f3e2c8]/70 bg-black/80 shadow-[0_24px_64px_rgba(31,26,23,0.14)]"
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1280px) 540px, (min-width: 768px) 50vw, 100vw"
                  />
                ) : (
                  <video
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    src={item.src}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/45 to-black/80" />
                <div className="absolute bottom-7 left-7 right-7 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">{item.headline}</p>
                  <p className="mt-2 text-sm leading-6">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Ready to craft your own story?</h2>
            <p className="mt-4 text-sm leading-6 text-[#5f574f]">
              Share your vision with our concierge and we will choreograph the artists, suites, and rituals for an unforgettable
              reveal.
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
                Contact Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
