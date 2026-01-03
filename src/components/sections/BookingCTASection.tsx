'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";

export function BookingCTASection() {
  return (
    <section className="py-20 px-6 bg-[var(--bg)]">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Book Appointment Card */}
          <Link href="/book-a-visit" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="h-full p-8 rounded-2xl bg-[var(--gold)] hover:bg-[var(--gold-hover)] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <svg className="w-6 h-6 text-white/80 group-hover:translate-x-1 group-hover:text-white transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-display font-semibold text-white mb-3">
                Book Appointment
              </h3>
              
              <p className="text-white/90 text-sm leading-relaxed">
                Reserve your slot for premium salon services. Available across all our Mumbai locations.
              </p>
            </motion.div>
          </Link>

          {/* Contact Experts Card */}
          <Link href="/contact" className="group">
            <motion.div
              whileHover={{ y: -4 }}
              className="h-full p-8 rounded-2xl bg-white dark:bg-[#141414] border border-[var(--border)] hover:border-[var(--gold)] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[var(--gold)]/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[var(--gold)]" />
                </div>
                <svg className="w-6 h-6 text-[var(--ink-soft)] group-hover:translate-x-1 group-hover:text-[var(--gold)] transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-display font-semibold text-[var(--ink)] mb-3">
                Consult Experts
              </h3>
              
              <p className="text-[var(--ink-soft)] text-sm leading-relaxed">
                Get personalized beauty advice from our professional team of experts.
              </p>
            </motion.div>
          </Link>

        </div>
      </div>
    </section>
  );
}
