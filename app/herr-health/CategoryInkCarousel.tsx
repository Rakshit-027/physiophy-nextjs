"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Phone, Sparkles } from "lucide-react";
import InkBlotCarousel, {
  type Slide,
} from "@/components/ui/ink-blot-carousel";
import type { HerHealthCategory } from "./herHealthData";
import { getCoverImage, pickSubHeadingImage } from "./herHealthImages";

interface CategoryInkCarouselProps {
  category: HerHealthCategory;
}

export default function CategoryInkCarousel({
  category,
}: CategoryInkCarouselProps) {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const isProgramsMode =
    Array.isArray(category.programs) && category.programs.length > 0;
  const activeGroup = category.groups[activeGroupIdx] ?? category.groups[0];
  const totalServices = isProgramsMode
    ? category.programs!.length
    : category.groups.reduce((sum, g) => sum + g.items.length, 0);

  const items = useMemo(() => {
    if (isProgramsMode && category.programs) {
      return category.programs.map((prog, idx) => ({
        key: prog.name,
        label: `${category.number} · Branded Program ${String(idx + 1).padStart(2, "0")}`,
        title: prog.name,
        subtitle: prog.focus,
        description: prog.description,
      }));
    }
    return (activeGroup?.items ?? []).map((item) => ({
      key: item.title,
      label:
        category.groups.length > 1
          ? `${category.number} · ${activeGroup.name}`
          : `${category.number} · ${category.shortTitle}`,
      title: item.title,
      subtitle: undefined as string | undefined,
      description: item.description,
    }));
  }, [category, activeGroup, isProgramsMode]);

  const slides: Slide[] = useMemo(() => {
    const used = new Set<string>();
    const coverImg = getCoverImage(category.slug, category.image);
    used.add(coverImg);
    let prevImg = coverImg;

    return items.map((item, idx) => {
      const img = pickSubHeadingImage(
        `${item.label} ${item.title} ${item.description}`,
        used,
        idx,
        prevImg
      );
      prevImg = img;

      return {
        image: img,
        eyebrow: item.label,
        title: item.title,
        caption: item.subtitle
          ? `${item.subtitle} — ${item.description}`
          : item.description,
        alt: item.title,
      };
    });
  }, [category, items]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Page Introduction */}
      <div className="lg:col-span-6 space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCEEEB] border border-[#D24B3E]/25 text-[#D24B3E] text-xs font-semibold uppercase tracking-[0.18em]">
          <Sparkles className="w-3.5 h-3.5" />
          {category.number} · Herr Health by PhysioPhy
        </div>

        <h1 className="font-hh-display text-4xl sm:text-5xl font-extrabold uppercase text-[#121212] leading-[1.04] tracking-[-0.02em]">
          {category.title}
        </h1>

        <p className="text-base sm:text-lg text-[#4A4A48] leading-relaxed max-w-xl">
          {category.summary}
        </p>

        {/* Multi-group tabs (e.g., Postpartum Recovery) */}
        {!isProgramsMode && category.groups.length > 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {category.groups.map((grp, idx) => {
              const active = idx === activeGroupIdx;
              return (
                <button
                  key={grp.name}
                  type="button"
                  onClick={() => {
                    setActiveGroupIdx(idx);
                    setActiveSlideIdx(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#D24B3E] text-white border-[#D24B3E]"
                      : "bg-white text-[#2B2B29] border-[#E4DDD0] hover:border-[#D24B3E] hover:text-[#D24B3E]"
                  }`}
                >
                  {grp.name} ({grp.items.length})
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {category.highlights?.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E4DDD0] text-xs font-medium text-[#2B2B29]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#28633C]" />
              {chip}
            </span>
          ))}
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#28633C] text-white text-xs font-semibold">
            {totalServices} {isProgramsMode ? "Programs" : "Services"}
          </span>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/herr-health#book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D24B3E] text-white text-sm font-semibold hover:bg-[#B93F33] transition-colors shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            Book Consultation
          </Link>
          <a
            href="tel:+919970127614"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#D8CFC0] bg-white text-[#121212] text-sm font-semibold hover:border-[#D24B3E] hover:text-[#D24B3E] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D24B3E]" />
            +91 99701 27614
          </a>
        </div>
      </div>

      {/* Right: InkBlotCarousel */}
      <div className="lg:col-span-6">
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] rounded-2xl overflow-hidden border border-[#E4DDD0] shadow-[0_24px_54px_-28px_rgba(18,18,18,0.38)] bg-[#121212]">
          <InkBlotCarousel
            key={`${category.slug}-${activeGroupIdx}`}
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
