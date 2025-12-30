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
    return { title: "Service Not Found | K Privé Salon" };
  }

  return {
    title: `${service.title} | K Privé Salon Services`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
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

  if (!service) notFound();

  const relatedServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--surface-soft)] text-[var(--text-main)]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72
        rounded-full bg-[var(--gold)]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Breadcrumb */}
        <nav className="px-6 pb-8 sm:px-12 lg:px-24">
          <ol className="mx-auto flex max-w-6xl items-center gap-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link href="/" className="hover:text-[var(--gold)]">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/services" className="hover:text-[var(--gold)]">Services</Link>
            </li>
            <li>/</li>
            <li className="text-[var(--text-main)]">{service.title}</li>
          </ol>
        </nav>

        {/* HERO */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl
              bg-[var(--surface-light)]
              ring-1 ring-black/5 dark:ring-white/10
              shadow-2xl">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                K Privé Services
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>

              <div className="flex items-center gap-2 text-[var(--text-muted)]">
                <svg className="h-5 w-5 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {service.duration}
              </div>

              <p className="leading-7 text-[var(--text-muted)]">
                {service.longDescription}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.highlights.map((hl) => (
                  <span key={hl}
                    className="rounded-full px-4 py-1.5 text-sm
                      bg-[var(--surface-light)]
                      ring-1 ring-black/5 dark:ring-white/10
                      text-[var(--text-muted)]">
                    {hl}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4">
                <Link
                  href="/book-a-visit"
                  className="rounded-full bg-[var(--gold)] px-8 py-3.5
                    text-sm font-semibold text-black hover:opacity-90">
                  Book This Service
                </Link>

                <Link
                  href="https://wa.me/919136126644"
                  target="_blank"
                  className="rounded-full border border-[var(--gold)]/40
                    px-8 py-3.5 text-sm font-semibold text-[var(--gold)]
                    hover:bg-[var(--surface-light)]">
                  Ask Concierge
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DIVIDER */}
        <div className="mx-auto my-24 h-px max-w-6xl
          bg-gradient-to-r from-transparent via-[var(--gold)]/40 to-transparent" />

        {/* DETAILS */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {[
              { title: "What's Included", list: service.features, type: "dot" },
              { title: "Benefits", list: service.benefits, type: "check" },
              { title: "Our Process", list: service.process, type: "step" },
            ].map((block) => (
              <div key={block.title}
                className="rounded-3xl bg-[var(--surface-light)] p-8
                  ring-1 ring-black/5 dark:ring-white/10 shadow-xl">
                <h3 className="font-display text-xl">{block.title}</h3>

                <ul className="mt-5 space-y-3 text-sm text-[var(--text-muted)]">
                  {block.list.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* RELATED */}
        <section className="px-6 pb-32 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl">
              Other Services You May Like
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link key={rel.slug} href={`/services/${rel.slug}`}
                  className="group rounded-3xl overflow-hidden
                    bg-[var(--surface-light)]
                    ring-1 ring-black/5 dark:ring-white/10
                    hover:-translate-y-1 transition shadow-xl">
                  <div className="relative aspect-[4/3]">
                    <Image src={rel.image} alt={rel.title} fill className="object-cover" />
                  </div>

                  <div className="p-5">
                    <h3 className="font-semibold">{rel.title}</h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)] line-clamp-2">
                      {rel.description}
                    </p>
                    <span className="mt-3 inline-block text-xs font-semibold text-[var(--gold)]">
                      View Details →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative py-28 bg-[var(--surface-dark)]">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />
          <div className="relative mx-auto max-w-4xl text-center text-white px-6">
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold)]">
              Book Now
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Experience {service.title} the K Privé way
            </h2>
            <p className="mt-4 text-sm text-white/70">
              Curated rituals, premium products, and expert artistry — tailored just for you.
            </p>

            <div className="mt-10 flex justify-center gap-4">
              <Link href="/book-a-visit"
                className="rounded-full bg-[var(--gold)] px-8 py-3 text-sm font-semibold text-black">
                Book Appointment
              </Link>
              <Link href="/services"
                className="rounded-full border border-white/30 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10">
                View All Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
