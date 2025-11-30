import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";
import { products } from "@/data/productsContent";

export const metadata: Metadata = {
  title: "Products | K Privé Salon – Couture Beauty Essentials",
  description:
    "Shop salon-grade skincare, haircare, and PMU aftercare kits curated by K Privé Salon experts to extend your glow between visits.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Products | K Privé Salon – Couture Beauty Essentials",
    description:
      "Discover professional-grade beauty products handpicked by our specialists for at-home luxury rituals.",
    url: "https://kprivesalon.com/products",
  },
};

export default function ProductsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Hero */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
              Curated Essentials
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
              Professional-grade beauty, crafted for home rituals.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5f574f]">
              Our specialists have handpicked salon-exclusive formulations so you can extend the K Privé glow between
              appointments—skincare, haircare, and PMU aftercare, delivered to your door.
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(31,26,23,0.06)] ring-1 ring-[#f1e4cf]/50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(31,26,23,0.1)]"
              >
                <div className="relative aspect-square overflow-hidden bg-[#fafafa]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw"
                  />
                </div>
                <div className="flex flex-col items-center p-3 text-center">
                  <h3 className="text-sm font-medium text-[#1f1a17] line-clamp-1">{product.title}</h3>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="text-xs text-yellow-400">★★★★★</span>
                    <span className="text-xs text-[#6f655c]">{product.rating}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-[#c19a4a]">{product.price}</span>
                    <span className="text-xs text-[#999] line-through">{product.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-[#1f1a17] via-[#2a231e] to-[#1f1a17] p-10 text-center text-white shadow-[0_32px_80px_rgba(31,26,23,0.28)] sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f7dba0]">Concierge Picks</p>
            <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl">
              Need guidance? Our specialists curate kits tailored to your ritual.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70">
              Book a complimentary consultation and we'll recommend the perfect at-home regimen based on your salon
              treatments and goals.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book A Consultation
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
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
