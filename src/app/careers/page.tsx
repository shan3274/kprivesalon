import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Careers | K Privé Salon",
  description:
    "Build your career with K Privé Salon. Join Mumbai’s luxury beauty destination and grow with industry-leading professionals.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | K Privé Salon",
    description:
      "Join the K Privé Salon team. Explore exciting career opportunities in luxury beauty and wellness.",
    url: "https://kprivesalon.com/careers",
  },
};

const openings = [
  {
    role: "Senior Hair Stylist",
    type: "Full Time",
    location: "Mumbai",
    experience: "4+ Years",
  },
  {
    role: "Nail Technician",
    type: "Full Time",
    location: "Mumbai",
    experience: "2+ Years",
  },
  {
    role: "Beauty Therapist",
    type: "Full Time",
    location: "Mumbai",
    experience: "3+ Years",
  },
  {
    role: "Front Desk Executive",
    type: "Full Time",
    location: "Mumbai",
    experience: "1+ Year",
  },
];

export default function CareersPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-x-0 top-[-16rem] -z-10 h-[26rem]
        bg-gradient-to-b from-[var(--surface-soft)] via-[var(--surface-soft)] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-80 w-80
        rounded-full bg-[var(--gold)]/25 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96
        rounded-full bg-[var(--gold)]/10 blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        {/* HERO */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-5xl text-center">
            <span
              className="inline-flex items-center gap-2 rounded-full
              border border-[var(--border)]
              bg-[var(--surface-soft)]
              px-5 py-2 text-xs uppercase tracking-[0.3em]
              text-[var(--gold)]"
            >
              Careers at K Privé
            </span>

            <h1 className="mt-8 font-display text-4xl sm:text-5xl lg:text-6xl">
              Build Your Future With
              <span
                className="block bg-gradient-to-r from-[var(--gold)]
                via-[#f7dba0] to-[var(--gold)]
                bg-clip-text text-transparent"
              >
                K Privé Salon
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[var(--ink-soft)]">
              We believe luxury begins with people. Join a team that values
              craftsmanship, growth, and excellence.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="#openings"
                className="rounded-full bg-[var(--gold)]
                  px-8 py-4 text-sm font-semibold text-black hover:opacity-90"
              >
                View Openings
              </Link>

              <Link
                href="mailto:kprive.mumbai@gmail.com"
                className="rounded-full border border-[var(--border)]
                  px-8 py-4 text-sm font-semibold
                  hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                Apply via Email
              </Link>
            </div>
          </div>
        </section>

        {/* WHY WORK WITH US */}
        <section className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-3">
            {[
              ["Luxury Environment", "Work in premium salons with top-tier clientele."],
              ["Career Growth", "Training, mentorship, and long-term growth."],
              ["Creative Freedom", "Express your artistry with the best tools & products."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="rounded-3xl bg-[var(--surface)]
                  p-8 ring-1 ring-black/5 dark:ring-white/10"
              >
                <h3 className="font-display text-xl">{title}</h3>
                <p className="mt-3 text-sm text-[var(--ink-soft)]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OPEN POSITIONS */}
        <section id="openings" className="px-6 pb-28 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
                Current Openings
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                Join Our Team
              </h2>
            </div>

            <div className="grid gap-6">
              {openings.map((job) => (
                <div
                  key={job.role}
                  className="flex flex-col gap-6 rounded-3xl
                    bg-[var(--surface)]
                    p-8 ring-1 ring-black/5 dark:ring-white/10
                    sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{job.role}</h3>
                    <p className="mt-1 text-sm text-[var(--ink-soft)]">
                      {job.location} • {job.type} • {job.experience}
                    </p>
                  </div>

                  <Link
                    href={`mailto:kprive.mumbai@gmail.com?subject=Application for ${job.role}`}
                    className="inline-flex items-center justify-center
                      rounded-full bg-[var(--gold)]
                      px-6 py-3 text-sm font-semibold text-black hover:opacity-90"
                  >
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-32 sm:px-12 lg:px-24">
          <div
            className="mx-auto max-w-5xl rounded-3xl
            bg-[var(--surface-soft)]
            p-12 text-center ring-1 ring-black/5 dark:ring-white/10"
          >
            <h2 className="font-display text-3xl sm:text-4xl">
              Don’t See Your Role?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--ink-soft)]">
              We’re always looking for passionate professionals. Send us your
              resume and we’ll reach out.
            </p>

            <Link
              href="mailto:kprive.mumbai@gmail.com"
              className="mt-8 inline-flex rounded-full
                bg-[var(--gold)]
                px-10 py-4 text-sm font-semibold text-black hover:opacity-90"
            >
              Send Resume
            </Link>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
