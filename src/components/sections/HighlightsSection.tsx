import Image from "next/image";
import Link from "next/link";
import type { SignatureHighlight } from "@/data/home";

type HighlightsSectionProps = {
  highlights: SignatureHighlight[];
};

const highlightMedia: Record<string, { type: "image" | "video"; src: string; poster?: string }> = {
  "Microblading & Lip Blushing": {
    type: "video",
    src: "https://www.pexels.com/download/video/3997802/",
    poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
  },
  "Red Carpet Finishing": {
    type: "image",
    src: "https://images.pexels.com/photos/1654834/pexels-photo-1654834.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
  },
  "Private Bridal Command": {
    type: "video",
    src: "https://www.pexels.com/download/video/3996971/",
    poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
  },
};

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  return (
    <section id="highlights" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Newly Launched</p>
            <h2 className="font-display mt-4 text-4xl text-[#1f1a17] sm:text-5xl">
              Progressive beauty labs delivering next-generation transformations.
            </h2>
        </div>
          <p className="max-w-lg text-sm leading-6 text-[#6f655c]">
            Elevate your ritual with haute innovations—from hyperreal permanent makeup to signature finishing studios. Every
            service is executed with clinical precision, premium formulations, and artisanal detail.
          </p>
        </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {highlights.map((highlight) => (
          <div
            key={highlight.title}
            className="group relative flex h-[360px] flex-col justify-end overflow-hidden rounded-2xl ring-1 ring-[#f5dfbf]/80 shadow-[0_20px_46px_rgba(31,26,23,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_58px_rgba(31,26,23,0.2)]"
          >
            {(() => {
              const media = highlightMedia[highlight.title];
              if (!media) return null;
              if (media.type === "image") {
                return (
                  <Image
                    src={media.src}
                    alt={highlight.title}
                    fill
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  />
                );
              }
              return (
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
              );
            })()}

            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/55 to-black/80 transition duration-500 group-hover:via-black/45 group-hover:to-black/72" />

            {highlight.tag ? (
              <span className="absolute right-5 top-5 z-10 inline-flex items-center rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-white">
                {highlight.tag}
              </span>
            ) : null}

            <div className="relative z-10 flex h-full flex-col justify-between p-7 text-white">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">Newly Launched</p>
                <h3 className="font-display text-2xl leading-snug">{highlight.title}</h3>
                <p className="text-sm leading-6 text-white/80">{highlight.description}</p>
              </div>
              <Link
                href={highlight.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center self-start rounded-full bg-white/15 px-5 py-2 text-sm font-medium text-[#f7dba0] transition hover:bg-white/25 hover:text-white"
              >
                Reserve This Experience<span className="ml-2 text-base">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
