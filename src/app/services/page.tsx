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
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Hero */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
              {servicesData.hero.tagline}
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
              {servicesData.hero.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5f574f]">
              {servicesData.hero.description}
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3">
            {servicesData.services.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(31,26,23,0.06)] ring-1 ring-[#f1e4cf]/50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(31,26,23,0.1)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#fafafa]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 33vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="flex flex-col p-4">
                  <h3 className="text-base font-semibold text-[#1f1a17]">{service.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#6f655c] line-clamp-2">{service.description}</p>
                  
                  {/* Feature Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {service.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-[#fdf8ef] px-2 py-0.5 text-[10px] font-medium text-[#5f574f]"
                      >
                        {feature}
                      </span>
                    ))}
                    {service.features.length > 3 && (
                      <span className="rounded-full bg-[#c19a4a]/10 px-2 py-0.5 text-[10px] font-medium text-[#c19a4a]">
                        +{service.features.length - 3}
                      </span>
                    )}
                  </div>
                  
                  {/* View More */}
                  <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#c19a4a]">
                    View Details
                    <svg className="h-3 w-3 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-[#1f1a17] via-[#2a231e] to-[#1f1a17] p-10 text-center text-white shadow-[0_32px_80px_rgba(31,26,23,0.28)] sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f7dba0]">Book Now</p>
            <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl">
              Ready to experience the K Privé difference?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70">
              Our expert stylists and beauty professionals are ready to craft a personalized experience 
              tailored to your unique style and preferences.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Appointment
              </Link>
              <Link
                href="/rate-card"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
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
