import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";
import servicesData from "../../../../data/services.json";

type Props = {
  params: Promise<{ slug: string }>;
};

interface Service {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  href: string;
  features: string[];
  highlights: string[];
  benefits: string[];
  process: string[];
  duration: string;
}

const services: Service[] = servicesData.services as Service[];

function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | K Privé Salon",
    };
  }

  return {
    title: `${service.title} | K Privé Salon Services`,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | K Privé Salon`,
      description: service.description,
      url: `https://kprivesalon.com/services/${service.slug}`,
      images: [{ url: service.image }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = services.filter((s) => s.slug !== slug).slice(0, 3);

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
              <Link href="/services" className="transition hover:text-[#c19a4a]">
                Services
              </Link>
            </li>
            <li>/</li>
            <li className="text-[#1f1a17]">{service.title}</li>
          </ol>
        </nav>

        {/* Service Hero */}
        <section className="px-6 pb-16 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
            {/* Service Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#fdf8ef] shadow-[0_24px_60px_rgba(31,26,23,0.14)] ring-1 ring-[#f1e4cf]/80">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>

            {/* Service Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  K Privé Services
                </p>
                <h1 className="font-display mt-3 text-3xl text-[#1f1a17] sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
              </div>

              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-base font-medium text-[#5f574f]">{service.duration}</span>
              </div>

              <p className="text-base leading-7 text-[#5f574f]">{service.longDescription}</p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {service.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="rounded-full bg-[#fdf8ef] px-4 py-1.5 text-sm font-medium text-[#6f655c] ring-1 ring-[#efe3d1]"
                  >
                    {hl}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/book-a-visit"
                  className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
                >
                  Book This Service
                </Link>
                <Link
                  href="https://wa.me/919136126644"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-white px-8 py-3.5 text-sm font-semibold text-[#c19a4a] transition hover:bg-[#f7e8cf]"
                >
                  Ask Concierge
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Service Details Cards */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {/* Features */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">What&apos;s Included</h3>
                <ul className="mt-5 space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c19a4a]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Benefits</h3>
                <ul className="mt-5 space-y-3">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Our Process</h3>
                <ol className="mt-5 space-y-3">
                  {service.process.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#fdf8ef] text-xs font-semibold text-[#c19a4a] ring-1 ring-[#efe3d1]">
                        {idx + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  Explore More
                </p>
                <h2 className="font-display mt-3 text-2xl text-[#1f1a17] sm:text-3xl">
                  Other Services You May Like
                </h2>
              </div>
              <Link
                href="/services"
                className="hidden text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f] sm:inline-flex"
              >
                View All Services →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((relService) => (
                <Link
                  key={relService.slug}
                  href={`/services/${relService.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(31,26,23,0.14)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#fdf8ef]">
                    <Image
                      src={relService.image}
                      alt={relService.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-semibold text-[#1f1a17]">{relService.title}</h3>
                    <p className="mt-1 text-xs text-[#6f655c] line-clamp-2">{relService.description}</p>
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
                href="/services"
                className="text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f]"
              >
                View All Services →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
