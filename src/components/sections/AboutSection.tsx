import Image from "next/image";
import Link from "next/link";
import type { HomepageAbout } from "@/data/homepageContent";

const statHighlights = [
  { label: "Suites", value: "05 private" },
  { label: "Team", value: "38 artists" },
  { label: "Legacy", value: "Since 2018" },
];

type AboutSectionProps = {
  about: HomepageAbout;
};

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="space-y-7 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{about.eyebrow}</p>
          <h2 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl">{about.heading}</h2>
          {about.copy.map((paragraph, index) => (
            <p key={`${index}-${paragraph.slice(0, 12)}`} className="text-base leading-7 text-[#5f574f]">
              {paragraph}
            </p>
          ))}
          <div className="mt-8 grid max-w-md grid-cols-3 gap-4">
            {statHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white/80 p-4 text-center shadow-[0_8px_24px_rgba(31,26,23,0.08)] ring-1 ring-[#efe3d1]/70"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-[#b59c7a]">{item.label}</p>
                <p className="mt-2 text-sm font-semibold text-[#1f1a17]">{item.value}</p>
              </div>
            ))}
          </div>
          <Link
            href={about.learnMoreUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/30 bg-white px-6 py-3 text-sm font-medium text-[#c19a4a] transition hover:border-[#c19a4a] hover:bg-[#f7e8cf]"
          >
            Discover Our Story
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:col-span-3 shadow-[0_18px_40px_rgba(31,26,23,0.16)]">
              <video
                className="h-full w-full object-cover"
                src={about.video.src}
                poster={about.video.overlay}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-black/45 p-4 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">Signature Rituals</p>
                <p className="mt-2 text-base leading-6">Keratin glossing and contour colour directed by our creative team.</p>
              </div>
            </div>

            <div className="flex flex-col gap-6 sm:col-span-3">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(31,26,23,0.16)]">
                <Image
                  src={about.video.overlay}
                  alt="Salon lounge"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Lounge Moments</span>
                  <p className="mt-2 text-lg font-medium leading-snug">
                    Private lounges with aroma therapy teas and curated beauty retail.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#fdf8ef] p-8 shadow-[0_16px_34px_rgba(31,26,23,0.1)]">
                <h3 className="font-display text-xl text-[#1f1a17]">Concierge Touchpoints</h3>
                <ul className="mt-5 space-y-3 text-sm text-[#5f574f]">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#c19a4a]" />
                    <span>Destination bridal command planning multi-day celebrations.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#c19a4a]" />
                    <span>On-call glam squads and at-home artistry for the inner circle.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#c19a4a]" />
                    <span>Clinical-grade skincare partners blended with sensorial rituals.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
