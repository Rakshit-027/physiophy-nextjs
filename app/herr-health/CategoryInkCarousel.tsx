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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4f0]/95 text-[#144a35] text-xs font-semibold uppercase tracking-[0.18em]">
          <Sparkles className="w-3.5 h-3.5" />
          {category.number} · PhysioPhy Herr Health
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#18221e] leading-[1.1] tracking-tight">
          {category.title}
        </h1>

        <p className="text-base sm:text-lg text-[#3f4a45] leading-relaxed max-w-xl">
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#144a35] text-white border-[#144a35]"
                      : "bg-white/95 text-[#2f3b35] border-[#dbd5cb] hover:border-[#144a35]/50 hover:text-[#144a35]"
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-[#e5dfd5] text-xs font-medium text-[#2f3b35]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#144a35]" />
              {chip}
            </span>
          ))}
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/95 border border-[#e5dfd5] text-xs font-medium text-[#5f6a64]">
            {totalServices} {isProgramsMode ? "Programs" : "Services"}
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
