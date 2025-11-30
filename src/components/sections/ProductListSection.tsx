import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/productsContent";

type ProductListSectionProps = {
  products: Product[];
};

export function ProductListSection({ products }: ProductListSectionProps) {
  return (
    <section className="px-6 pb-20 pt-12 sm:px-12 lg:px-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c19a4a]">Studio Edit</p>
          <h2 className="mt-3 font-display text-3xl text-[#1f1a17] sm:text-4xl">Privé Product Capsules</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f655c]">
            Retail prescriptions curated by our directors so you can extend in-salon rituals effortlessly between visits.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex w-full items-center justify-center rounded-full border border-[#c19a4a]/40 bg-white px-6 py-3 text-sm font-semibold text-[#c19a4a] transition hover:bg-[#f7e8cf] sm:w-auto"
        >
          View All Products
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_4px_16px_rgba(31,26,23,0.06)] ring-1 ring-[#f1e4cf]/50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(31,26,23,0.1)]"
          >
            <div className="relative aspect-square overflow-hidden bg-[#fafafa]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw"
              />
            </div>
            <div className="flex flex-col items-center p-3 text-center">
              <h3 className="text-sm font-medium text-[#1f1a17] line-clamp-1">{product.title}</h3>
              <div className="mt-1 flex items-center gap-1">
                <span className="text-xs text-yellow-400">★★★★★</span>
                <span className="text-xs text-[#6f655c]">{product.rating}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="text-sm font-semibold text-[#c19a4a]">{product.price}</span>
                <span className="text-xs text-[#999] line-through">{product.originalPrice}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
