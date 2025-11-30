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
    <div className="relative min-h-screen bg-[#faf8f5] text-[#1f1a17]">
      <Header navLinks={navLinks} />

      <main>
        {/* Hero Section - Full Width */}
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32">
          <div className="absolute inset-0 bg-gradient-to-br from-[#fdf7ec] via-[#f7efe1] to-[#faf8f5]" />
          <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#c19a4a]/10 blur-3xl" />
          <div className="absolute left-0 bottom-0 h-72 w-72 rounded-full bg-[#f5e6cf]/50 blur-3xl" />
          
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <p className="inline-block rounded-full bg-[#c19a4a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
              Welcome to K Privé
            </p>
            <h1 className="mt-6 font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
              Beauty Services Crafted<br />For Lasting Impact
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#5f574f]">
              From expert hair styling to radiant skin treatments, we deliver end-to-end beauty solutions 
              that merge artistry, care, and elevated aesthetics.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center gap-2 rounded-full bg-[#c19a4a] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Your Visit
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#e6dccb] px-8 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                View Services
              </Link>
            </div>
          </div>
        </section>

        {/* Director Section - Side by Side */}
        <section className="py-20 px-6 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              {/* Image */}
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-[#c19a4a]/10" />
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src={aboutData.director.image}
                    alt={aboutData.director.name}
                    width={500}
                    height={600}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-4 shadow-xl">
                  <p className="text-3xl font-bold text-[#c19a4a]">10+</p>
                  <p className="text-xs text-[#5f574f]">Years Experience</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="space-y-6">
                <p className="inline-block rounded-full bg-[#c19a4a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">
                  Meet Our Director
                </p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">
                  {aboutData.director.name}
                </h2>
                <p className="text-sm font-medium uppercase tracking-wider text-[#c19a4a]">
                  {aboutData.director.role}
                </p>
                <p className="text-base leading-7 text-[#5f574f]">
                  {aboutData.director.description}
                </p>
                <div className="flex gap-4 pt-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#c19a4a] transition hover:text-[#d7b56a]"
                  >
                    Get in Touch
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Salon - Full Width Card */}
        <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-[1fr,1.5fr] lg:items-center">
              <div>
                <p className="inline-block rounded-full bg-[#c19a4a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">
                  About Us
                </p>
                <h2 className="mt-4 font-display text-3xl text-[#1f1a17] sm:text-4xl">
                  {aboutData.about.title}
                </h2>
              </div>
              <div className="space-y-4">
                <p className="text-base leading-7 text-[#5f574f]">
                  {aboutData.about.description}
                </p>
                <p className="text-base leading-7 text-[#6f655c]">
                  {aboutData.about.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us - Grid */}
        <section className="py-20 px-6 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="inline-block rounded-full bg-[#c19a4a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">
                Why Clients Choose Us
              </p>
              <h2 className="mt-4 font-display text-3xl text-[#1f1a17] sm:text-4xl">
                Elevated Beauty Paired With Care
              </h2>
            </div>
            
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#f1e4cf] bg-white p-6 transition hover:border-[#c19a4a]/30 hover:shadow-lg"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold text-[#1f1a17]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5f574f]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey Timeline - Horizontal */}
        <section className="py-20 px-6 sm:px-12 lg:px-24 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="inline-block rounded-full bg-[#c19a4a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">
                Our Journey
              </p>
              <h2 className="mt-4 font-display text-3xl text-[#1f1a17] sm:text-4xl">
                Salon Journey Timeline
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-[#5f574f]">
                From our first salon in 2018 to 5 premium locations across Mumbai
              </p>
            </div>
            
            <div className="mt-12 relative">
              {/* Timeline Line */}
              <div className="absolute left-0 right-0 top-1/2 hidden h-0.5 -translate-y-1/2 bg-gradient-to-r from-[#c19a4a]/20 via-[#c19a4a] to-[#c19a4a]/20 lg:block" />
              
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
                {aboutData.timeline.map((item, index) => (
                  <div key={item.location} className="relative text-center">
                    {/* Dot */}
                    <div className="relative z-10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#c19a4a] bg-white text-xl shadow-lg">
                      {item.icon}
                    </div>
                    <div className="rounded-xl border border-[#f1e4cf] bg-[#fdf8ef] p-4">
                      <p className="text-xs font-semibold text-[#c19a4a]">{item.date}</p>
                      <h3 className="mt-1 font-semibold text-[#1f1a17]">{item.location}</h3>
                      <p className="mt-1 text-xs text-[#5f574f]">Branch #{index + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Opening Hours & Contact - Side by Side */}
        <section className="py-20 px-6 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Opening Hours */}
              <div className="rounded-3xl bg-[#1f1a17] p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">Visit Us</p>
                <h3 className="mt-2 text-2xl font-semibold">Opening Hours</h3>
                <div className="mt-6 space-y-3">
                  {aboutData.openingHours.map((item) => (
                    <div key={item.branch} className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-sm text-white/80">{item.branch}</span>
                      <span className="text-sm font-medium text-[#c19a4a]">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#f1e4cf] bg-white p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c19a4a]">Call Us</p>
                  <div className="mt-4 space-y-3">
                    {aboutData.contact.phones.slice(0, 3).map((phone) => (
                      <div key={phone.branch} className="flex items-center justify-between">
                        <span className="text-sm text-[#5f574f]">{phone.branch}</span>
                        <a href={`tel:${phone.tel}`} className="text-sm font-semibold text-[#c19a4a] hover:underline">
                          {phone.number}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={`mailto:${aboutData.contact.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#f1e4cf] bg-white p-4 transition hover:border-[#c19a4a]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c19a4a]/10">
                      <svg className="h-5 w-5 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#5f574f]">Email</p>
                      <p className="text-sm font-medium text-[#1f1a17]">Write to us</p>
                    </div>
                  </a>
                  <a
                    href={aboutData.contact.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-[#f1e4cf] bg-white p-4 transition hover:border-[#c19a4a]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c19a4a]/10">
                      <svg className="h-5 w-5 text-[#c19a4a]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-[#5f574f]">Instagram</p>
                      <p className="text-sm font-medium text-[#1f1a17]">Follow us</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 sm:px-12 lg:px-24 bg-gradient-to-br from-[#1f1a17] to-[#3d342d]">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              Ready to Elevate Your Look?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
              Book your appointment today and experience the K Privé difference. 
              Our expert team is ready to transform your vision into reality.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-a-visit"
                className="inline-flex items-center gap-2 rounded-full bg-[#c19a4a] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              >
                Book Appointment
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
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
