import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Gallery | K Privé Salon",
  description:
    "Explore our gallery showcasing stunning transformations, salon interiors, and beauty work at K Privé Salon Mumbai.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery | K Privé Salon",
    description:
      "Browse our gallery of hair, skin, nail, and bridal transformations at K Privé Salon.",
    url: "https://kprivesalon.com/gallery",
  },
};

const galleryImages = [
  {
    id: 1,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/6b0da156-6520-4b91-a096-1a1bb129be4c.jpg",
    alt: "K Privé Salon Work",
  },
  {
    id: 2,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/57e43cf3-7002-4ce2-8568-32765e748bf8.jpg",
    alt: "K Privé Salon Work",
  },
  {
    id: 3,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/IMG_4299.jpeg",
    alt: "K Privé Salon Work",
  },
  {
    id: 4,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/IMG_7033.jpeg",
    alt: "K Privé Salon Work",
  },
  {
    id: 5,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/IMG_7846.jpeg",
    alt: "K Privé Salon Work",
  },
  {
    id: 6,
    src: "https://kprivesalon.com/wp-content/uploads/2024/06/IMG_9737.jpeg",
    alt: "K Privé Salon Work",
  },
];

export default function GalleryPage() {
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
              Our Work
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
              Our Gallery
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5f574f]">
              Explore our collection of stunning transformations and beautiful moments captured at K Privé Salon.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            {/* Masonry-style Grid */}
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {galleryImages.map((image, index) => (
                <div
                  key={image.id}
                  className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-[#fdf8ef]"
                >
                  <div className={`relative ${index % 3 === 0 ? 'aspect-[3/4]' : index % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full p-6 transition duration-300 group-hover:translate-y-0">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-[#1f1a17]">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        View
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram CTA */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-[#1f1a17] via-[#2a231e] to-[#1f1a17] p-10 text-center text-white shadow-[0_32px_80px_rgba(31,26,23,0.28)] sm:p-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888]">
              <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <h2 className="font-display mt-6 text-3xl leading-snug sm:text-4xl">
              Follow Us on Instagram
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70">
              See more of our work, behind-the-scenes moments, and daily transformations on our Instagram page.
            </p>
            <div className="mt-8">
              <Link
                href="https://www.instagram.com/kprivesalon/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c19a4a] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                @kprivesalon
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Book CTA */}
        <section className="bg-[#fdf8ef] py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
              Your Turn
            </p>
            <h2 className="mt-4 font-display text-3xl text-[#1f1a17] sm:text-4xl">
              Ready for your transformation?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-[#5f574f]">
              Book an appointment and let our experts create your perfect look.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center gap-2 rounded-full bg-[#c19a4a] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#e6dccb] px-8 py-4 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
