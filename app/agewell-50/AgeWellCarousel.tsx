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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF1EB] border border-[#CBD8CB] text-[#294D3A] text-xs font-semibold uppercase tracking-[0.18em]">
          <Sparkles className="w-3.5 h-3.5 text-[#718B72]" />
          {category.number} · AgeWell 50+
        </div>

        <h1 className="font-lora text-4xl sm:text-5xl font-semibold text-[#294D3A] leading-[1.12] tracking-tight">
          {category.title}
        </h1>

        <p className="font-lora italic text-lg sm:text-xl text-[#718B72] font-normal">
          &ldquo;{category.tagline}&rdquo;
        </p>

        <p className="text-[16.5px] sm:text-lg text-[#3E4C43] leading-[1.65] max-w-xl">
          {category.summary}
        </p>

        <div className="flex flex-wrap gap-2.5 pt-1">
          {category.highlights.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2D9C2] text-[13px] font-medium text-[#303D35]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#718B72]" />
              {chip}
            </span>
          ))}
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#294D3A] text-[#FAF7F0] text-[13px] font-semibold">
            {category.items.length} Services
          </span>
        </div>

        <div className="flex flex-wrap gap-3.5 pt-2">
          <Link
            href="/agewell-50#book"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#294D3A] text-[#FAF7F0] text-[15px] font-semibold hover:bg-[#1E3B2B] transition-colors shadow-sm"
          >
            <Calendar className="w-4 h-4 text-[#D6AE70]" />
            Book an Appointment
          </Link>
          <a
            href="tel:+919970127614"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#294D3A]/20 bg-white text-[#294D3A] text-[15px] font-semibold hover:border-[#294D3A] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#718B72]" />
            +91 99701 27614
          </a>
        </div>
      </div>

      {/* Right: InkBlotCarousel */}
      <div className="lg:col-span-6">
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] rounded-[26px] overflow-hidden border-2 border-[#E2D9C2] shadow-[0_24px_54px_-28px_rgba(41,77,58,0.42)] bg-[#294D3A]">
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
