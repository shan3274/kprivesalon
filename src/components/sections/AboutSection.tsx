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
      className="relative bg-[var(--bg)] py-16 lg:py-24 transition-colors"
    >
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
            {about.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--ink)] lg:text-4xl">
            {about.heading}
          </h2>

          <div className="mx-auto mt-6 space-y-3">
            {about.copy.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-[var(--ink-soft)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {statHighlights.map((stat) => (
            <div
              key={stat.label}
              className="
                rounded-2xl bg-[var(--surface)]
                border border-[var(--border)]
                p-6 text-center
              "
            >
              <p className="text-2xl font-bold text-[var(--gold)]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[var(--ink-soft)]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl"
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Signature Rituals
              </p>
              <p className="mt-2 text-sm text-white">
                Keratin glossing and contour colour directed by our creative team.
              </p>
            </div>
          </motion.div>

          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Video Card */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
              <video
                className="h-full w-full object-cover"
                src={about.video.overlay}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/55 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  Lounge Experience
                </p>
                <p className="mt-1 text-sm text-white">
                  Private lounges with curated amenities
                </p>
              </div>
            </div>

            {/* Services */}
            <div className="
              rounded-3xl bg-[var(--surface)]
              border border-[var(--border)]
              p-6
            ">
              <h3 className="text-lg font-bold text-[var(--ink)]">
                Concierge Services
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-[var(--ink-soft)]">
                {[
                  "Destination bridal planning for multi-day celebrations",
                  "On-call glam squads and at-home artistry services",
                  "Clinical-grade skincare with sensorial rituals",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--gold)] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Link
            href={about.learnMoreUrl}
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex items-center gap-2
              rounded-full border border-[var(--gold)]
              px-7 py-3 text-sm font-semibold
              text-[var(--gold)]
              hover:bg-[var(--gold)] hover:text-white
              transition-colors
            "
          >
            Learn More About Us →
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
