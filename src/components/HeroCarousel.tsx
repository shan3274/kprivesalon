'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroSlide } from "@/data/home";

type HeroCarouselProps = {
  slides: HeroSlide[];
  autoplayDelay: number;
};

export function HeroCarousel({ slides, autoplayDelay }: HeroCarouselProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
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
      setActiveSlide((previous) => (previous + 1) % slideCount);
    }, autoplayDelay);

    return () => window.clearInterval(timer);
  }, [slideCount, autoplayDelay, isPaused]);

  const goToSlide = (index: number) => {
    setActiveSlide((index + slideCount) % slideCount);
  };

  const handlePrevious = () => goToSlide(activeSlide - 1);
  const handleNext = () => goToSlide(activeSlide + 1);
  const pauseCarousel = () => setIsPaused(true);
  const resumeCarousel = () => setIsPaused(false);

  const activeSlideData = slides[activeSlide];
  const activeTheme = activeSlideData?.type === "content" ? "light" : "dark";

  const controlButtonClass =
    activeTheme === "light"
      ? "inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c19a4a]/35 bg-white text-[20px] text-[#1f1a17] shadow-[0_12px_28px_rgba(31,26,23,0.12)] transition hover:bg-[#f7e8cf] focus:outline-none focus-visible:ring focus-visible:ring-[#c19a4a]/60"
      : "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-[20px] text-white backdrop-blur transition hover:bg-white/20 focus:outline-none focus-visible:ring focus-visible:ring-white/70";

  const indicatorActiveClass = activeTheme === "light" ? "bg-[#c19a4a]" : "bg-white";
  const indicatorInactiveClass =
    activeTheme === "light"
      ? "bg-[#c19a4a]/35 hover:bg-[#c19a4a]/65"
      : "bg-white/50 hover:bg-white/70";

  return (
    <section id="home" className="-mt-32 px-0 pb-16 sm:-mt-36 lg:-mt-40">
      <div className="relative">
        <div
          className="group relative h-[calc(100vh-120px)] min-h-[640px] w-full overflow-hidden bg-[#fdf7ec]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured experiences"
          aria-live="polite"
          onPointerEnter={pauseCarousel}
          onPointerLeave={resumeCarousel}
          onPointerDown={pauseCarousel}
          onPointerUp={resumeCarousel}
          onFocusCapture={pauseCarousel}
          onBlurCapture={resumeCarousel}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeSlide;
            const isContent = slide.type === "content";

            const eyebrowClass = isContent
              ? "text-xs font-semibold uppercase tracking-[0.4em] text-[#c19a4a]"
              : "text-xs font-semibold uppercase tracking-[0.4em] text-white/70";
            const descriptionClass = isContent
              ? "max-w-2xl text-sm leading-6 text-[#5f574f] sm:text-base"
              : "max-w-xl text-sm leading-6 text-white/80 sm:text-base";
            const primaryButtonClass = isContent
              ? "inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#d7b56a]"
              : "inline-flex items-center justify-center rounded-full bg-white/20 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/30";
            const secondaryButtonClass = isContent
              ? "inline-flex items-center justify-center rounded-full border border-[#e6dccb] bg-white px-8 py-3 text-sm font-semibold text-[#1f1a17] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              : "inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-white/80 transition hover:border-white/70 hover:text-white";

            return (
              <article
                key={`${slide.title}-${index}`}
                className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-in-out ${
                  isActive
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-8 opacity-0"
                }`}
                aria-hidden={!isActive}
              >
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
                      priority={index === 0}
                      sizes="100vw"
                    />
                  ) : null}
                  {slide.type === "content" ? (
                    <div className="h-full w-full bg-gradient-to-br from-[#fff9f0] via-[#f4e7d2] to-[#fdf4e6]" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  )}
                  {slide.type === "content" ? (
                    <div className="pointer-events-none absolute right-[-14%] top-[18%] h-72 w-72 rounded-full bg-[#f4e3c4] blur-3xl" />
                  ) : null}
                </div>

                <div
                  className={`relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center gap-5 px-6 pb-12 sm:px-12 lg:px-24 ${
                    isContent
                      ? "pt-24 sm:pt-28 lg:pt-32 text-[#1f1a17]"
                      : "pt-16 sm:pt-20 lg:pt-24 text-white"
                  }`}
                >
                  <span className={eyebrowClass}>{slide.eyebrow}</span>
                  <h1
                    className={`font-display text-[30px] leading-tight sm:text-[36px] lg:text-[46px] ${
                      isContent ? "max-w-4xl" : "max-w-3xl"
                    }`}
                  >
                    {slide.title}
                  </h1>
                  <p className={descriptionClass}>{slide.description}</p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    {slide.cta ? (
                      <Link
                        href={slide.cta.href}
                        target={slide.cta.external ? "_blank" : undefined}
                        rel={slide.cta.external ? "noreferrer" : undefined}
                        className={primaryButtonClass}
                      >
                        {slide.cta.label}
                        <span className="ml-2 text-base" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    ) : null}
                    {slide.secondaryCta ? (
                      <Link
                        href={slide.secondaryCta.href}
                        target={slide.secondaryCta.external ? "_blank" : undefined}
                        rel={slide.secondaryCta.external ? "noreferrer" : undefined}
                        className={secondaryButtonClass}
                      >
                        {slide.secondaryCta.label}
                      </Link>
                    ) : null}
                  </div>
                  {slide.stats ? (
        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:max-w-4xl sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0"
                         role="list"
                    >
                      {slide.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="min-w-[180px] snap-start rounded-3xl border border-[#efe3d1] bg-white/85 p-5 shadow-[0_12px_30px_rgba(31,26,23,0.08)] backdrop-blur sm:min-w-0 sm:p-6"
                          role="listitem"
                        >
                          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">{stat.label}</p>
                          <p className="mt-2 text-xl font-semibold text-[#1f1a17] sm:mt-3 sm:text-2xl">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 px-6 pb-8 sm:flex-row sm:justify-between sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
            <div className="flex items-center gap-3">
              <button type="button" onClick={handlePrevious} className={controlButtonClass} aria-label="Previous slide">
                ‹
              </button>
              <button type="button" onClick={handleNext} className={controlButtonClass} aria-label="Next slide">
                ›
              </button>
            </div>
            <div className="flex items-center gap-3">
              {slides.map((_, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={`hero-indicator-${index}`}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive ? `w-10 ${indicatorActiveClass}` : `w-3 ${indicatorInactiveClass}`
                    }`}
                    aria-label={`Go to slide ${index + 1} of ${slideCount}`}
                    aria-current={isActive ? "true" : undefined}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
