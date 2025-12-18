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

  return (
    <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-b from-[#fdf9f3] to-white">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-[10%] w-64 h-64 bg-[#c19a4a]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-[10%] w-96 h-96 bg-[#f5e6cf]/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1f1a17] mb-4">
            Your Journey to Beauty Begins Here
          </h2>
          <p className="text-lg text-[#5f574f] max-w-2xl mx-auto">
            Choose your path to transformation with K Privé Salon
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Book Appointment Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            whileHover={{ scale: 1.02, y: -8 }}
            transition={{ duration: 0.3 }}
            className="group"
          >
            <Link href="/book-a-visit" className="block">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c19a4a] to-[#a8874a] p-10 shadow-2xl transition-all duration-300 group-hover:shadow-[#c19a4a]/30">
                {/* Video Background */}
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300"
                >
                  <source src="/video/booking-cta-1.mp4" type="video/mp4" />
                </video>
                
                {/* Blurry Black Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">
                    Book Your Salon Appointment
                  </h3>
                  
                  <p className="text-white/90 text-base mb-6 leading-relaxed drop-shadow-md">
                    Experience expert salon services including premium hair treatments, advanced skincare, and personalized styling in our luxury environment.
                  </p>

                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Premium Hair Treatments</span>
                    </li>
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Advanced Skincare Solutions</span>
                    </li>
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Luxury Relaxation Experience</span>
                    </li>
                  </ul>

                  <div className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform">
                    <span className="text-lg">Book Now</span>
                    <svg className="w-6 h-6 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Consult Experts Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            whileHover={{ scale: 1.02, y: -8 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="group"
          >
            <Link href="/contact" className="block">
              <div className="relative overflow-hidden rounded-3xl bg-white border-2 border-[#e8d9c0] p-10 shadow-2xl transition-all duration-300 group-hover:shadow-[#c19a4a]/20 group-hover:border-[#c19a4a]">
                {/* Video Background */}
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-300"
                >
                  <source src="/video/booking-cta-2.mp4" type="video/mp4" />
                </video>
                
                {/* Blurry Black Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#c19a4a]/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#f5e6cf]/30 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#c19a4a]/10 group-hover:bg-[#c19a4a]/20 group-hover:scale-110 transition-all">
                    <svg className="w-8 h-8 text-[#c19a4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-md">
                    Consult Our Experts
                  </h3>
                  
                  <p className="text-white/90 text-base mb-6 leading-relaxed drop-shadow-sm">
                    Get personalized beauty advice from our professional experts specializing in hair care, skincare, and styling before choosing your perfect service.
                  </p>

                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0 text-[#c19a4a]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Personalized Hair Care Advice</span>
                    </li>
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0 text-[#c19a4a]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Expert Skincare Consultation</span>
                    </li>
                    <li className="flex items-center text-white/90">
                      <svg className="w-5 h-5 mr-3 flex-shrink-0 text-[#c19a4a]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Professional Styling Guidance</span>
                    </li>
                  </ul>

                  <div className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform">
                    <span className="text-lg">Get Expert Advice</span>
                    <svg className="w-6 h-6 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
