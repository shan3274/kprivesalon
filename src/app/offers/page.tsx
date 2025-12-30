import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Offers | K Privé Salon",
  description:
    "Explore exclusive offers and deals at K Privé Salon Mumbai. Your satisfaction is our priority.",
  alternates: { canonical: "/offers" },
  openGraph: {
    title: "Offers | K Privé Salon",
    description:
      "Explore exclusive offers and deals at K Privé Salon Mumbai. Your satisfaction is our priority.",
    url: "https://kprivesalon.com/offers",
  },
};

const offers = [
  {
    id: 1,
    image: "https://kprivesalon.com/wp-content/uploads/2025/09/New-Project-3.png",
    alt: "K Privé Salon Special Offer",
  },
  {
    id: 2,
    image: "https://kprivesalon.com/wp-content/uploads/2025/03/Eyebrows-Lips-GMB-Google-Ads-Post.jpg",
    alt: "Eyebrows & Lips Offer",
  },
  {
    id: 3,
    image: "https://kprivesalon.com/wp-content/uploads/2025/09/Untitled-design-2.png",
    alt: "K Privé Salon Deal",
  },
  {
    id: 4,
    image: "https://kprivesalon.com/wp-content/uploads/2025/09/Untitled-design.png",
    alt: "K Privé Salon Promotion",
  },
];

export default function OffersPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)] overflow-hidden">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-x-0 top-[-16rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-80 w-80
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* HERO */}
        <section className="relative px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full
              border border-[var(--gold)]/30
              bg-[var(--surface-soft)]
              px-5 py-2 text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
              Exclusive Offers
            </span>

            <h1 className="mt-8 font-display text-4xl sm:text-5xl lg:text-6xl">
              Your Satisfaction Is
              <span className="block bg-gradient-to-r from-[var(--gold)]
                via-[#f7dba0] to-[var(--gold)]
                bg-clip-text text-transparent">
                Our Priority
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[var(--ink-soft)]">
              Discover limited-time luxury rituals curated by our directors.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="rounded-full bg-[var(--gold)] px-8 py-4
                  text-sm font-semibold text-black hover:opacity-90">
                Claim Offer
              </Link>

              <Link
                href="https://wa.me/919136126644"
                target="_blank"
                className="rounded-full border border-[var(--border)]
                  px-8 py-4 text-sm font-semibold text-[var(--ink)]
                  hover:border-[var(--gold)] hover:text-[var(--gold)]">
                WhatsApp Us
              </Link>
            </div>
          </div>
        </section>

        {/* OFFERS GRID */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Limited Time
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                Current Offers
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
              {/* FEATURED */}
              <Link
                href="/book-a-visit"
                className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl
                  bg-[var(--surface)]
                  ring-1 ring-black/5 dark:ring-white/10">
                <Image
                  src={offers[0].image}
                  alt={offers[0].alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <span className="inline-block rounded-full bg-[var(--gold)]
                    px-4 py-1.5 text-xs font-bold uppercase">
                    Featured
                  </span>
                  <h3 className="mt-4 text-2xl font-bold">Special Offer</h3>
                  <p className="mt-2 text-sm text-white/70">
                    Tap to claim this exclusive deal
                  </p>
                </div>
              </Link>

              {/* SMALL CARDS */}
              {offers.slice(1).map((offer, i) => (
                <Link
                  key={offer.id}
                  href="/book-a-visit"
                  className="group relative aspect-square overflow-hidden rounded-3xl
                    bg-[var(--surface)]
                    ring-1 ring-black/5 dark:ring-white/10">
                  <Image
                    src={offer.image}
                    alt={offer.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0
                    transition group-hover:opacity-100" />
                  <div className="absolute inset-0 flex items-center justify-center
                    opacity-0 transition group-hover:opacity-100">
                    <span className="rounded-full bg-[var(--gold)]
                      px-6 py-3 text-sm font-semibold text-black">
                      View Offer
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO AVAIL */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl rounded-3xl
            bg-[var(--surface)]
            ring-1 ring-black/5 dark:ring-white/10
            p-12 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">

            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Simple Steps
              </p>
              <h2 className="mt-3 font-display text-3xl">
                How to Avail Offers
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                ["01", "Choose Offer"],
                ["02", "Book Appointment"],
                ["03", "Enjoy & Save"],
              ].map(([n, t]) => (
                <div key={n} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center
                    rounded-2xl bg-[var(--gold)]
                    text-2xl font-bold text-black">
                    {n}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{t}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
