import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/data/home";

type ServicesSectionProps = {
  services: ServiceItem[];
};

const mediaMap: Record<string, { type: "image" | "video"; src: string; poster?: string }>
  = {
    "Hair Couture": {
      type: "video",
      src: "https://www.pexels.com/download/video/3997173/",
      poster: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
    "Skincare Rituals": {
      type: "image",
      src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    "Nail Artistry": {
      type: "image",
      src: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    "Luxury Bridal Studio": {
      type: "video",
      src: "https://www.pexels.com/download/video/3997030/",
      poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
    "Texture & Repair": {
      type: "image",
      src: "https://images.pexels.com/photos/3993293/pexels-photo-3993293.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    "Permanent Makeup": {
      type: "video",
      src: "https://www.pexels.com/download/video/3997183/",
      poster: "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
  };

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Our Services</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl text-[#1f1a17] sm:text-5xl">
            Tailored artistry for every moment—daily rituals to once-in-a-lifetime celebrations.
          </h2>
        </div>
        <Link
          href="/services"
          className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] bg-white px-6 py-3 text-sm font-medium text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
        >
          View Full Service Menu
        </Link>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-6 text-[#6f655c]">
        Each pillar blends couture technique with concierge finishing so you can arrive, unwind, and leave transformed. Explore
        the studio specialities crafted by our international directors across South Mumbai.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const media = mediaMap[service.title];

          return (
            <div
              key={service.title}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-black shadow-[0_20px_46px_rgba(31,26,23,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_58px_rgba(31,26,23,0.22)]"
            >
              {media ? (
                media.type === "image" ? (
                  <Image
                    src={media.src}
                    alt={service.title}
                    fill
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  />
                ) : (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={media.src}
                    poster={media.poster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                  />
                )
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/55 to-black/80 transition duration-500 group-hover:via-black/45 group-hover:to-black/75" />

              <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/70">Signature Expertise</p>
                  <h3 className="font-display text-2xl leading-snug text-white">{service.title}</h3>
                  <p className="text-sm leading-6 text-white/80">{service.description}</p>
                </div>
                <Link
                  href={service.href}
                  className="mt-8 inline-flex items-center text-sm font-medium text-[#f7dba0] transition group-hover:text-[#ffe6b6]"
                >
                  Explore {service.title}
                  <span className="ml-2 text-base">→</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
