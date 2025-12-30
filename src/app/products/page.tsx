import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";
import { products } from "@/data/productsContent";

export const metadata: Metadata = {
  title: "Products | K Privé Salon – Couture Beauty Essentials",
  description:
    "Shop salon-grade skincare, haircare, and PMU aftercare kits curated by K Privé Salon experts to extend your glow between visits.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | K Privé Salon – Couture Beauty Essentials",
    description:
      "Discover professional-grade beauty products handpicked by our specialists for at-home luxury rituals.",
    url: "https://kprivesalon.com/products",
  },
};

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen bg-[var(--surface-soft)] text-[var(--text-main)] overflow-hidden">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-x-0 top-[-16rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-80 w-80
        rounded-full bg-[var(--gold)]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* HERO */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
              Curated Essentials
            </p>

            <h1 className="font-display mt-4 text-4xl sm:text-5xl lg:text-6xl">
              Professional-grade beauty, crafted for home rituals.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[var(--text-muted)]">
              Our specialists have handpicked salon-exclusive formulations so you can extend
              the K Privé glow between appointments — skincare, haircare, and PMU aftercare.
            </p>
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl
                  bg-[var(--surface-light)]
                  ring-1 ring-black/5 dark:ring-white/10
                  shadow-[0_18px_44px_rgba(0,0,0,0.12)]
                  transition hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(0,0,0,0.18)]"
              >
                <div className="relative aspect-square bg-black/5 dark:bg-white/5">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-6 transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col items-center gap-2 p-4 text-center">
                  <h3 className="text-sm font-medium leading-snug line-clamp-2">
                    {product.title}
                  </h3>

                  <span className="text-sm font-semibold text-[var(--gold)]">
                    {product.price}
                  </span>

                  <span className="text-xs text-[var(--text-muted)]">
                    Salon exclusive
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* DIVIDER */}
        <div className="mx-auto my-24 h-px max-w-6xl
          bg-gradient-to-r from-transparent via-[var(--gold)]/40 to-transparent" />

        {/* CTA */}
        <section className="relative py-28 bg-[var(--surface-dark)]">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />

          <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold)]">
              Concierge Picks
            </p>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Need guidance? Our specialists curate kits just for you.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm text-white/70">
              Book a complimentary consultation and receive a personalised
              at-home regimen based on your salon treatments and goals.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="rounded-full bg-[var(--gold)] px-8 py-3
                  text-sm font-semibold text-black hover:opacity-90"
              >
                Book Consultation
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/30 px-8 py-3
                  text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
