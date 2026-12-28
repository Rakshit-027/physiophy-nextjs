"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Heart,
  Baby,
  Flower2,
  Sun,
  Activity,
  Dumbbell,
  Smile,
  Bone,
  Wind,
  Leaf,
  ShieldPlus,
  Brain,
  HeartHandshake,
  Layers,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "01": Flower2,
  "02": Heart,
  "03": Baby,
  "04": Sparkles,
  "05": Sun,
  "06": Activity,
  "07": Dumbbell,
  "08": Smile,
  "09": Bone,
  "10": Wind,
  "11": Leaf,
  "12": ShieldPlus,
  "13": Brain,
  "14": HeartHandshake,
  "15": Layers,
};

const PALETTES: Record<string, string> = {
  "01": "from-[#f3e9df] via-[#ebd8c9] to-[#dce6df]",
  "02": "from-[#f5ede4] via-[#ebe3d5] to-[#d8e3da]",
  "03": "from-[#f0e4da] via-[#e6cfc1] to-[#f4ece6]",
  "04": "from-[#f9f1ec] via-[#f2dbd5] to-[#e4e9e2]",
  "05": "from-[#f4efe9] via-[#e5e0d5] to-[#d5dfd8]",
  "06": "from-[#eef1ec] via-[#dfe6df] to-[#f2ebe4]",
  "07": "from-[#e9efe9] via-[#d8e2d9] to-[#efe8df]",
  "08": "from-[#f3ede6] via-[#e6ebe4] to-[#f5e7dd]",
  "09": "from-[#efece6] via-[#e1dbd0] to-[#dce5de]",
  "10": "from-[#edf1ee] via-[#dce5df] to-[#f3ede6]",
  "11": "from-[#eef2ea] via-[#dce5d6] to-[#f2ede2]",
  "12": "from-[#f1ece8] via-[#e2ded8] to-[#dbe5df]",
  "13": "from-[#ebeef0] via-[#dce3e1] to-[#ece6de]",
  "14": "from-[#f4ede2] via-[#e5dfd2] to-[#d7e2d9]",
  "15": "from-[#e7efe9] via-[#d5e2d9] to-[#f0e8dd]",
};

interface HerHealthCardImageProps {
  number: string;
  src: string;
  alt: string;
  shortTitle: string;
  priority?: boolean;
  className?: string;
}

export default function HerHealthCardImage({
  number,
  src,
  alt,
  shortTitle,
  priority = false,
  className = "",
}: HerHealthCardImageProps) {
  const [hasError, setHasError] = useState(false);
  const Icon = ICON_MAP[number] ?? Sparkles;
  const gradient = PALETTES[number] ?? PALETTES["01"];

  if (hasError) {
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
      >
        <div className="absolute inset-4 rounded-2xl border border-[#144a35]/10 pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/40 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#144a35]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 w-16 h-16 rounded-full bg-white/75 backdrop-blur-sm border border-[#144a35]/15 flex items-center justify-center mb-4 shadow-sm">
          <Icon className="w-7 h-7 text-[#144a35]" />
        </div>
        <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#144a35]/70 mb-1.5">
          {number} · Herr Health
        </span>
        <span className="relative z-10 font-serif text-xl sm:text-2xl font-medium text-[#1c2a24] leading-snug max-w-[200px]">
          {shortTitle}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => setHasError(true)}
      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${className}`}
    />
  );
}
