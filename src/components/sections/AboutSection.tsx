'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { HomepageAbout } from "@/data/homepageContent";

const statHighlights = [
  { label: "Private Suites", value: "05" },
  { label: "Expert Artists", value: "38" },
  { label: "Years of Legacy", value: "7+" },
];

type AboutSectionProps = {
  about: HomepageAbout;
};

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">
            {about.eyebrow}
          </span>
          
          <h2 className="mt-3 text-3xl font-bold text-[#1f1a17] lg:text-4xl">
            {about.heading}
          </h2>
          
          <div className="mx-auto mt-6 max-w-2xl space-y-3">
            {about.copy.map((paragraph, index) => (
              <p 
                key={`${index}-${paragraph.slice(0, 12)}`}
                className="text-sm leading-relaxed text-[#5f574f]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 grid grid-cols-3 gap-4"
        >
          {statHighlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#e8d9c0] bg-[#fdfbf7] p-5 text-center"
            >
              <p className="text-2xl font-bold text-[#c19a4a]">{stat.value}</p>
              <p className="mt-1 text-xs text-[#5f574f]">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Video */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl"
          >
            <video
              className="h-full w-full object-cover"
              src={about.video.src}
              poster={about.video.overlay}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Signature Rituals</p>
              <p className="mt-2 text-sm text-white">
                Keratin glossing and contour colour directed by our creative team.
              </p>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Image Card */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={about.video.overlay}
                alt="Salon lounge"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Lounge Experience</p>
                <p className="mt-1 text-sm text-white">Private lounges with curated amenities</p>
              </div>
            </div>

            {/* Services */}
            <div className="rounded-2xl border border-[#e8d9c0] bg-[#fdfbf7] p-6">
              <h3 className="text-lg font-bold text-[#1f1a17]">Concierge Services</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#5f574f]">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#c19a4a] flex-shrink-0" />
                  <span>Destination bridal planning for multi-day celebrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#c19a4a] flex-shrink-0" />
                  <span>On-call glam squads and at-home artistry services</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#c19a4a] flex-shrink-0" />
                  <span>Clinical-grade skincare with sensorial rituals</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <Link
            href={about.learnMoreUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[#c19a4a] bg-white px-6 py-2.5 text-sm font-semibold text-[#c19a4a] transition hover:bg-[#c19a4a] hover:text-white"
          >
            Learn More About Us
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
