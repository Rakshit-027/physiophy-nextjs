"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

export interface ReviewItem {
  name: string;
  image: string;
  text: string;
  rating: number;
  date: string;
}

interface RecoveryTestimonialsProps {
  reviews: ReviewItem[];
}

export default function RecoveryTestimonials({
  reviews,
}: RecoveryTestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = reviews.length;

  const goTo = useCallback(
    (nextIdx: number, dir: number) => {
      setDirection(dir);
      setCurrentIndex((nextIdx + total) % total);
    },
    [total]
  );

  const next = useCallback(() => {
    goTo(currentIndex + 1, 1);
  }, [currentIndex, goTo]);

  const prev = useCallback(() => {
    goTo(currentIndex - 1, -1);
  }, [currentIndex, goTo]);

  // Auto-advance every 5.5s unless hovered or paused
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [isPaused, next, total]);

  const current = reviews[currentIndex];
  const prevReview = reviews[(currentIndex - 1 + total) % total];
  const nextReview = reviews[(currentIndex + 1) % total];

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <section
      className="w-full pt-12 sm:pt-16 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8"
      aria-label="Patient Recovery Stories"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#dcdaff] shadow-xs">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#6c68dd]">
              4.9 / 5 Google Rating · Verified Stories
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
            Real People,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] to-[#22c55e]">
              Real Recoveries
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Hear directly from patients across Nagpur who regained pain-free
            movement, strength, and independence at PhysioPhy.
          </p>
        </div>

        {/* Carousel Stage */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(e) => {
            setIsPaused(true);
            const startX = e.touches[0].clientX;
            const onMove = (ev: TouchEvent) => {
              const diff = startX - ev.touches[0].clientX;
              if (diff > 45) {
                next();
                document.removeEventListener("touchmove", onMove);
              } else if (diff < -45) {
                prev();
                document.removeEventListener("touchmove", onMove);
              }
            };
            document.addEventListener("touchmove", onMove, { passive: true });
            document.addEventListener(
              "touchend",
              () => {
                document.removeEventListener("touchmove", onMove);
                setIsPaused(false);
              },
              { once: true }
            );
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Desktop Left Preview Card */}
            <button
              type="button"
              onClick={prev}
              aria-label={`View previous review by ${prevReview.name}`}
              className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left p-5 rounded-3xl bg-white/55 backdrop-blur-sm border border-[#dcdaff]/60 opacity-70 hover:opacity-95 hover:-translate-y-1 transition-all duration-300 cursor-pointer h-56"
            >
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(prevReview.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-gray-600 line-clamp-4 leading-relaxed">
                &ldquo;{prevReview.text}&rdquo;
              </p>
              <div className="text-xs font-bold text-gray-800 truncate">
                {prevReview.name}
              </div>
            </button>

            {/* Center Active Spotlight Card */}
            <div className="lg:col-span-6 relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 36 : -36, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction > 0 ? -36 : 36, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative rounded-3xl bg-white/95 backdrop-blur-md p-6 sm:p-8 border border-[#dcdaff] shadow-[0_22px_50px_-14px_rgba(108,104,221,0.24)] overflow-hidden"
                >
                  {/* Top brand gradient accent */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#6c68dd] via-[#8b5cf6] to-[#22c55e]" />

                  {/* Decorative quote icon */}
                  <Quote className="w-10 h-10 text-[#6c68dd]/12 absolute top-5 right-6 pointer-events-none" />

                  {/* Rating + Verified Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5 mt-1">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(current.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
                      <span>Verified Patient</span>
                    </span>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="text-base sm:text-lg text-gray-800 font-medium leading-relaxed mb-6 min-h-[96px]">
                    &ldquo;{current.text}&rdquo;
                  </blockquote>

                  {/* Author Row */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {current.image && !current.image.includes("via.placeholder.com") ? (
                        <img
                          src={current.image}
                          alt={current.name}
                          className="w-11 h-11 rounded-full object-cover ring-2 ring-[#6c68dd]/25 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6c68dd] to-[#22c55e] text-white font-bold text-sm flex items-center justify-center shrink-0">
                          {getInitials(current.name)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-extrabold text-gray-900 truncate">
                          {current.name}
                        </div>
                        <div className="text-xs text-gray-500">{current.date}</div>
                      </div>
                    </div>

                    <span className="text-xs font-black text-[#6c68dd]/70 tabular-nums shrink-0">
                      {String(currentIndex + 1).padStart(2, "0")} /{" "}
                      {String(total).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Right Preview Card */}
            <button
              type="button"
              onClick={next}
              aria-label={`View next review by ${nextReview.name}`}
              className="hidden lg:flex lg:col-span-3 flex-col justify-between text-left p-5 rounded-3xl bg-white/55 backdrop-blur-sm border border-[#dcdaff]/60 opacity-70 hover:opacity-95 hover:-translate-y-1 transition-all duration-300 cursor-pointer h-56"
            >
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(nextReview.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-gray-600 line-clamp-4 leading-relaxed">
                &ldquo;{nextReview.text}&rdquo;
              </p>
              <div className="text-xs font-bold text-gray-800 truncate">
                {nextReview.name}
              </div>
            </button>
          </div>

          {/* Controls Bar: Prev · Dots · Next */}
          <div className="mt-7 flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#6c68dd] text-[#6c68dd] hover:text-white border border-[#dcdaff] shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-xs border border-[#dcdaff]/80 shadow-2xs">
              {reviews.map((r, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goTo(idx, idx > currentIndex ? 1 : -1)}
                  aria-label={`Go to testimonial ${idx + 1} by ${r.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "w-6 bg-[#6c68dd]"
                      : "w-2 bg-[#dcdaff] hover:bg-[#6c68dd]/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-[#6c68dd] text-[#6c68dd] hover:text-white border border-[#dcdaff] shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Transition Heading to Patient Videos */}
        <div className="mt-10 sm:mt-12 text-center" data-reveal="text">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
            From Pain to Power:{" "}
            <span className="text-[#6c68dd]">
              Watch How Physiotherapy Changes Lives
            </span>
          </h3>
        </div>
      </div>
    </section>
  );
}
