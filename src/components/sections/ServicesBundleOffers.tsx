import Link from "next/link";

export function ServicesBundleOffers() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black via-[#0a0a0a] to-black py-16 px-6 sm:py-20 lg:py-24">
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Golden accent lines */}
        <div className="absolute left-[-10%] top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-amber-500/5 to-transparent skew-x-12" />
        <div className="absolute right-[-10%] top-0 h-full w-1/3 bg-gradient-to-l from-transparent via-amber-500/5 to-transparent -skew-x-12" />
        {/* Stars pattern */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-amber-400/60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 15 + 8}px`,
              }}
            >
              ✨
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Offers Stack */}
        <div className="space-y-6">
          {/* 3 Services */}
          <div className="mx-auto max-w-md rounded-2xl bg-gradient-to-r from-amber-600/90 to-amber-700/90 px-6 py-3 shadow-2xl backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-wider text-amber-100 sm:text-base">
              3 Services
            </p>
            <p className="mt-1 text-xl font-bold text-white sm:text-2xl">
              Flat 20% Off
            </p>
          </div>

          {/* 5 Services */}
          <div className="mx-auto max-w-lg rounded-2xl bg-gradient-to-r from-amber-600 to-amber-700 px-8 py-4 shadow-2xl">
            <p className="text-2xl font-bold text-amber-100 sm:text-3xl lg:text-4xl">
              5 SERVICES
            </p>
            <p className="mt-1 text-xl font-bold text-white sm:text-2xl lg:text-3xl">
              FLAT 25% OFF
            </p>
          </div>

          {/* 7 Services */}
          <div className="mx-auto max-w-2xl rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 px-10 py-5 shadow-2xl">
            <p className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              7 SERVICES
            </p>
            <p className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              FLAT 30% OFF
            </p>
          </div>

          {/* 10 Services - Biggest */}
          <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-r from-amber-400 to-amber-500 px-12 py-8 shadow-2xl">
            <p className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              10 SERVICES
            </p>
            <p className="mt-3 text-3xl font-bold text-amber-900 sm:text-4xl lg:text-5xl">
              FLAT 40% OFF
            </p>
          </div>

          {/* New Clients Offer */}
          <div className="mx-auto max-w-4xl rounded-3xl border-4 border-amber-500 bg-white px-8 py-6 shadow-2xl">
            <p className="text-2xl font-bold uppercase text-[#1a2744] sm:text-3xl lg:text-4xl">
              Flat 20% Off for New Clients
            </p>
          </div>
        </div>

        {/* Store Location */}
        <div className="mt-12">
          <p className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
            Valid only at the{" "}
            <Link 
              href="/our-branches/agripada" 
              className="text-white underline decoration-amber-400 decoration-2 underline-offset-4 transition hover:text-amber-400"
            >
              Agripada store
            </Link>
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <Link
            href="/book-a-visit"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-10 py-4 text-lg font-bold text-white shadow-2xl transition hover:from-amber-600 hover:to-amber-700 hover:shadow-amber-500/30"
          >
            Book Your Services Now
            <span className="ml-2 text-xl" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
