import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";
import servicesData from "../../../data/services.json";

export const metadata: Metadata = {
  title: servicesData.meta.title,
  description: servicesData.meta.description,
  alternates: { canonical: "/services" },
  openGraph: {
    title: servicesData.meta.title,
    description: servicesData.meta.description,
    url: "https://kprivesalon.com/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">

        {/* ================= HERO ================= */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
              {servicesData.hero.tagline}
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl">
              {servicesData.hero.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--ink-soft)]">
              {servicesData.hero.description}
            </p>
          </div>
        </section>

        {/* ================= SERVICES GRID ================= */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-3">
            {servicesData.services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="
                  group flex flex-col overflow-hidden rounded-2xl
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl
                "
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width:1024px) 33vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                </div>

                <div className="flex flex-col p-5">
                  <h3 className="text-base font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[var(--ink-soft)] line-clamp-2">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="
                          rounded-full
                          bg-[var(--bg)]
                          border border-[var(--border)]
                          px-2 py-0.5
                          text-[10px] font-medium
                          text-[var(--ink-soft)]
                        "
                      >
                        {feature}
                      </span>
                    ))}
                    {service.features.length > 3 && (
                      <span className="rounded-full bg-[var(--gold)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--gold)]">
                        +{service.features.length - 3}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--gold)]">
                    View Details
                    <svg
                      className="h-3 w-3 transition group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= CTA ================= */}
       
<section className="relative py-28 px-6 sm:px-12 lg:px-24 bg-[var(--bg-dark)]">
  {/* subtle vignette */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

  <div className="relative mx-auto max-w-4xl text-center text-white">
    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
      Book Now
    </p>

    <h2 className="mt-4 font-display text-3xl sm:text-4xl">
      Ready to experience the K Privé difference?
    </h2>

    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70">
      Our expert stylists and beauty professionals are ready to craft a personalized
      experience tailored to your unique style and preferences.
    </p>

    <div className="mt-10 flex justify-center gap-4">
      <Link
        href="/book-a-visit"
        className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-black hover:opacity-90"
      >
        Book Appointment
      </Link>

      <Link
        href="/rate-card"
        className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
      >
        View Rate Card
      </Link>
    </div>
  </div>
</section>


      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
