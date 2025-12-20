'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { HeroSlide } from "@/data/home";

type HeroCarouselProps = {
  slides: HeroSlide[];
  autoplayDelay: number;
};

export function HeroCarousel({ slides, autoplayDelay }: HeroCarouselProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const slideCount = slides.length;

  useEffect(() => {
    if (slideCount <= 1) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches || isPaused) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveSlide((previous) => (previous + 1) % slideCount);
    }, autoplayDelay);

    return () => window.clearInterval(timer);
  }, [slideCount, autoplayDelay, isPaused]);

  const goToSlide = (index: number) => {
    setDirection(index > activeSlide ? 1 : -1);
    setActiveSlide((index + slideCount) % slideCount);
  };

  const handlePrevious = () => {
    setDirection(-1);
    goToSlide(activeSlide - 1);
  };
  
  const handleNext = () => {
    setDirection(1);
    goToSlide(activeSlide + 1);
  };
  
  const pauseCarousel = () => setIsPaused(true);
  const resumeCarousel = () => setIsPaused(false);

  const activeSlideData = slides[activeSlide];
  const activeTheme = activeSlideData?.type === "content" ? "light" : "dark";

  const controlButtonClass =
    activeTheme === "light"
      ? "inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#c19a4a] text-2xl text-white transition hover:bg-[#a8874a] shadow-lg hover:scale-110"
      : "inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-2xl text-white backdrop-blur transition hover:bg-white/30 shadow-lg hover:scale-110";

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 800 : -800,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -800 : 800,
      opacity: 0,
    }),
  };

  const springTransition = ({
    type: "tween" as const,
    duration: 0.5,
    ease: "easeInOut",
  } as unknown) as any;

  return (
    <section id="home" className="px-0 pb-10 sm:pb-20">
      <div className="relative">
        <div
          className="group relative min-h-[96svh] sm:min-h-[calc(98vh)] w-full overflow-hidden bg-[#fdf9f3]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured experiences"
          aria-live="polite"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.article
              key={activeSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={springTransition}
              className="absolute inset-0 flex items-center justify-center"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -10000) {
                  handleNext();
                } else if (swipe > 10000) {
                  handlePrevious();
                }
              }}
            >
              {(() => {
                const slide = slides[activeSlide];
                const isContent = slide.type === "content";
                
                return (
                  <>
                    <div className="absolute inset-0">
                      {slide.type === "video" ? (
                        <video
                          className="h-full w-full object-cover"
                          src={slide.src}
                          poster={slide.poster}
                          muted
                          loop
                          playsInline
                          autoPlay
                          preload="auto"
                        />
                      ) : null}
                      {slide.type === "image" ? (
                        <Image
                          src={slide.src}
                          alt={slide.title}
                          fill
                          className="object-cover"
                          priority={activeSlide === 0}
                          sizes="100vw"
                        />
                      ) : null}
                      {slide.type === "content" ? (
                        <>
                          <div className="h-full w-full bg-gradient-to-br from-[#fdf9f3] via-[#f8f2e8] to-[#f5efe3]" />
                          <motion.div 
                            className="pointer-events-none absolute right-[-10%] top-[10%] h-96 w-96 rounded-full bg-gradient-to-br from-[#c19a4a]/20 to-[#d4af65]/10 blur-3xl"
                            animate={{
                              scale: [1, 1.2, 1],
                              x: [0, 50, 0],
                              y: [0, 30, 0],
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />
                          <motion.div 
                            className="pointer-events-none absolute left-[-5%] top-[40%] h-80 w-80 rounded-full bg-gradient-to-br from-[#f5e6cf]/30 to-[#c19a4a]/15 blur-3xl"
                            animate={{
                              scale: [1, 1.3, 1],
                              x: [0, -40, 0],
                              y: [0, 50, 0],
                            }}
                            transition={{
                              duration: 5,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 1,
                            }}
                          />
                          <motion.div 
                            className="pointer-events-none absolute right-[15%] bottom-[15%] h-72 w-72 rounded-full bg-gradient-to-br from-[#d4af65]/20 to-[#c19a4a]/10 blur-3xl"
                            animate={{
                              scale: [1, 1.1, 1],
                              x: [0, 30, 0],
                              y: [0, -40, 0],
                            }}
                            transition={{
                              duration: 6,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 2,
                            }}
                          />
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-black/40" />
                      )}
                    </div>

                    {/* Conditional Layout based on slide index */}
                    {activeSlide === 0 ? (
                      // First slide - Split layout (text left, boxes right)
                      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-4 sm:py-8">
                        <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                          {/* Left side - Text content */}
                          <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ ...springTransition, delay: 0.2 }}
                            className="text-center lg:text-left"
                          >
                            <motion.span 
                              initial={{ opacity: 0, y: -20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ ...springTransition, delay: 0.3 }}
                              className={`inline-block text-sm font-semibold uppercase tracking-wider ${isContent ? "text-[#c19a4a]" : "text-white/80"}`}
                            >
                              {slide.eyebrow}
                            </motion.span>
                            
                            <motion.h1 
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ ...springTransition, delay: 0.4 }}
                              className={`mt-2 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl ${isContent ? "text-[#1f1a17]" : "text-white"}`}
                            >
                              {slide.title}
                            </motion.h1>
                            
                            <motion.p 
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ ...springTransition, delay: 0.5 }}
                              className={`mt-3 text-sm leading-relaxed sm:text-base ${isContent ? "text-[#5f574f]" : "text-white/90"}`}
                            >
                              {slide.description}
                            </motion.p>

                            <motion.div 
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ ...springTransition, delay: 0.6 }}
                              className="mt-4 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4 sm:justify-center lg:justify-start"
                            >
                              {slide.cta ? (
                                <Link
                                  href={slide.cta.href}
                                  target={slide.cta.external ? "_blank" : undefined}
                                  rel={slide.cta.external ? "noreferrer" : undefined}
                                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#c19a4a] px-6 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-[#a8874a] hover:scale-105 hover:shadow-2xl sm:px-8 sm:py-4 sm:text-base">
                                >
                                  {slide.cta.label}
                                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                                    →
                                  </span>
                                </Link>
                              ) : null}
                              {slide.secondaryCta ? (
                                <Link
                                  href={slide.secondaryCta.href}
                                  target={slide.secondaryCta.external ? "_blank" : undefined}
                                  rel={slide.secondaryCta.external ? "noreferrer" : undefined}
                                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#c19a4a] bg-white/80 backdrop-blur px-8 py-4 text-base font-bold text-[#c19a4a] transition hover:bg-[#c19a4a] hover:text-white hover:scale-105"
                                >
                                  {slide.secondaryCta.label}
                                </Link>
                              ) : null}
                            </motion.div>
                          </motion.div>

                          {/* Right side - Offer boxes */}
                          {slide.stats ? (
                            <motion.div 
                              initial={{ opacity: 0, x: 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ ...springTransition, delay: 0.3 }}
                              className="grid grid-cols-2 gap-4 sm:gap-6"
                            >
                              {slide.stats.map((stat, idx) => {
                                const icons = ["🎁", "🎉", "💎", "✨"];
                                return (
                                  <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.8, y: 30 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{ 
                                      ...springTransition, 
                                      delay: 0.5 + idx * 0.1 
                                    }}
                                    whileHover={{ 
                                      scale: 1.05,
                                      rotate: [0, -2, 2, 0],
                                      transition: { duration: 0.3 }
                                    }}
                                    className="group relative overflow-hidden rounded-2xl border-2 border-[#e8d9c0] bg-gradient-to-br from-white via-white to-[#fdfbf7] p-3 sm:p-5 shadow-xl transition-all hover:shadow-2xl hover:border-[#c19a4a]"
                                  >
                                    <motion.div 
                                      className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-full bg-[#c19a4a]/10 blur-2xl"
                                      whileHover={{ scale: 1.5, opacity: 0.2 }}
                                    />
                                    <div className="relative">
                                      <motion.div 
                                        className="mb-2 flex items-center justify-center sm:mb-3"
                                        whileHover={{ 
                                          scale: 1.2,
                                          rotate: [0, -10, 10, 0],
                                        }}
                                        transition={{ duration: 0.5 }}
                                      >
                                        <span className="text-3xl sm:text-5xl drop-shadow-lg">{icons[idx]}</span>
                                      </motion.div>
                                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#c19a4a] sm:text-xs">
                                        {stat.label}
                                      </p>
                                      <p className="mt-1 text-lg font-black text-[#1f1a17] sm:text-2xl sm:mt-2">
                                        {stat.value}
                                      </p>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </motion.div>
                          ) : null}
                        </div>
                      </div>
                    ) : (
                      // Second slide - Centered layout (old style)
                      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-4 sm:py-8 text-center">
                        <motion.span 
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...springTransition, delay: 0.2 }}
                          className={`text-xs font-medium uppercase tracking-wider ${isContent ? "text-[#c19a4a]" : "text-white/80"}`}
                        >
                          {slide.eyebrow}
                        </motion.span>
                        
                        <motion.h1 
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...springTransition, delay: 0.3 }}
                          className={`mt-2 text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl ${isContent ? "text-[#1f1a17]" : "text-white"}`}
                        >
                          {slide.title}
                        </motion.h1>
                        
                        <motion.p 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...springTransition, delay: 0.4 }}
                          className={`mx-auto mt-3 max-w-2xl text-xs sm:text-base ${isContent ? "text-[#5f574f]" : "text-white/90"}`}
                        >
                          {slide.description}
                        </motion.p>

                        {slide.stats ? (
                          <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...springTransition, delay: 0.5 }}
                            className="mt-4 sm:mt-8 grid grid-cols-2 gap-2 px-2 sm:gap-3 sm:px-0 md:grid-cols-4"
                          >
                            {slide.stats.map((stat, idx) => {
                              const icons = ["🎁", "🎉", "💎", "✨"];
                              return (
                                <motion.div
                                  key={stat.label}
                                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  transition={{ 
                                    ...springTransition, 
                                    delay: 0.6 + idx * 0.1 
                                  }}
                                  whileHover={{ 
                                    scale: 1.05,
                                    rotate: [0, -2, 2, 0],
                                    transition: { duration: 0.3 }
                                  }}
                                  className="group relative overflow-hidden rounded-xl border-2 border-[#e8d9c0] bg-gradient-to-br from-white to-[#fdfbf7] px-2 py-3 sm:px-4 sm:py-4 shadow-lg transition-all hover:shadow-2xl hover:border-[#c19a4a] hover:from-[#fdfbf7] hover:to-white"
                                >
                                  <div className="absolute top-0 right-0 -mt-4 -mr-4 h-20 w-20 rounded-full bg-[#c19a4a]/5 blur-2xl transition-all group-hover:bg-[#c19a4a]/10" />
                                  <div className="relative">
                                    <motion.div 
                                      className="mb-1 flex items-center justify-center sm:mb-2"
                                      whileHover={{ 
                                        scale: 1.2,
                                        rotate: [0, -10, 10, 0],
                                      }}
                                      transition={{ duration: 0.5 }}
                                    >
                                      <span className="text-xl sm:text-3xl filter drop-shadow-lg">{icons[idx]}</span>
                                    </motion.div>
                                    <p className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-[#c19a4a] transition-colors group-hover:text-[#a8874a]">
                                      {stat.label}
                                    </p>
                                    <p className="mt-1 text-base font-extrabold text-[#1f1a17] sm:mt-1.5 sm:text-xl">
                                      {stat.value}
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </motion.div>
                        ) : null}

                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ ...springTransition, delay: 0.8 }}
                          className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
                        >
                          {slide.cta ? (
                            <Link
                              href={slide.cta.href}
                              target={slide.cta.external ? "_blank" : undefined}
                              rel={slide.cta.external ? "noreferrer" : undefined}
                              className="inline-flex items-center justify-center rounded-lg px-8 py-3 text-sm font-semibold transition bg-[#c19a4a] text-white hover:bg-[#a8874a]"
                            >
                              {slide.cta.label}
                              <span className="ml-2" aria-hidden="true">
                                →
                              </span>
                            </Link>
                          ) : null}
                          {slide.secondaryCta ? (
                            <Link
                              href={slide.secondaryCta.href}
                              target={slide.secondaryCta.external ? "_blank" : undefined}
                              rel={slide.secondaryCta.external ? "noreferrer" : undefined}
                              className="inline-flex items-center justify-center rounded-lg border px-8 py-3 text-sm font-semibold transition border-[#e8d9c0] text-[#1f1a17] hover:bg-[#f9f5f0]"
                            >
                              {slide.secondaryCta.label}
                            </Link>
                          ) : null}
                        </motion.div>
                      </div>
                    )}
                  </>
                );
              })()}
            </motion.article>
          </AnimatePresence>

          {slideCount > 1 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute inset-x-0 bottom-12 z-20 flex items-center justify-center gap-3 px-6"
            >
              {slides.map((_, index) => {
                  const isActive = index === activeSlide;
                  return (
                    <motion.button
                      key={`hero-indicator-${index}`}
                      type="button"
                      onClick={() => goToSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        isActive ? 'w-12 bg-[#c19a4a]' : 'w-2 bg-[#c19a4a]/30'
                      }`}
                      aria-label={`Go to slide ${index + 1} of ${slideCount}`}
                      aria-current={isActive ? "true" : undefined}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                  );
                })}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
