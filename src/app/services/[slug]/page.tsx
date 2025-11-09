import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  navLinks,
  quickLinks,
  serviceDetailBySlug,
  serviceDetails,
} from "@/data/home";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type MediaProps = {
  type: "image" | "video";
  src: string;
  poster?: string;
};

export function generateStaticParams() {
  return serviceDetails.map((detail) => ({ slug: detail.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetailBySlug[slug];

  if (!detail) {
    return {
      title: "Service Not Found | K Privé Salon",
    };
  }

  const title = `${detail.name} | K Privé Salon`;
  const description = detail.summary;
  const url = `https://kprivesalon.com/services/${detail.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/services/${detail.slug}`,
    },
    openGraph: {
      title,
      description,
      url,
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const detail = serviceDetailBySlug[slug];

  if (!detail) {
    notFound();
  }

  const { heroMedia } = detail;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fdf8ef] text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-22rem] -z-10 h-[32rem] bg-gradient-to-b from-[#fcf0dc] via-[#fdf5e7] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/3 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-15%] bottom-[-8rem] -z-10 h-96 w-96 rounded-full bg-[#f3e5cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="relative px-6 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{detail.name}</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">{detail.headline}</h1>
              <p className="text-base leading-7 text-[#5f574f]">{detail.summary}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/50 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
                >
                  Reserve This Ritual
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Speak To Concierge
                </Link>
                {detail.externalHref ? (
                  <Link
                    href={detail.externalHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#f1e4cf] px-6 py-2.5 text-sm font-semibold text-[#c19a4a] transition hover:border-[#c19a4a]"
                  >
                    View On Main Site
                  </Link>
                ) : null}
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-[0_32px_72px_rgba(31,26,23,0.15)]">
              <Media media={heroMedia} alt={detail.name} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black/50" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">Signature Preview</p>
                <p className="mt-3 text-lg leading-snug text-white/90">Captured inside the K Privé studio experience.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Why Guests Choose {detail.name}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {detail.highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-3xl border border-[#f1e4cf] bg-white/90 p-6 text-[#5f574f] shadow-[0_20px_46px_rgba(31,26,23,0.1)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">{detail.name}</p>
                  <h3 className="mt-4 text-xl font-semibold text-[#1f1a17]">{highlight.title}</h3>
                  <p className="mt-3 text-sm leading-6">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/90 px-6 py-16 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Signature Menu</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Service Offerings</h2>
              </div>
              <Link
                href="/book-a-visit"
                className="inline-flex items-center text-sm font-semibold text-[#c19a4a] transition hover:text-[#a98140]"
              >
                Plan Your Session<span className="ml-2 text-base">→</span>
              </Link>
            </div>
            <div className="mt-8 grid gap-6">
              {detail.offerings.map((offering) => (
                <div
                  key={offering.name}
                  className="rounded-2xl border border-[#f1e4cf] bg-[#fdf5e7] px-6 py-5 text-[#5f574f] shadow-[0_20px_40px_rgba(31,26,23,0.08)]"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[#1f1a17]">{offering.name}</h3>
                      <p className="mt-2 text-sm leading-6">{offering.description}</p>
                    </div>
                    <div className="flex flex-col items-start gap-1 text-sm text-[#9c8d7f] sm:items-end">
                      {offering.duration ? <span>{offering.duration}</span> : null}
                      {offering.price ? <span className="text-[#c19a4a]">{offering.price}</span> : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-5xl gap-16 lg:grid-cols-[1fr,0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Your Ritual Flow</p>
              <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">The Experience, Step By Step</h2>
              <div className="mt-8 space-y-6">
                {detail.ritualFlow.map((step, index) => (
                  <div key={step.title} className="rounded-2xl border border-[#f1e4cf] bg-white/90 p-6 shadow-[0_18px_40px_rgba(31,26,23,0.08)]">
                    <div className="flex items-baseline gap-4">
                      <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">
                        Step {index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-[#1f1a17]">{step.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#5f574f]">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-10">
              <div className="rounded-3xl border border-[#f1e4cf] bg-[#fdf5e7] p-6 shadow-[0_20px_40px_rgba(31,26,23,0.08)]">
                <h3 className="text-xl font-semibold text-[#1f1a17]">Add-On Indulgences</h3>
                <p className="mt-2 text-sm leading-6 text-[#5f574f]">
                  Elevate your ritual with curated enhancements. Our concierge confirms availability during booking.
                </p>
                <div className="mt-5 space-y-4">
                  {detail.addOns.map((addon) => (
                    <div key={addon.title} className="border-t border-[#eadfcc] pt-4 first:border-t-0 first:pt-0">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h4 className="text-base font-semibold text-[#1f1a17]">{addon.title}</h4>
                        {addon.price ? <span className="text-sm text-[#c19a4a]">{addon.price}</span> : null}
                      </div>
                      <p className="text-sm leading-6 text-[#5f574f]">{addon.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#f1e4cf] bg-white/95 p-6 shadow-[0_20px_40px_rgba(31,26,23,0.08)]">
                <h3 className="text-xl font-semibold text-[#1f1a17]">FAQs</h3>
                <div className="mt-5 space-y-4">
                  {detail.faqs.map((faq) => (
                    <details key={faq.question} className="group rounded-2xl border border-[#eadfcc] bg-[#fdf8ef] p-4 text-sm text-[#5f574f]">
                      <summary className="cursor-pointer text-base font-semibold text-[#1f1a17]">
                        {faq.question}
                      </summary>
                      <p className="mt-3 leading-6">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl border border-[#f1e4cf] bg-white/90 px-8 py-10 text-center shadow-[0_24px_68px_rgba(31,26,23,0.12)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Plan Your Visit</p>
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Ready to craft your {detail.name} experience?</h2>
            <p className="max-w-2xl text-sm leading-7 text-[#5f574f]">
              Our concierge can sequence multiple rituals, arrange private suites, and coordinate travel-ready glam squads. Share
              your celebration timeline and we will choreograph the rest.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/60 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Now
              </Link>
              <Link
                href="tel:+919136126644"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Call +91 91361 26644
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}

type MediaComponentProps = {
  media: MediaProps;
  alt: string;
};

function Media({ media, alt }: MediaComponentProps) {
  if (media.type === "image") {
    return (
      <Image
        src={media.src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(min-width: 1280px) 560px, (min-width: 768px) 50vw, 100vw"
        priority
      />
    );
  }

  return (
    <video
      className="h-full w-full object-cover"
      src={media.src}
      poster={media.poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
    />
  );
}
