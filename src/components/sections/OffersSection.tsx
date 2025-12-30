import Link from "next/link";
import { homepageContent, type HomepageOffer } from "@/data/homepageContent";

type OffersSectionProps = {
  offer?: HomepageOffer;
};

export function OffersSection({
  offer = homepageContent.offers,
}: OffersSectionProps) {
  return (
    <section
      id="offers"
      className="
        scroll-mt-32 px-6 pb-24
        sm:px-12 sm:scroll-mt-36
        lg:px-24 lg:scroll-mt-40
        bg-[var(--bg)]
      "
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-stretch">

        {/* Main Offer */}
        <div
          className="
            group relative overflow-hidden rounded-3xl
            ring-1 ring-[var(--border)]
            shadow-[0_26px_64px_rgba(0,0,0,0.28)]
          "
        >
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/video/seasonal-bg.mp4"
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />

          <div
            className="
              absolute inset-0
              bg-gradient-to-br
              from-black/70 via-black/50 to-black/75
              transition duration-500
              group-hover:via-black/45
              group-hover:to-black/65
            "
          />

          <div className="relative z-10 flex h-full flex-col justify-between gap-14 p-10 sm:p-14 text-white">
            <div className="space-y-6 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
                Seasonal Indulgences
              </p>

              <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                {offer.heading}
              </h2>

              <p className="text-base leading-7 text-white/80">
                Unlock limited-edition rituals, exclusive value packages, and
                bridal experiences refreshed straight from the K Privé concierge desk.
              </p>
            </div>

            <Link
              href="/offers"
              className="
                inline-flex w-fit items-center justify-center
                rounded-full
                border border-[var(--gold)]
                px-6 py-3
                text-sm font-semibold
                text-[var(--gold)]
                hover:bg-[var(--gold)]
                hover:text-black
                transition-colors
              "
            >
              View Current Offers
            </Link>
          </div>
        </div>

        {/* Concierge Card */}
        <div
          className="
            flex flex-col justify-center gap-6
            rounded-3xl
            bg-[var(--surface)]
            border border-[var(--border)]
            p-10
            shadow-[0_18px_48px_rgba(0,0,0,0.14)]
          "
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
            Concierge Picks
          </p>

          <p className="text-base leading-7 text-[var(--ink-soft)]">
            Speak with our concierge team to curate a package around your celebration
            timeline or on-going ritual. We tailor offers across hair, skin, nails,
            and bridal suites.
          </p>

          <Link
            href="/contact"
            className="
              inline-flex w-fit items-center justify-center
              rounded-full
              border border-[var(--border)]
              px-5 py-3
              text-sm font-semibold
              text-[var(--ink)]
              hover:border-[var(--gold)]
              hover:text-[var(--gold)]
              transition-colors
            "
          >
            Talk To Concierge
          </Link>
        </div>

      </div>
    </section>
  );
}
