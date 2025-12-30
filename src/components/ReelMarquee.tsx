"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReelHighlight } from "@/data/home";

const SCROLL_SPEED = 0.45;

type ReelMarqueeProps = {
  reels: ReelHighlight[];
};

export function ReelMarquee({ reels }: ReelMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const marqueeItems = useMemo(() => [...reels, ...reels], [reels]);
  const activeReel = reels[activeIndex];

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reels.length === 0) return;

    let frameId: number;
    const totalScrollableWidth = container.scrollWidth / 2;

    const step = () => {
      if (!isPaused) {
        container.scrollLeft += SCROLL_SPEED;
        if (container.scrollLeft >= totalScrollableWidth) {
          container.scrollLeft = 0;
        }
      }
      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused, reels.length]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = 0;
    }
  }, [reels.length]);

  return (
    <section className="px-6 pb-24 sm:px-12 lg:px-24 bg-[var(--bg)] transition-colors">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
              Privé Reels
            </p>

            <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
              {activeReel.title}
            </h2>
          </div>

          <Link
            href="https://www.instagram.com/kprivesalon/"
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex items-center justify-center rounded-full
              border border-[var(--border)]
              px-6 py-3 text-sm font-semibold
              text-[var(--ink-soft)]
              hover:border-[var(--gold)]
              hover:text-[var(--gold)]
              transition-colors
            "
          >
            Follow On Instagram ↗
          </Link>
        </div>

        <p className="max-w-3xl text-sm leading-6 text-[var(--ink-soft)]">
          {activeReel.description}
        </p>

        {/* Marquee */}
        <div
          ref={containerRef}
          className="scrollbar-hide -mx-2 flex gap-5 overflow-x-auto px-2 py-2"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {marqueeItems.map((reel, index) => {
            const logicalIndex = index % reels.length;

            return (
              <Link
                key={`${reel.href}-${index}`}
                href={reel.href}
                target="_blank"
                rel="noreferrer"
                className="
                  group relative w-52 flex-shrink-0
                  transition-all duration-300
                  hover:-translate-y-1
                  sm:w-56 md:w-64
                "
                onMouseEnter={() => setActiveIndex(logicalIndex)}
                onFocus={() => {
                  setActiveIndex(logicalIndex);
                  setIsPaused(true);
                }}
                onBlur={() => setIsPaused(false)}
              >
                <div
                  className={`
                    relative aspect-[9/16] overflow-hidden
                    rounded-[28px] p-[1.5px]
                    bg-gradient-to-br ${reel.accent}
                    shadow-[0_18px_46px_rgba(0,0,0,0.35)]
                  `}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-black">
                    <video
                      className="
                        h-full w-full object-cover
                        scale-[1.08]
                        transition-transform duration-500 ease-out
                        group-hover:scale-[1.12]
                        pointer-events-none
                      "
                      src={reel.videoSrc}
                      muted
                      loop
                      playsInline
                      autoPlay
                      preload="metadata"
                    />

                    {/* Overlays */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition duration-300 group-hover:opacity-40" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent" />

                    <span className="pointer-events-none absolute bottom-5 left-5 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                      Play Reel →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
