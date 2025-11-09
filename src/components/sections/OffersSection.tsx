import Image from "next/image";
import Link from "next/link";

const offerSpotlights = [
  {
    title: "Privé Bridal Command",
    description:
      "Dedicated suites, on-location glam squads, and multi-event coordination for destination celebrations.",
    href: "https://kprivesalon.com/bridal-services/",
    tag: "Bridal",
    bullets: [
      "Concierge styling timeline across all ceremonies",
      "Travel-ready hair, skin, and couture finishing",
      "Exclusive access to couture bridal suites",
    ],
    media: {
      type: "video" as const,
      src: "https://www.pexels.com/download/video/3997800/",
      poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    },
  },
  {
    title: "Glow Lab Membership",
    description:
      "Priority facials, keratin rituals, and private previews curated for our inner circle clientele.",
    href: "https://kprivesalon.com/offers/",
    tag: "Membership",
    bullets: [
      "Rolling benefits with quarterly enhancements",
      "Members-only retail tastings and launches",
      "Preferred booking windows across all salons",
    ],
    media: {
      type: "image" as const,
      src: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
  },
];

export function OffersSection() {
  return (
    <section id="offers" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
        <div className="group relative overflow-hidden rounded-3xl shadow-[0_28px_70px_rgba(31,26,23,0.18)] ring-1 ring-[#f5dfbf]/70">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="https://www.pexels.com/download/video/3997030/"
            poster="https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/45 to-black/70 transition duration-500 group-hover:via-black/40 group-hover:to-black/60" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-12 p-10 text-white sm:p-14">
            <div className="space-y-6 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Seasonal Indulgences</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                Unlock curated offers tailored to your beauty goals.
              </h2>
              <p className="text-base leading-7 text-white/80">
                Partner with our concierge to choreograph milestone rituals—from destination weddings to restorative escapes.
                Every journey blends couture artistry, travel-ready care, and ultra-personal finishing.
              </p>
            </div>
            <Link
              href="https://kprivesalon.com/offers/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-full bg-white/15 px-6 py-3 text-sm font-semibold text-[#f7dba0] transition hover:bg-white/25 hover:text-white"
            >
              View Current Offers
            </Link>
          </div>
        </div>

        <div className="grid gap-6">
          {offerSpotlights.map((offer) => (
            <div
              key={offer.title}
              className="group relative overflow-hidden rounded-3xl ring-1 ring-[#f5dfbf]/70 shadow-[0_20px_52px_rgba(31,26,23,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_64px_rgba(31,26,23,0.2)]"
            >
              {offer.media.type === "image" ? (
                <Image
                  src={offer.media.src}
                  alt={offer.title}
                  fill
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                />
              ) : (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src={offer.media.src}
                  poster={offer.media.poster}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-br from-black/35 via-black/65 to-black/80 transition duration-500 group-hover:via-black/55 group-hover:to-black/70" />

              <div className="relative z-10 flex h-full flex-col justify-between gap-6 p-8 text-white">
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
                    {offer.tag}
                  </span>
                  <h3 className="font-display text-2xl leading-snug text-white">{offer.title}</h3>
                  <p className="text-sm leading-6 text-white/80">{offer.description}</p>
                  <ul className="space-y-2 text-xs uppercase tracking-[0.24em] text-white/60">
                    {offer.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={offer.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-sm font-medium text-[#f7dba0] transition hover:text-white"
                >
                  Discover More<span className="ml-2 text-base">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
