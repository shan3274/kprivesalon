import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";
import { products, getProductBySlug } from "@/data/productsContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | K Privé Salon" };
  }

  return {
    title: `${product.title} | K Privé Salon Products`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.title} | K Privé Salon`,
      description: product.description,
      url: `https://kprivesalon.com/products/${product.slug}`,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const relatedProducts = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="relative min-h-screen bg-[var(--surface-soft)] text-[var(--text-main)] overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-x-0 top-[-16rem] -z-10 h-[28rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-80 w-80
        rounded-full bg-[var(--gold)]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* Breadcrumb */}
        <nav className="px-6 pb-8 sm:px-12 lg:px-24">
          <ol className="mx-auto flex max-w-6xl gap-2 text-sm text-[var(--text-muted)]">
            <li><Link href="/" className="hover:text-[var(--gold)]">Home</Link></li>
            <li>/</li>
            <li><Link href="/products" className="hover:text-[var(--gold)]">Products</Link></li>
            <li>/</li>
            <li className="text-[var(--text-main)]">{product.title}</li>
          </ol>
        </nav>

        {/* HERO */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-square rounded-3xl
              bg-[var(--surface-light)]
              ring-1 ring-black/5 dark:ring-white/10
              shadow-[0_28px_70px_rgba(0,0,0,0.18)]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-10"
                priority
              />
            </div>

            {/* Info */}
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold)]">
                K Privé Essentials
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">
                {product.title}
              </h1>

              <p className="text-2xl font-semibold text-[var(--gold)]">
                {product.price}
              </p>

              <p className="text-base leading-7 text-[var(--text-muted)]">
                {product.longDescription}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {product.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="rounded-full px-4 py-1.5 text-sm
                      bg-[var(--surface-light)]
                      text-[var(--text-muted)]
                      ring-1 ring-black/5 dark:ring-white/10"
                  >
                    {hl}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={product.href}
                  target="_blank"
                  className="rounded-full bg-[var(--gold)] px-8 py-3.5
                    text-sm font-semibold text-black hover:opacity-90"
                >
                  Shop Now
                </Link>

                <Link
                  href="https://wa.me/919136126644"
                  target="_blank"
                  className="rounded-full border border-[var(--gold)]/40
                    px-8 py-3.5 text-sm font-semibold text-[var(--gold)]
                    hover:bg-[var(--gold)]/10"
                >
                  Ask Concierge
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILS */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-3">
            {/* Benefits */}
            <DetailCard title="Benefits">
              {product.benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </DetailCard>

            {/* How to use */}
            <DetailCard title="How to Use" ordered>
              {product.howToUse.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </DetailCard>

            {/* Ingredients */}
            <DetailCard title="Key Ingredients">
              <p>{product.ingredients}</p>
              <div className="mt-4 rounded-xl bg-[var(--surface-soft)] p-4 text-xs text-[var(--text-muted)]">
                Dermatologically tested · Cruelty-free · No parabens or sulfates
              </div>
            </DetailCard>
          </div>
        </section>

        {/* RELATED */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl sm:text-3xl mb-10">
              Complete Your Ritual
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group rounded-3xl bg-[var(--surface-light)]
                    ring-1 ring-black/5 dark:ring-white/10
                    shadow-[0_18px_44px_rgba(0,0,0,0.12)]
                    hover:-translate-y-1 transition"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-contain p-6 transition group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-medium">{p.title}</p>
                    <p className="text-sm text-[var(--gold)]">{p.price}</p>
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

/* ---------- Helper ---------- */

function DetailCard({
  title,
  children,
  ordered,
}: {
  title: string;
  children: React.ReactNode;
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";

  return (
    <div className="rounded-3xl bg-[var(--surface-light)]
      ring-1 ring-black/5 dark:ring-white/10
      shadow-[0_16px_40px_rgba(0,0,0,0.14)] p-8">
      <h3 className="font-display text-xl mb-5">{title}</h3>
      <List className="space-y-3 text-sm text-[var(--text-muted)] list-inside list-disc">
        {children}
      </List>
    </div>
  );
}
