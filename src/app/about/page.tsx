import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { branches, navLinks, quickLinks } from "@/data/home";
import aboutData from "../../../data/about.json";

export const metadata: Metadata = {
  title: aboutData.meta.title,
  description: aboutData.meta.description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: aboutData.meta.title,
    description: aboutData.meta.description,
    url: "https://kprivesalon.com/about",
  },
};

const whyChooseUs = [
  {
    icon: "✨",
    title: "Expert Stylists",
    description: "Decade of experience in hair, skin & bridal artistry",
  },
  {
    icon: "🏆",
    title: "Premium Products",
    description: "Only the finest international brands for lasting results",
  },
  {
    icon: "💎",
    title: "Luxury Experience",
    description: "Relaxing ambiance designed for your comfort",
  },
  {
    icon: "🎯",
    title: "Personalized Care",
    description: "Tailored treatments matching your unique style",
  },
  {
    icon: "⏰",
    title: "Flexible Timing",
    description: "Open 7 days a week for your convenience",
  },
  {
    icon: "🌟",
    title: "5 Locations",
    description: "Premium salons across South Mumbai",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header navLinks={navLinks} />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative min-h-[70vh] flex items-center justify-center pt-32 overflow-hidden bg-[var(--ink)] text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1f1a17] to-black opacity-95" />
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <p className="inline-block rounded-full bg-[var(--gold)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
              Welcome to K Privé
            </p>
            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Beauty Services Crafted
              <br />
              For Lasting Impact
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
              From expert hair styling to radiant skin treatments, we deliver
              end-to-end beauty solutions that merge artistry, care, and
              elevated aesthetics.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="rounded-full bg-[var(--gold)] px-8 py-3.5 text-sm font-semibold text-black hover:opacity-90"
              >
                Book Your Visit
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>

        {/* ================= DIRECTOR ================= */}
        <section className="py-24 px-6 sm:px-12 lg:px-24 bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl grid gap-14 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-[var(--gold)]/10" />
              <div className="relative overflow-hidden rounded-3xl shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
                  <Image
                    src={aboutData.director.image}
                    alt={aboutData.director.name}
                    fill
                    className="object-cover "
                    priority
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
                Meet Our Director
              </p>
              <h2 className="font-display text-3xl sm:text-4xl">
                {aboutData.director.name}
              </h2>
              <p className="uppercase tracking-wider text-sm text-[var(--gold)]">
                {aboutData.director.role}
              </p>
              <p className="text-base leading-7 text-[var(--ink-soft)]">
                {aboutData.director.description}
              </p>
              <Link
                href="/contact"
                className="inline-flex text-sm font-semibold text-[var(--gold)]"
              >
                Get in Touch →
              </Link>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="py-24 px-6 sm:px-12 lg:px-24 bg-[var(--bg)]">
          <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[1fr,1.5fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
                About Us
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl">
                {aboutData.about.title}
              </h2>
            </div>
            <div className="space-y-5 text-[var(--ink-soft)]">
              <p className="text-base leading-7">
                {aboutData.about.description}
              </p>
              <p className="text-base leading-7">{aboutData.about.location}</p>
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE ================= */}
        <section className="py-24 px-6 sm:px-12 lg:px-24 bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
              Why Clients Choose Us
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Elevated Beauty Paired With Care
            </h2>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        {/* CTA Section */}
        <section className="relative py-24 px-6 sm:px-12 lg:px-24 bg-[var(--bg-dark)]">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/90 to-black" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
              Book Your Experience
            </p>

            <h2 className="mt-4 font-display text-3xl sm:text-4xl text-white">
              Ready to Elevate Your Look?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
              Book your appointment today and experience the K Privé difference.
              Our expert team is ready to transform your vision into reality.
            </p>

            <div className="mt-10 flex justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="
          rounded-full bg-[var(--gold)]
          px-8 py-3.5
          text-sm font-semibold text-black
          hover:opacity-90 transition
        "
              >
                Book Appointment
              </Link>

              <Link
                href="/contact"
                className="
          rounded-full border border-white/30
          px-8 py-3.5
          text-sm font-semibold text-white
          hover:bg-white/10 transition
        "
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

        <BranchesSection branches={branches} />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
