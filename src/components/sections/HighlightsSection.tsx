import Image from "next/image";
import type { HomepageNewServices } from "@/data/homepageContent";

type HighlightsSectionProps = {
  newServices: HomepageNewServices;
};

export function HighlightsSection({ newServices }: HighlightsSectionProps) {
  const [primaryImage, secondaryImage = primaryImage] = newServices.assets.images;

  return (
    <section id="highlights" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="rounded-[26px] border border-[#eee1cb] bg-white/70 p-8 shadow-[0_16px_44px_rgba(31,26,23,0.1)] sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c19a4a]">New Launch</p>
              <h2 className="font-display mt-3 text-4xl text-[#1f1a17] sm:text-5xl">{newServices.heading}</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#5f574f]">
                Built around <span className="font-semibold text-[#c19a4a]">{newServices.highlight}</span>—our new permanent
                makeup lab designed for understated polish and easy upkeep.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoChip label="Ritual Flow" value="Consult · Mapping · Reveal" />
              <InfoChip label="Ideal Guest" value="Destination brides · Glow minimalists" />
              <InfoChip label="Aftercare" value="Hydrating veil · 48hr downtime" />
              <InfoChip label="Suite" value="Gamdevi PMU Studio" />
            </div>
            <p className="text-sm leading-6 text-[#6f655c]">
              Calm lighting, custom pigments, and featherlight pressure keep every reveal modern and camera ready.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <MediaCard type="video" poster={primaryImage} src={newServices.assets.video} label="Studio Reel" />
              <MediaCard type="image" poster={secondaryImage} label="Detail Still" />
            </div>
            <div className="rounded-[22px] border border-[#f3e4cf] bg-white px-5 py-4 text-sm leading-6 text-[#5f574f]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">Concierge note</p>
              <p className="mt-2">
                Booking now open with micro-consult slots every Thursday & Sunday. Limited to eight guests per week for a
                bespoke finish.
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.28em] text-[#c19a4a]">WhatsApp concierge to reserve</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type MediaCardProps = {
  type: "video" | "image";
  src?: string;
  poster: string;
  label: string;
};

function MediaCard({ type, src, poster, label }: MediaCardProps) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-[#f5dfbf]/90 bg-[#faf5ec]">
      {type === "video" ? (
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      ) : (
        <Image
          src={poster}
          alt={label}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 40vw, 100vw"
        />
      )}
      <div className="absolute left-4 top-4 inline-flex rounded-full border border-white/60 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#5f574f]">
        {label}
      </div>
    </div>
  );
}

type InfoChipProps = {
  label: string;
  value: string;
};

function InfoChip({ label, value }: InfoChipProps) {
  return (
    <div className="rounded-[18px] border border-[#efe3d1] bg-white px-4 py-3 text-sm text-[#5f574f]">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b59c7a]">{label}</p>
      <p className="mt-2 text-base text-[#1f1a17]">{value}</p>
    </div>
  );
}
