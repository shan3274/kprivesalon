
import Link from "next/link";
import productsData from "../../../data/products.json";

export function ProductListSection() {
  // Show only first 6 products
  const products = productsData.slice(0, 6);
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

      <div className="mt-10 overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 min-w-[600px]">
          {products.map((product) => (
            <div
              key={product.srNo}
              className="flex-shrink-0 w-56 rounded-xl bg-white shadow-[0_4px_16px_rgba(31,26,23,0.06)] ring-1 ring-[#f1e4cf]/50 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(31,26,23,0.1)] p-4"
            >
              <div className="relative aspect-square overflow-hidden bg-[#fafafa] flex items-center justify-center">
                {/* SVG sticker placeholder */}
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="32" cy="32" r="30" fill="#f7e8cf" stroke="#c19a4a" strokeWidth="3" />
                  <rect x="18" y="28" width="28" height="16" rx="4" fill="#fff" stroke="#c19a4a" strokeWidth="2" />
                  <circle cx="32" cy="36" r="4" fill="#c19a4a" />
                  <rect x="24" y="20" width="16" height="8" rx="2" fill="#c19a4a" fillOpacity="0.15" />
                  <text x="32" y="54" textAnchor="middle" fill="#c19a4a" fontSize="10" fontWeight="bold">PRODUCT</text>
                </svg>
              </div>
              <div className="flex flex-col items-center p-2 text-center">
                <h3 className="text-sm font-medium text-[#1f1a17] line-clamp-2 mb-1">{product.name}</h3>
                <span className="text-sm font-semibold text-[#c19a4a]">₹{product.mrp}</span>
                <span className="text-xs text-[#6f655c] mt-1">{product.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
