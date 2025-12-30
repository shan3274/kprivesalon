import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Our Branches | K Privé Salon",
  description:
    "Visit K Privé Salon at our 5 locations across South Mumbai - Gamdevi, Pedder Road, PDP Garden, Petit Hall, and Agripada.",
  alternates: { canonical: "/our-branches" },
  openGraph: {
    title: "Our Branches | K Privé Salon",
    description: "Find K Privé Salon near you. 5 premium locations across South Mumbai.",
    url: "https://kprivesalon.com/our-branches",
  },
};

/* ---------------- DATA (UNCHANGED) ---------------- */

const branches = [
  {
    id: 1,
    slug: "gamdevi",
    name: "Gamdevi",
    image:
      "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/gamdevi-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address:
      "Shop No. 4A/4B, Geeta Smriti Building, Pandita Ramabai Marg, next to Bank of Baroda, Gamdevi, Mumbai 400007",
    phone: "+91 91361 26644",
    timing: "10:00 AM – 09:00 PM",
  },
  {
    id: 2,
    slug: "pedder-road",
    name: "Pedder Road",
    image:
      "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Pedder-Road-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address:
      "Ground Floor, Mitra Kunj, Shop No.1, Pedder Road, opposite Jaslok Hospital, Mumbai 400026",
    phone: "+91 95240 88088",
    timing: "10:00 AM – 09:00 PM",
  },
  {
    id: 3,
    slug: "pdp-garden",
    name: "PDP Garden",
    image:
      "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/PDP-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address:
      "Ground Floor, Burhani Mahal, Nepean Sea Road, opposite Priyadarshini Park, Mumbai 400006",
    phone: "+91 77000 05662",
    timing: "10:00 AM – 08:30 PM",
  },
  {
    id: 4,
    slug: "petit-hall",
    name: "Petit Hall",
    image:
      "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Petit-Hall-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address:
      "Shop No.3, Petit Hall Shopping Centre, 66 Nepean Sea Road, Vasant Vihar, Mumbai 400006",
    phone: "+91 90900 30358",
    timing: "10:00 AM – 08:30 PM",
  },
  {
    id: 5,
    slug: "agripada",
    name: "Agripada",
    image:
      "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Kemps-Corner-qpjfo1w23i7hihza2slneka0ye2ly2z2co07uo24ga.jpg",
    address:
      "C1A Plot 20C, AnandRao Nair Road, next to BP Petrol Pump, Agripada, Mumbai Central 400011",
    phone: "+91 70303 01064",
    timing: "10:00 AM – 09:00 PM",
  },
];

/* ---------------- PAGE ---------------- */

export default function OurBranchesPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)] overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* HERO */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
            Our Locations
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl">
            Our Branches
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--ink-soft)]">
            Visit any of our five premium locations across South Mumbai.
            Every branch delivers the same elevated K Privé experience.
          </p>
        </section>

        {/* BRANCH CARDS */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <Link
                key={branch.id}
                href={`/our-branches/${branch.slug}`}
                className="group rounded-2xl overflow-hidden
                  bg-[var(--surface)]
                  ring-1 ring-black/5 dark:ring-white/10
                  shadow-[0_16px_40px_rgba(0,0,0,0.12)]
                  transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(0,0,0,0.18)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={branch.image}
                    alt={`K Privé Salon ${branch.name}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-xl font-semibold text-white">
                    {branch.name}
                  </h3>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3 p-5">
                  <p className="text-xs leading-5 text-[var(--ink-soft)] line-clamp-2">
                    {branch.address}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-[var(--ink-soft)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                    {branch.timing}
                  </div>

                  <p className="text-sm font-semibold text-[var(--gold)]">
                    {branch.phone}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--gold)]">
                    View Details
                    <svg
                      className="h-3 w-3 transition group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl rounded-3xl
            bg-gradient-to-br from-black via-neutral-900 to-black
            p-10 sm:p-14 text-center text-white
            shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
              Visit Us
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Ready to experience K Privé?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/70">
              Book your appointment at any branch and indulge in signature luxury services.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="rounded-full bg-[var(--gold)]
                  px-6 py-3 text-sm font-semibold text-black hover:opacity-90">
                Book Appointment
              </Link>
              <Link
                href="tel:+919136126644"
                className="rounded-full border border-white/30
                  px-6 py-3 text-sm font-semibold text-white
                  hover:border-[var(--gold)] hover:text-[var(--gold)]">
                Call Concierge
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
