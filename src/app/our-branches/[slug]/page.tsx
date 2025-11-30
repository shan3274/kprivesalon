import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

type Props = {
  params: Promise<{ slug: string }>;
};

interface Branch {
  slug: string;
  name: string;
  image: string;
  address: string;
  phone: string;
  timing: string;
  mapUrl: string;
  reviewUrl: string;
  description: string;
  features: string[];
  services: string[];
}

const branches: Branch[] = [
  {
    slug: "gamdevi",
    name: "Gamdevi",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/gamdevi-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No. 4A/4B, Geeta Smriti Building, Pandita Ramabai Marg, next to Bank of Baroda, off N S Patkar Marg, Gamdevi, Mumbai, Maharashtra 400007",
    phone: "+91 91361 26644",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/VL8JbD6",
    reviewUrl: "https://g.page/r/CY8J5rBoGe4OEAE/review",
    description: "Our flagship Gamdevi branch is where the K Privé journey began in 2018. Located in the heart of South Mumbai, this salon offers a complete range of beauty services in a luxurious and welcoming environment.",
    features: ["Flagship Location", "Full Service Salon", "Bridal Suite", "Private Rooms", "Parking Available"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "pedder-road",
    name: "Pedder Road",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Pedder-Road-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Mitra Kunj, Shop No.1, 16, Pedder Rd, opposite Jaslok Hospital, Mumbai, Maharashtra 400026",
    phone: "+91 95240 88088",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/WT9N9ho",
    reviewUrl: "https://g.page/r/CWPWV1q3gSJbEAE/review",
    description: "Opened in 2020, our Pedder Road branch brings the K Privé experience to one of Mumbai's most prestigious neighborhoods. Conveniently located opposite Jaslok Hospital, this salon is perfect for clients in the area.",
    features: ["Premium Location", "Full Service Salon", "Group Bookings", "Walk-ins Welcome", "Easy Access"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "pdp-garden",
    name: "PDP Garden",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/PDP-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Ground Floor, Burhani Mahal, Nepean Sea Rd, opposite Priyadarshini Park, near Hyderabad Estate, Simla Nagar, Malabar Hill, Mumbai, Maharashtra 400006",
    phone: "+91 77000 05662",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/2aDvHfX",
    reviewUrl: "https://g.page/r/CZ_smYjRzWyuEAE/review",
    description: "Established in 2021, our PDP Garden branch is nestled in the serene Malabar Hill area. With views of Priyadarshini Park, this location offers a peaceful retreat for your beauty needs.",
    features: ["Scenic Location", "Peaceful Ambience", "Full Service Salon", "Relaxation Zone", "Premium Experience"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "petit-hall",
    name: "Petit Hall",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Petit-Hall-qpjfnz2jj03mjo3dj9drp2zn68giaznvca1reu6ayy.jpg",
    address: "Shop No.3, K Prive Salon, Petit Hall Shopping Centre, 66, Nepean Sea Rd, Vasant Vihar, Petit, Mumbai, Maharashtra 400006",
    phone: "+91 90900 30358",
    timing: "10:00 AM – 08:30 PM",
    mapUrl: "https://g.co/kgs/6BMH6Vr",
    reviewUrl: "https://g.page/r/CfBrFScgux7pEAE/review",
    description: "Opened in 2022, our Petit Hall branch is located in the upscale Petit Hall Shopping Centre. This boutique salon offers personalized services in an intimate setting.",
    features: ["Shopping Centre Location", "Boutique Style", "Intimate Setting", "Personalized Service", "Premium Products"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
  {
    slug: "agripada",
    name: "Agripada",
    image: "https://kprivesalon.com/wp-content/uploads/elementor/thumbs/Kemps-Corner-qpjfo1w23i7hihza2slneka0ye2ly2z2co07uo24ga.jpg",
    address: "C1A Plot 20C, AnandRao Nair Road Opp. Agripada Police Station, Next To BP Petrol Pump Agripada, Mumbai Central, Mumbai, Maharashtra 400011",
    phone: "+91 70303 01064",
    timing: "10:00 AM – 09:00 PM",
    mapUrl: "https://g.co/kgs/q4aueEM",
    reviewUrl: "https://g.page/r/CTGw2Zpln6GJEAE/review",
    description: "Our newest branch opened in 2025, bringing the K Privé experience to the Mumbai Central area. This modern salon features the latest equipment and techniques.",
    features: ["Newest Branch", "Modern Equipment", "Full Service Salon", "Convenient Location", "Ample Parking"],
    services: ["Hair Care", "Skin Care", "Nail Art", "Bridal Makeup", "PMU", "SPA"],
  },
];

function getBranchBySlug(slug: string): Branch | undefined {
  return branches.find((b) => b.slug === slug);
}

export async function generateStaticParams() {
  return branches.map((branch) => ({
    slug: branch.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    return {
      title: "Branch Not Found | K Privé Salon",
    };
  }

  return {
    title: `${branch.name} Branch | K Privé Salon`,
    description: branch.description,
    alternates: {
      canonical: `/our-branches/${branch.slug}`,
    },
    openGraph: {
      title: `K Privé Salon ${branch.name}`,
      description: branch.description,
      url: `https://kprivesalon.com/our-branches/${branch.slug}`,
      images: [{ url: branch.image }],
    },
  };
}

export default async function BranchDetailPage({ params }: Props) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    notFound();
  }

  const otherBranches = branches.filter((b) => b.slug !== slug).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Breadcrumb */}
        <nav className="px-6 pb-8 sm:px-12 lg:px-24">
          <ol className="mx-auto flex max-w-6xl items-center gap-2 text-sm text-[#6f655c]">
            <li>
              <Link href="/" className="transition hover:text-[#c19a4a]">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/our-branches" className="transition hover:text-[#c19a4a]">
                Our Branches
              </Link>
            </li>
            <li>/</li>
            <li className="text-[#1f1a17]">{branch.name}</li>
          </ol>
        </nav>

        {/* Branch Hero */}
        <section className="px-6 pb-16 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
            {/* Branch Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#fdf8ef] shadow-[0_24px_60px_rgba(31,26,23,0.14)] ring-1 ring-[#f1e4cf]/80">
              <Image
                src={branch.image}
                alt={`K Privé Salon ${branch.name}`}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>

            {/* Branch Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  K Privé Salon
                </p>
                <h1 className="font-display mt-3 text-3xl text-[#1f1a17] sm:text-4xl lg:text-5xl">
                  {branch.name}
                </h1>
              </div>

              {/* Timing */}
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-base font-medium text-[#5f574f]">{branch.timing}</span>
              </div>

              <p className="text-base leading-7 text-[#5f574f]">{branch.description}</p>

              {/* Address */}
              <div className="rounded-2xl bg-[#fdf8ef] p-4 ring-1 ring-[#efe3d1]">
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-sm text-[#5f574f]">{branch.address}</p>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2">
                {branch.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-[#fdf8ef] px-4 py-1.5 text-sm font-medium text-[#6f655c] ring-1 ring-[#efe3d1]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={`tel:${branch.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c19a4a] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {branch.phone}
                </Link>
                <Link
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c19a4a]/40 bg-white px-8 py-3.5 text-sm font-semibold text-[#c19a4a] transition hover:bg-[#f7e8cf]"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Get Directions
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Branch Details Cards */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {/* Services Available */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Services Available</h3>
                <ul className="mt-5 space-y-3">
                  {branch.services.map((service) => (
                    <li key={service} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {service}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#c19a4a] transition hover:text-[#a07d35]"
                >
                  View All Services
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Contact Info */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Contact</h3>
                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf8ef]">
                      <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#6f655c]">Phone</p>
                      <p className="text-sm font-medium text-[#1f1a17]">{branch.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf8ef]">
                      <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#6f655c]">Opening Hours</p>
                      <p className="text-sm font-medium text-[#1f1a17]">{branch.timing}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdf8ef]">
                      <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#6f655c]">Email</p>
                      <p className="text-sm font-medium text-[#1f1a17]">kprive.mumbai@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Quick Actions</h3>
                <div className="mt-5 space-y-3">
                  <Link
                    href="/book-a-visit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c19a4a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
                  >
                    Book Appointment
                  </Link>
                  <Link
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#fdf8ef] px-4 py-3 text-sm font-semibold text-[#5f574f] transition hover:bg-[#f7e8cf]"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Get Directions
                  </Link>
                  <Link
                    href={branch.reviewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#fdf8ef] px-4 py-3 text-sm font-semibold text-[#5f574f] transition hover:bg-[#f7e8cf]"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    Leave a Review
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Branches */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  Explore More
                </p>
                <h2 className="font-display mt-3 text-2xl text-[#1f1a17] sm:text-3xl">
                  Other Branches
                </h2>
              </div>
              <Link
                href="/our-branches"
                className="hidden text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f] sm:inline-flex"
              >
                View All Branches →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherBranches.map((otherBranch) => (
                <Link
                  key={otherBranch.slug}
                  href={`/our-branches/${otherBranch.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(31,26,23,0.14)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#fdf8ef]">
                    <Image
                      src={otherBranch.image}
                      alt={otherBranch.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-semibold text-[#1f1a17]">{otherBranch.name}</h3>
                    <p className="mt-1 text-xs text-[#6f655c]">{otherBranch.timing}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#c19a4a]">
                      View Details
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/our-branches"
                className="text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f]"
              >
                View All Branches →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
