import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";
import { branches } from "../../../../data/branch";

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
    return { title: "Branch Not Found | K Privé Salon" };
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

  if (!branch) notFound();

  const otherBranches = branches.filter((b) => b.slug !== slug).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Breadcrumb */}
        <nav className="px-6 pb-8 sm:px-12 lg:px-24">
          <ol className="mx-auto flex max-w-6xl gap-2 text-sm text-[var(--ink-soft)]">
            <li>
              <Link href="/" className="hover:text-[var(--gold)]">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/our-branches" className="hover:text-[var(--gold)]">
                Our Branches
              </Link>
            </li>
            <li>/</li>
            <li className="text-[var(--ink)]">{branch.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="px-6 pb-16 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl
              bg-[var(--surface)]
              ring-1 ring-black/5 dark:ring-white/10">
              <Image
                src={branch.image}
                alt={branch.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Info */}
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                K Privé Salon
              </p>

              <h1 className="font-display text-4xl sm:text-5xl">
                {branch.name}
              </h1>

              <div className="flex items-center gap-2 text-[var(--ink-soft)]">
                <span>{branch.timing}</span>
              </div>

              <p className="leading-7 text-[var(--ink-soft)]">
                {branch.description}
              </p>

              <div className="rounded-2xl bg-[var(--surface-soft)] p-4
                ring-1 ring-black/5 dark:ring-white/10">
                <p className="text-sm text-[var(--ink-soft)]">
                  {branch.address}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {branch.features.map((feature) => (
                  <span
                    key={feature}
                    className="rounded-full bg-[var(--surface-soft)]
                      px-4 py-1.5 text-sm text-[var(--ink-soft)]
                      ring-1 ring-black/5 dark:ring-white/10"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={`tel:${branch.phone.replace(/\s/g, "")}`}
                  className="rounded-full bg-[var(--gold)]
                    px-8 py-3.5 text-sm font-semibold text-black hover:opacity-90"
                >
                  Call Now
                </Link>

                <Link
                  href={branch.mapUrl}
                  target="_blank"
                  className="rounded-full border border-[var(--border)]
                    px-8 py-3.5 text-sm font-semibold
                    hover:border-[var(--gold)] hover:text-[var(--gold)]"
                >
                  Get Directions
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Detail Cards */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-3">
            {/* Services */}
            <div className="rounded-3xl bg-[var(--surface)] p-8
              ring-1 ring-black/5 dark:ring-white/10">
              <h3 className="font-display text-xl">Services Available</h3>
              <ul className="mt-5 space-y-3">
                {branch.services.map((s) => (
                  <li key={s} className="text-sm text-[var(--ink-soft)]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="rounded-3xl bg-[var(--surface)] p-8
              ring-1 ring-black/5 dark:ring-white/10">
              <h3 className="font-display text-xl">Contact</h3>
              <p className="mt-4 text-sm text-[var(--ink-soft)]">
                {branch.phone}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                {branch.timing}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                kprive.mumbai@gmail.com
              </p>
            </div>

            {/* Quick Actions */}
            <div className="rounded-3xl bg-[var(--surface)] p-8
              ring-1 ring-black/5 dark:ring-white/10">
              <h3 className="font-display text-xl">Quick Actions</h3>
              <div className="mt-5 space-y-3">
                <Link
                  href="/book-a-visit"
                  className="block rounded-xl bg-[var(--gold)]
                    px-4 py-3 text-center text-sm font-semibold text-black"
                >
                  Book Appointment
                </Link>
                <Link
                  href={branch.reviewUrl}
                  target="_blank"
                  className="block rounded-xl bg-[var(--surface-soft)]
                    px-4 py-3 text-center text-sm font-semibold
                    hover:text-[var(--gold)]"
                >
                  Leave a Review
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Other Branches */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl mb-8">Other Branches</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherBranches.map((b) => (
                <Link
                  key={b.slug}
                  href={`/our-branches/${b.slug}`}
                  className="overflow-hidden rounded-3xl bg-[var(--surface)]
                    ring-1 ring-black/5 dark:ring-white/10
                    transition hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3]">
                    <Image src={b.image} alt={b.name} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold">{b.name}</h3>
                    <p className="text-xs text-[var(--ink-soft)]">{b.timing}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
