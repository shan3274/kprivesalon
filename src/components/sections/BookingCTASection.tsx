'use client';

import Link from "next/link";
import { motion } from "framer-motion";

export function BookingCTASection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="relative py-16 px-6 overflow-hidden bg-[var(--bg)]">
      {/* Enhanced Background decorations */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-[var(--gold)]/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-[20%] right-[8%] w-96 h-96 bg-[var(--gold-soft)]/15 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-[50%] left-[50%] w-64 h-64 bg-[var(--accent)]/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-12"
        >
          <motion.span 
            variants={fadeIn}
            className="inline-block px-4 py-2 mb-4 text-xs font-semibold tracking-[0.3em] uppercase bg-[var(--accent)]/10 text-[var(--gold)] rounded-full border border-[var(--gold)]/20"
          >
            Begin Your Transformation
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[var(--ink)] mb-4 leading-tight">
            Your Journey to Beauty<br />
            <span className="text-[var(--gold)]">Begins Here</span>
          </h2>
          <p className="text-base sm:text-lg text-[var(--ink-soft)] max-w-2xl mx-auto leading-relaxed">
            Experience the art of luxury beauty care tailored exclusively for you
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid lg:grid-cols-2 gap-8 lg:gap-10"
        >
          {/* Book Appointment Card - Premium Design */}
          <motion.div
            variants={fadeIn}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="group relative"
          >
            <Link href="/book-a-visit" className="block">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--gold)] via-[var(--gold-muted)] to-[var(--gold)] p-1 shadow-2xl group-hover:shadow-[var(--gold)]/40 transition-all duration-500">
                {/* Inner container */}
                <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[var(--gold)] to-[var(--gold-muted)] p-8 lg:p-10">
                  {/* Video Background */}
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-700"
                  >
                    <source src="/video/booking-cta-1.mp4" type="video/mp4" />
                  </video>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-transparent" />
                  
                  {/* Animated glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-transparent" />
                  </div>
                  
                  <div className="relative z-10">
                    {/* Icon with animation */}
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300"
                    >
                      <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </motion.div>

                    <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4 leading-tight">
                      Book Your Salon<br />Appointment
                    </h3>
                    
                    <p className="text-white/95 text-sm lg:text-base mb-6 leading-relaxed max-w-md">
                      Experience expert salon services with premium hair treatments, advanced skincare, and personalized styling in our luxury environment.
                    </p>

                    <div className="space-y-3 mb-8">
                      {[
                        { icon: "✨", text: "Premium Hair Treatments" },
                        { icon: "💆", text: "Advanced Skincare Solutions" },
                        { icon: "🌟", text: "Luxury Relaxation Experience" }
                      ].map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center text-white/95 text-sm"
                        >
                          <span className="text-xl mr-3">{item.icon}</span>
                          <span className="font-medium">{item.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="inline-flex items-center px-6 py-3 bg-white text-[var(--gold-muted)] rounded-full font-bold text-base group-hover:bg-white/95 group-hover:scale-105 transition-all duration-300 shadow-lg">
                      <span>Book Now</span>
                      <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Consult Experts Card - Modern Design */}
          <motion.div
            variants={fadeIn}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="group relative"
          >
            <Link href="/contact" className="block">
              <div className="relative overflow-hidden rounded-3xl bg-[var(--surface)] border-2 border-[var(--gold)]/20 p-1 shadow-2xl group-hover:border-[var(--gold)] group-hover:shadow-[var(--gold)]/30 transition-all duration-500">
                {/* Inner container */}
                <div className="relative overflow-hidden rounded-[22px] bg-[var(--bg)] p-8 lg:p-10">
                  {/* Video Background */}
                  <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-25 transition-opacity duration-700"
                  >
                    <source src="/video/booking-cta-2.mp4" type="video/mp4" />
                  </video>
                  
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/5 via-transparent to-[var(--gold-soft)]/5" />
                  
                  {/* Animated decoration */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--gold)]/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="relative z-10">
                    {/* Icon with animation */}
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--gold)]/10 border border-[var(--gold)]/20 group-hover:bg-[var(--gold)]/20 group-hover:scale-110 transition-all duration-300"
                    >
                      <svg className="w-8 h-8 text-[var(--gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </motion.div>

                    <h3 className="text-3xl lg:text-4xl font-display font-bold text-[var(--ink)] mb-4 leading-tight">
                      Consult Our<br />Experts
                    </h3>
                    
                    <p className="text-[var(--ink-soft)] text-sm lg:text-base mb-6 leading-relaxed max-w-md">
                      Get personalized beauty advice from our professional experts specializing in hair care, skincare, and styling.
                    </p>

                    <div className="space-y-3 mb-8">
                      {[
                        { icon: "💇", text: "Personalized Hair Care Advice" },
                        { icon: "🧴", text: "Expert Skincare Consultation" },
                        { icon: "✂️", text: "Professional Styling Guidance" }
                      ].map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center text-[var(--ink)] text-sm"
                        >
                          <span className="text-xl mr-3">{item.icon}</span>
                          <span className="font-medium">{item.text}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[var(--gold)] to-[var(--gold-muted)] text-white rounded-full font-bold text-base group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                      <span>Get Expert Advice</span>
                      <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
