import Image from "next/image";
import Link from "next/link";
import { homepageContent, type HomepageOffer } from "@/data/homepageContent";

type OffersSectionProps = {
  offer?: HomepageOffer;
};

export function OffersSection({ offer = homepageContent.offers }: OffersSectionProps) {
  return (
    <section id="offers" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-stretch">
        <div className="group relative overflow-hidden rounded-3xl shadow-[0_28px_70px_rgba(31,26,23,0.18)] ring-1 ring-[#f5dfbf]/70">
          <Image
            src={offer.image}
            alt={offer.heading}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 600px, (min-width: 640px) 60vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/45 to-black/70 transition duration-500 group-hover:via-black/40 group-hover:to-black/60" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-12 p-10 text-white sm:p-14">
            <div className="space-y-6 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Seasonal Indulgences</p>
              <h2 className="font-display text-4xl leading-tight sm:text-5xl">{offer.heading}</h2>
              <p className="text-base leading-7 text-white/80">
                Unlock limited-edition rituals, exclusive value packages, and bridal experiences refreshed straight from the K
                Privé concierge desk.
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

        <div className="flex flex-col justify-center gap-6 rounded-3xl bg-[#fdf8ef] p-10 shadow-[0_20px_52px_rgba(31,26,23,0.12)] ring-1 ring-[#f5dfbf]/80">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Concierge Picks</p>
          <p className="text-base leading-7 text-[#5f574f]">
            Speak with our concierge team to curate a package around your celebration timeline or on-going ritual. We tailor
            offers across hair, skin, nails, and bridal suites.
          </p>
          <Link
            href="https://kprivesalon.com/contact-us/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full border border-[#c19a4a]/40 bg-white px-5 py-3 text-sm font-semibold text-[#c19a4a] transition hover:bg-[#f7e8cf]"
          >
            Talk To Concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
