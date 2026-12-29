"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { verticalBrandsData } from "./careData";

export default function VerticalBrandsEditorial() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="vertical-brands"
      aria-labelledby="vertical-brands-heading"
      className="relative scroll-mt-28 mt-10 sm:mt-14 rounded-2xl bg-[#f9f8f5] border border-[#e6e0d6] overflow-hidden"
    >
      {/* Minimal outer-edge green accent — keeps cards visually dominant */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-[#16a34a]/[0.045] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 w-72 h-72 rounded-full bg-[#144a35]/[0.04] blur-3xl"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 py-9 sm:py-11">
        {/* Centered Editorial Heading */}
        <header className="text-center max-w-xl mx-auto mb-8">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#144a35] mb-2">
            Physiophy Specialised Care
          </p>
          <h2
            id="vertical-brands-heading"
            className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-[#18221e] tracking-[-0.02em] leading-[1.15]"
          >
            Specialised Care. Designed Around You.
          </h2>
          <p className="text-sm text-[#525d57] leading-relaxed mt-2">
            Dedicated clinical programs tailored for every life stage.
          </p>
        </header>

        {/* Exactly TWO Equal Compact Editorial Cards Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {verticalBrandsData.map((brand, idx) => {
            const Icon = brand.icon;
            const isHerr = brand.id === "her-health";
            const exploreHref = isHerr ? "/herr-health" : "/agewell-50";
            const exploreLabel = isHerr
              ? "Explore Herr Health"
              : "Explore AgeWell 50+";
            const highlights = brand.modalDetails.keyPrograms.slice(0, 3);
            const objectPos = isHerr ? "object-[center_22%]" : "object-[center_18%]";

            return (
              <motion.article
                key={brand.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={
                  prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                className="group bg-white rounded-2xl border border-[#e5dfd5] shadow-[0_8px_30px_-20px_rgba(15,23,42,0.14)] hover:shadow-[0_24px_52px_-24px_rgba(20,74,53,0.22)] hover:border-[#d5cec2] transition-[box-shadow,border-color] duration-300 flex flex-col h-full overflow-hidden"
              >
                {/* Compact Landscape Photography */}
                <div className="relative h-[200px] sm:h-[220px] lg:h-[235px] w-full overflow-hidden bg-[#ece7de] shrink-0">
                  <Image
                    src={brand.image}
                    alt={`${brand.brandName} ${brand.byline} — ${brand.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover ${objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0c1712]/86 via-[#0c1712]/28 to-transparent"
                  />

                  {/* Small Subtle Category Label */}
                  <div className="absolute top-4 left-5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/95 text-[#1f2c26] shadow-xs">
                      <Icon
                        aria-hidden="true"
                        className="w-3.5 h-3.5 text-[#144a35] shrink-0"
                      />
                      {brand.category}
                    </span>
                  </div>

                  {/* Elegant Specialty Title Over Image */}
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <h3 className="font-serif text-3xl sm:text-[2rem] font-semibold tracking-tight leading-none">
                        {brand.brandName}
                      </h3>
                      <span className="text-xs font-medium tracking-wide text-white/80">
                        {brand.byline}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Compact Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  {/* Compact Refined Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3.5">
                    {brand.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#f6f4ef] text-[#334039] border border-[#e6e0d6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-[13.5px] text-[#4c5852] leading-relaxed mb-4">
                    {brand.summary}
                  </p>

                  {/* Three Key Service Highlights */}
                  <ul className="space-y-2 pt-3.5 border-t border-[#efeae2] mb-5">
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-[#27332d]"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#16a34a] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Aligned Equal-Height Action Buttons */}
                  <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3.5 border-t border-[#efeae2]">
                    <Link
                      href={isHerr ? "/herr-health#book" : "/agewell-50#book"}
                      className="min-h-[42px] w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-medium text-white bg-[#16a34a] hover:bg-[#15803d] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:ring-offset-2"
                    >
                      <Calendar aria-hidden="true" className="w-3.5 h-3.5" />
                      <span>Book Consultation</span>
                    </Link>

                    <Link
                      href={exploreHref}
                      className="min-h-[42px] w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-medium text-[#144a35] bg-white hover:bg-[#f0fdf4] border border-[#d6d0c6] hover:border-[#16a34a]/50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#144a35] focus-visible:ring-offset-2 group/btn"
                    >
                      <span>{exploreLabel}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
