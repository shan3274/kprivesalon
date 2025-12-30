import Link from "next/link";
import productsData from "../../../data/products.json";

export function ProductListSection() {
  const products = productsData.slice(0, 6);

  return (
    <section className="px-6 pb-20 pt-14 sm:px-12 lg:px-24 bg-[var(--bg)] transition-colors duration-300"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c19a4a]">
            Studio Edit
          </p>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[var(--ink)]"
          >
            Privé Product Capsules
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--ink-soft)]"
          >
            Retail prescriptions curated by our directors so you can extend
            in-salon rituals effortlessly between visits.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-full px-6 py-3 text-sm font-semibold border border-[var(--gold)] text-[var(--gold)] bg-transparent hover:bg-[var(--gold)]/10 transition-colors duration-300"
        >
          View All Products
        </Link>
      </div>

      {/* Product slider */}
      <div className="mt-12 overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 min-w-[720px]">
          {products.map((product) => (
            <div
              key={product.srNo}
              className="group flex-shrink-0 w-60 rounded-2xl p-4 bg-[var(--surface)] ring-1 ring-[var(--border)] shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden bg-[var(--surface)] flex items-center justify-center">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="group-hover:scale-105 transition-transform duration-300"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="30"
                    fill="#f7e8cf"
                    stroke="#c19a4a"
                    strokeWidth="3"
                  />
                  <rect
                    x="18"
                    y="28"
                    width="28"
                    height="16"
                    rx="4"
                    fill="#fff"
                    stroke="#c19a4a"
                    strokeWidth="2"
                  />
                  <circle cx="32" cy="36" r="4" fill="#c19a4a" />
                  <rect
                    x="24"
                    y="20"
                    width="16"
                    height="8"
                    rx="2"
                    fill="#c19a4a"
                    fillOpacity="0.15"
                  />
                  <text
                    x="32"
                    y="54"
                    textAnchor="middle"
                    fill="#c19a4a"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    PRODUCT
                  </text>
                </svg>
              </div>

              <div className="mt-4 flex flex-col items-center text-center">
                <h3 className="text-sm font-medium text-[var(--ink)] line-clamp-2">
                  {product.name}
                </h3>

                <span className="mt-1 text-sm font-semibold text-[var(--gold)]">
                  ₹{product.mrp}
                </span>

                <span className="mt-1 text-xs text-[var(--ink-soft)]">
                  {product.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
