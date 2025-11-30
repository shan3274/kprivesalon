import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Our Branches | K Privé Salon",
  description:
    "Visit K Privé Salon at our 5 locations across South Mumbai - Gamdevi, Pedder Road, PDP Garden, Petit Hall, and Agripada.",
  alternates: {
    canonical: "/our-branches",
  },
  openGraph: {
    title: "Our Branches | K Privé Salon",
    description:
      "Find K Privé Salon near you. 5 premium locations across South Mumbai.",
    url: "https://kprivesalon.com/our-branches",
  },
};

const branches = [
  {
    id: 1,
    slug: "gamdevi",
    name: "Gamdevi",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/gamdevi-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No. 4A/4B, Geeta Smriti Building, Pandita Ramabai Marg, next to Bank of Baroda, Gamdevi, Mumbai 400007",
    phone: "+91 91361 26644",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/VL8JbD6",
    reviewUrl: "https://g.page/r/CY8J5rBoGe4OEAE/review",
  },
  {
    id: 2,
    slug: "pedder-road",
    name: "Pedder Road",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Pedder-Road-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Mitra Kunj, Shop No.1, Pedder Road, opposite Jaslok Hospital, Mumbai 400026",
    phone: "+91 95240 88088",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/WT9N9ho",
    reviewUrl: "https://g.page/r/CWPWV1q3gSJbEAE/review",
  },
  {
    id: 3,
    slug: "pdp-garden",
    name: "PDP Garden",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/PDP-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Burhani Mahal, Nepean Sea Road, opposite Priyadarshini Park, Mumbai 400006",
    phone: "+91 77000 05662",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/2aDvHfX",
    reviewUrl: "https://g.page/r/CZ_smYjRzWyuEAE/review",
  },
  {
    id: 4,
    slug: "petit-hall",
    name: "Petit Hall",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Petit-Hall-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No.3, Petit Hall Shopping Centre, 66 Nepean Sea Road, Vasant Vihar, Mumbai 400006",
    phone: "+91 90900 30358",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/6BMH6Vr",
    reviewUrl: "https://g.page/r/CfBrFScgux7pEAE/review",
  },
  {
    id: 5,
    slug: "agripada",
    name: "Agripada",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Kemps-Corner-qpjfo1w23i7hihza2slneka0ye2ly2z2co07uo24ga.jpg",
    address: "C1A Plot 20C, AnandRao Nair Road, next to BP Petrol Pump, Agripada, Mumbai Central 400011",
    phone: "+91 70303 01064",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/q4aueEM",
    reviewUrl: "https://g.page/r/CTGw2Zpln6GJEAE/review",
  },
];

export default function OurBranchesPage() {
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
              Our Locations
            </p>
            <h1 className="font-display mt-4 text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
              Our Branches
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#5f574f]">
              Visit us at any of our 5 premium salon locations across South Mumbai. 
              Each branch offers the same luxury experience and expert services.
            </p>
          </div>
        </section>

        {/* Branches Grid */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <Link
                key={branch.id}
                href={`/our-branches/${branch.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_16px_rgba(31,26,23,0.06)] ring-1 ring-[#f1e4cf]/50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(31,26,23,0.1)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#fafafa]">
                  <Image
                    src={branch.image}
                    alt={`K Privé Salon ${branch.name}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{branch.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Address */}
                  <p className="text-xs leading-5 text-[#6f655c] line-clamp-2">{branch.address}</p>

                  {/* Timing */}
                  <div className="mt-3 flex items-center gap-2">
                    <svg className="h-4 w-4 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs font-medium text-[#5f574f]">{branch.timing}</span>
                  </div>

                  {/* Phone */}
                  <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#c19a4a]">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {branch.phone}
                  </div>

                  {/* View Details */}
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#c19a4a]">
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f7dba0]">Visit Us</p>
            <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl">
              Ready to experience K Privé?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/70">
              Book your appointment at any of our branches and let our experts pamper you with premium beauty services.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Appointment
              </Link>
              <Link
                href="tel:+919136126644"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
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
