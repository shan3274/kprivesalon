import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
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
    return {
      title: "Product Not Found | K Privé Salon",
    };
  }

  return {
    title: `${product.title} | K Privé Salon Products`,
    description: product.description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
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

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((p) => p.slug !== slug).slice(0, 3);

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
              <Link href="/products" className="transition hover:text-[#c19a4a]">
                Products
              </Link>
            </li>
            <li>/</li>
            <li className="text-[#1f1a17]">{product.title}</li>
          </ol>
        </nav>

        {/* Product Hero */}
        <section className="px-6 pb-16 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#fdf8ef] shadow-[0_24px_60px_rgba(31,26,23,0.14)] ring-1 ring-[#f1e4cf]/80">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-10"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  K Privé Essentials
                </p>
                <h1 className="font-display mt-3 text-3xl text-[#1f1a17] sm:text-4xl lg:text-5xl">
                  {product.title}
                </h1>
              </div>

              <p className="text-2xl font-semibold text-[#c19a4a]">{product.price}</p>

              <p className="text-base leading-7 text-[#5f574f]">{product.longDescription}</p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2">
                {product.highlights.map((hl) => (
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
                  href={product.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
                >
                  Shop Now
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

        {/* Product Details Tabs */}
        <section className="px-6 pb-20 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {/* Benefits */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Benefits</h3>
                <ul className="mt-5 space-y-3">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#c19a4a]" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to Use */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">How to Use</h3>
                <ol className="mt-5 space-y-3">
                  {product.howToUse.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#5f574f]">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#fdf8ef] text-xs font-semibold text-[#c19a4a] ring-1 ring-[#efe3d1]">
                        {idx + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Ingredients */}
              <div className="rounded-3xl bg-white p-8 shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80">
                <h3 className="font-display text-xl text-[#1f1a17]">Key Ingredients</h3>
                <p className="mt-5 text-sm leading-6 text-[#5f574f]">{product.ingredients}</p>
                <div className="mt-6 rounded-2xl bg-[#fdf8ef] p-4 ring-1 ring-[#efe3d1]">
                  <p className="text-xs font-medium text-[#6f655c]">
                    All K Privé products are dermatologically tested, cruelty-free, and formulated
                    without parabens or sulfates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
                  Complete Your Ritual
                </p>
                <h2 className="font-display mt-3 text-2xl text-[#1f1a17] sm:text-3xl">
                  You May Also Like
                </h2>
              </div>
              <Link
                href="/products"
                className="hidden text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f] sm:inline-flex"
              >
                View All Products →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((relProduct) => (
                <Link
                  key={relProduct.slug}
                  href={`/products/${relProduct.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_16px_40px_rgba(31,26,23,0.1)] ring-1 ring-[#f1e4cf]/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(31,26,23,0.14)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#fdf8ef]">
                    <Image
                      src={relProduct.image}
                      alt={relProduct.title}
                      fill
                      className="object-contain p-6 transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-semibold text-[#1f1a17]">{relProduct.title}</h3>
                    <p className="mt-1 text-sm text-[#c19a4a]">{relProduct.price}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link
                href="/products"
                className="text-sm font-semibold text-[#c19a4a] transition hover:text-[#8c6a2f]"
              >
                View All Products →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
