import Link from "next/link";

export function GlowUpBumperDeals() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black via-[#0a0a0a] to-black py-16 px-6 sm:py-20 lg:py-24">
      {/* Decorative Background Elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Snowflakes pattern */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-white/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
              }}
            >
              ❄
            </div>
          ))}
        </div>
        {/* String lights effect */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-amber-500/5 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-block rounded-3xl bg-gradient-to-r from-[#3d4a6b] to-[#4a5571] px-8 py-4 shadow-2xl">
            <h2 className="text-xl font-bold uppercase tracking-widest text-white sm:text-2xl">
              Glow Up
            </h2>
            <p className="text-lg font-semibold uppercase tracking-wider text-white/90 sm:text-xl">
              Bumper Deals
            </p>
          </div>
        </div>

        {/* Offers Stack */}
        <div className="space-y-6">
          {/* Monday Offer */}
          <div className="mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-[#3d4a6b] to-[#4a5571] px-8 py-4 shadow-2xl">
            <h3 className="text-3xl font-bold text-amber-400 sm:text-4xl lg:text-5xl">
              MONDAY
            </h3>
            <p className="mt-1 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              FLAT 30% OFF
            </p>
          </div>

          {/* Tuesday Offer */}
          <div className="mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-[#4a5571] to-[#5c6785] px-8 py-4 shadow-2xl">
            <h3 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              TUESDAY
            </h3>
            <p className="mt-1 text-2xl font-bold text-white/90 sm:text-3xl lg:text-4xl">
              FLAT 30% OFF
            </p>
          </div>

          {/* Membership Offer - Biggest */}
          <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-r from-[#2c3a52] to-[#3d4a6b] px-10 py-8 shadow-2xl">
            <p className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              FLAT 50% OFF
            </p>
            <p className="mt-2 text-2xl font-bold text-amber-400 sm:text-3xl lg:text-4xl">
              ON MEMBERSHIP
            </p>
          </div>

          {/* New Clients Offer */}
          <div className="mx-auto max-w-4xl rounded-3xl border-4 border-[#3d4a6b] bg-white px-8 py-6 shadow-2xl">
            <p className="text-2xl font-bold uppercase text-[#2c3a52] sm:text-3xl lg:text-4xl">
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
            Book Your Appointment Now
            <span className="ml-2 text-xl" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
