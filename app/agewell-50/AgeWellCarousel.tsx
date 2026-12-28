"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Phone, Sparkles } from "lucide-react";
import InkBlotCarousel, {
  type Slide,
} from "@/components/ui/ink-blot-carousel";
import {
  pickAgeWellSlideImage,
  type AgeWellCategory,
} from "./ageWellData";

interface AgeWellCarouselProps {
  category: AgeWellCategory;
}

export default function AgeWellCarousel({ category }: AgeWellCarouselProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const slides: Slide[] = useMemo(() => {
    const used = new Set<string>([category.image]);
    let prevImg = category.image;

    return category.items.map((item, idx) => {
      const img = pickAgeWellSlideImage(
        `${category.title} ${item.title} ${item.description}`,
        used,
        idx,
        prevImg
      );
      prevImg = img;
      return {
        image: img,
        eyebrow: `${category.number} · ${category.shortTitle}`,
        title: item.title,
        caption: item.description,
        alt: item.title,
      };
    });
  }, [category]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Page Introduction */}
      <div className="lg:col-span-6 space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4f0]/95 text-[#144a35] text-xs font-semibold uppercase tracking-[0.18em]">
          <Sparkles className="w-3.5 h-3.5" />
          {category.number} · PhysioPhy AgeWell 50+
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#18221e] leading-[1.1] tracking-tight">
          {category.title}
        </h1>

        <p className="font-serif italic text-lg sm:text-xl text-[#144a35]">
          &ldquo;{category.tagline}&rdquo;
        </p>

        <p className="text-base sm:text-lg text-[#3f4a45] leading-relaxed max-w-xl">
          {category.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {category.highlights.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-[#e5dfd5] text-xs font-medium text-[#2f3b35]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#144a35]" />
              {chip}
            </span>
          ))}
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/95 border border-[#e5dfd5] text-xs font-medium text-[#5f6a64]">
            {category.items.length} Services
          </span>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#144a35] text-white text-sm font-semibold hover:bg-[#0f3a29] transition-colors shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            Book Consultation
          </Link>
          <a
            href="tel:+919970127614"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#d4cdc1] bg-white/95 text-[#18221e] text-sm font-semibold hover:border-[#144a35] hover:text-[#144a35] transition-colors"
          >
            <Phone className="w-4 h-4" />
            +91 99701 27614
          </a>
        </div>
      </div>

      {/* Right: InkBlotCarousel */}
      <div className="lg:col-span-6">
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] rounded-2xl overflow-hidden border border-[#ded7cc] shadow-[0_20px_50px_-28px_rgba(20,74,53,0.4)] bg-[#142920]">
          <InkBlotCarousel
            key={category.slug}
            slides={slides}
            activeIndex={activeSlideIdx}
            onChange={setActiveSlideIdx}
            compact
            height="100%"
            duration={1050}
            bleed={66}
            autoplay={5500}
            ink="#ffffff"
            ariaLabel={`${category.title} services carousel`}
          />
        </div>
      </div>
    </div>
  );
}
