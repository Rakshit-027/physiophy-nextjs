"use client";

/* AgeWell 50+ Interactive 3D Senior Hero:
   6 unique stylized 3D Indian senior characters (3 women + 3 men) stand calmly on a
   layered sage-and-cream pathway with soft contact shadows and gentle breathing motion.
   A soft pulse radiates from the central Leaf care beacon along a golden arc to spotlight
   the active speaker, while visitors can also hover or tap any character to explore
   their matching AgeWell 50+ physiotherapy pillar. */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Footprints,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

interface SeniorStory {
  id: string;
  src: string;
  alt: string;
  dir: 1 | -1;
  ratio: number;
  tag: string;
  concern: string;
  planLabel: string;
  planLine: string;
  outcomeTag: string;
  outcome: string;
  pillarTitle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  // Vertical depth stagger (0 = back row, 1 = front row)
  liftPx: number;
}

const SENIORS: SeniorStory[] = [
  {
    id: "woman-saree",
    src: "/assets/agewell-3d/woman-saree.png",
    alt: "Older Indian woman in a sage-green saree representing knee and joint care",
    dir: 1,
    ratio: 205 / 480,
    tag: "Knee Pain",
    concern: "I have knee pain climbing stairs",
    planLabel: "Joint Care",
    planLine: "Gentle joint loading & quad strength",
    outcomeTag: "Relieved",
    outcome: "Stairs feel so much easier now!",
    pillarTitle: "Joint & Arthritis Care",
    href: "/agewell-50/joint-arthritis-care",
    icon: HeartHandshake,
    liftPx: 0,
  },
  {
    id: "man-kurta",
    src: "/assets/agewell-3d/man-kurta.png",
    alt: "Older Indian man in a cream kurta representing spine and back care",
    dir: 1,
    ratio: 203 / 480,
    tag: "Back Pain",
    concern: "My lower back is stiff every morning",
    planLabel: "Spine Care",
    planLine: "Spine mobility & gentle core support",
    outcomeTag: "Better",
    outcome: "Standing taller with less stiffness!",
    pillarTitle: "Spine, Posture & Pain",
    href: "/agewell-50/spine-posture-pain-management",
    icon: Activity,
    liftPx: 14,
  },
  {
    id: "woman-cardigan",
    src: "/assets/agewell-3d/woman-cardigan.png",
    alt: "Active older Indian woman in a warm-gold cardigan representing muscle strength",
    dir: 1,
    ratio: 209 / 480,
    tag: "Strength",
    concern: "Hard to stand up from low chairs",
    planLabel: "Strength Plan",
    planLine: "Sit-to-stand leg power & stamina",
    outcomeTag: "Stronger",
    outcome: "Getting up on my own with ease!",
    pillarTitle: "Muscle Strength & Fitness",
    href: "/agewell-50/muscle-strength-functional-fitness",
    icon: Sparkles,
    liftPx: 22,
  },
  {
    id: "man-sweater",
    src: "/assets/agewell-3d/man-sweater.png",
    alt: "Smiling older Indian man with a walking cane representing balance and fall prevention",
    dir: -1,
    ratio: 172 / 480,
    tag: "Balance",
    concern: "I feel unsteady walking outdoors",
    planLabel: "Fall Prevention",
    planLine: "Vestibular & steady-step drills",
    outcomeTag: "Steady",
    outcome: "I walk confidently every morning!",
    pillarTitle: "Balance & Fall Prevention",
    href: "/agewell-50/balance-fall-prevention",
    icon: Footprints,
    liftPx: 22,
  },
  {
    id: "woman-kurta",
    src: "/assets/agewell-3d/woman-kurta.png",
    alt: "Graceful older Indian woman in a beige kurta and sage dupatta representing shoulder mobility",
    dir: -1,
    ratio: 225 / 480,
    tag: "Shoulder",
    concern: "Trouble lifting my arm to dress",
    planLabel: "Mobility Care",
    planLine: "Frozen shoulder gentle mobilisation",
    outcomeTag: "Restored",
    outcome: "Smooth reach & comfortable mornings!",
    pillarTitle: "Joint & Arthritis Care",
    href: "/agewell-50/joint-arthritis-care",
    icon: Sun,
    liftPx: 14,
  },
  {
    id: "man-jacket",
    src: "/assets/agewell-3d/man-jacket.png",
    alt: "Active older Indian man in a sage-green jacket representing bone health and active ageing",
    dir: -1,
    ratio: 211 / 480,
    tag: "Bone Health",
    concern: "Want stronger bones & daily energy",
    planLabel: "Active Ageing",
    planLine: "Safe weight-bearing bone routines",
    outcomeTag: "Active",
    outcome: "Confident, independent everyday living!",
    pillarTitle: "Bone Health & Osteoporosis",
    href: "/agewell-50/bone-health-osteoporosis",
    icon: ShieldCheck,
    liftPx: 0,
  },
];

// Animation phases: 0 = concern raised, 1 = care plan typed & beam sent, 2 = relieved outcome
type Phase = 0 | 1 | 2;

export interface ColdEmailCrowdHeroProps {
  className?: string;
}

export function ColdEmailCrowdHero({ className = "" }: ColdEmailCrowdHeroProps) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>(prefersReduced ? 2 : 0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const beaconRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [arc, setArc] = useState<{
    x0: number;
    y0: number;
    cx: number;
    cy: number;
    x1: number;
    y1: number;
  } | null>(null);

  const active = SENIORS[activeIdx];
  const ActiveIcon = active.icon;

  // Cycle concern -> care plan -> relief smoothly unless hovered/paused
  useEffect(() => {
    if (prefersReduced || paused) return;
    if (phase === 0) {
      const t = setTimeout(() => setPhase(1), 1600);
      return () => clearTimeout(t);
    }
    if (phase === 1) {
      const t = setTimeout(() => setPhase(2), 1850);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setActiveIdx((i) => (i + 1) % SENIORS.length);
      setPhase(0);
    }, 2800);
    return () => clearTimeout(t);
  }, [phase, paused, prefersReduced]);

  // Compute live SVG quadratic arc from central Leaf beacon to the active character
  const updateArc = useCallback(() => {
    const section = sectionRef.current;
    const beacon = beaconRef.current;
    const target = charRefs.current[activeIdx];
    if (!section || !beacon || !target) return;

    const sr = section.getBoundingClientRect();
    const br = beacon.getBoundingClientRect();
    const tr = target.getBoundingClientRect();

    // Only draw arc if target is inside the visible section horizontally
    if (tr.right < sr.left || tr.left > sr.right) {
      setArc(null);
      return;
    }

    const x0 = br.left + br.width / 2 - sr.left;
    const y0 = br.top + br.height / 2 - sr.top;
    const x1 = tr.left + tr.width / 2 - sr.left;
    const y1 = tr.top + tr.height * 0.14 - sr.top;
    const cx = (x0 + x1) / 2;
    const cy = Math.min(y0, y1) - 24 - Math.abs(x1 - x0) * 0.08;
    setArc({ x0, y0, cx, cy, x1, y1 });
  }, [activeIdx]);

  useEffect(() => {
    updateArc();
    const onResize = () => updateArc();
    window.addEventListener("resize", onResize);
    const id = requestAnimationFrame(updateArc);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(id);
    };
  }, [updateArc]);

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    setPhase(2);
    setPaused(true);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="AgeWell 50+ healthy ageing physiotherapy hero"
      className={`relative w-full overflow-hidden bg-[#FAF7F0] text-[#294D3A] flex flex-col justify-start lg:justify-between lg:min-h-[100svh] pt-[88px] sm:pt-[94px] lg:pt-[92px] pb-0 ${className}`}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{`
        @keyframes aw-float-slow {
          0%, 100% { transform: translateY(0px) rotate(-0.6deg); }
          50% { transform: translateY(-6px) rotate(0.6deg); }
        }
        @keyframes aw-pulse-ring {
          0% { transform: scale(0.95); opacity: 0.55; }
          100% { transform: scale(1.75); opacity: 0; }
        }
        @keyframes aw-dash {
          to { stroke-dashoffset: -28; }
        }
        .aw-breathe {
          animation: aw-float-slow var(--aw-dur, 5.5s) ease-in-out var(--aw-delay, 0s) infinite;
        }
        .aw-pulse-1 {
          animation: aw-pulse-ring 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .aw-pulse-2 {
          animation: aw-pulse-ring 3.2s cubic-bezier(0.22, 1, 0.36, 1) 1.6s infinite;
        }
        .aw-arc-dash {
          animation: aw-dash 1.2s linear infinite;
        }
        .aw-no-scrollbar::-webkit-scrollbar { display: none; }
        .aw-no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) {
          .aw-breathe, .aw-pulse-1, .aw-pulse-2, .aw-arc-dash { animation: none !important; }
        }
      `}</style>

      {/* Soft Warm Cream + Sage + Gold Atmospheric Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[540px]"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.95) 0%, rgba(250,247,240,0) 72%)",
          }}
        />
        <div
          className="absolute bottom-[10%] left-[-8%] w-[520px] h-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(113,139,114,0.18) 0%, rgba(250,247,240,0) 72%)",
          }}
        />
        <div
          className="absolute bottom-[12%] right-[-8%] w-[520px] h-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(214,174,112,0.18) 0%, rgba(250,247,240,0) 72%)",
          }}
        />
      </div>

      {/* Live Connecting Care Arc SVG (desktop/tablet) */}
      {arc && (
        <svg
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-[6]"
        >
          <defs>
            <linearGradient id="aw-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#294D3A" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#D6AE70" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#718B72" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <path
            d={`M ${arc.x0} ${arc.y0} Q ${arc.cx} ${arc.cy} ${arc.x1} ${arc.y1}`}
            fill="none"
            stroke="url(#aw-arc-grad)"
            strokeWidth={phase === 0 ? 1.8 : 2.6}
            strokeDasharray={phase === 0 ? "5 7" : "none"}
            strokeLinecap="round"
            className={phase === 0 ? "aw-arc-dash" : ""}
            style={{ transition: "stroke-width 0.3s ease" }}
          />
          <circle
            cx={arc.x1}
            cy={arc.y1}
            r={phase === 2 ? 6.5 : 5}
            fill={phase === 2 ? "#D6AE70" : "#294D3A"}
            stroke="#FAF7F0"
            strokeWidth="2.5"
          />
        </svg>
      )}

      {/* Headline & CTAs */}
      <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF1EB] border border-[#CBD8CB] text-[#294D3A] text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-[#718B72] shrink-0" />
          <span>AgeWell 50+ · Healthy Ageing</span>
        </div>

        <h1 className="font-lora mt-3 sm:mt-3.5 text-[32px] sm:text-[46px] lg:text-[54px] xl:text-[62px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#294D3A]">
          Gentle care that restores{" "}
          <span className="relative inline-block">
            <span className="italic font-normal text-[#567458]">
              independence.
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-0.5 inset-x-0 h-[0.24em] -z-10 rounded-full bg-[#E6DEC8]"
            />
          </span>
        </h1>

        <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[16px] lg:text-[17px] leading-[1.52] text-[#4B5A50] max-w-[600px] mx-auto">
          When knee pain, stiff backs, or balance worries slow you down,
          AgeWell 50+ builds calm, 1-on-1 physiotherapy plans for mobility and
          confident ageing.
        </p>

        <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <Link
            href="#book"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#294D3A] text-[#FAF7F0] text-[13.5px] sm:text-[14.5px] font-semibold hover:bg-[#1E3B2B] transition-all duration-200 shadow-[0_10px_22px_-10px_rgba(41,77,58,0.65)]"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D6AE70]" />
            Book Appointment
          </Link>
          <Link
            href="#programs"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full border-2 border-[#294D3A]/20 bg-white/85 text-[#294D3A] text-[13.5px] sm:text-[14.5px] font-semibold hover:border-[#294D3A] hover:bg-white transition-all duration-200"
          >
            Explore 9 Pillars
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </div>

      {/* Central Leaf Care Beacon with Calm Radiating Pulse Rings */}
      <div className="relative z-10 flex flex-col items-center mt-5 sm:mt-6 px-4">
        <div ref={beaconRef} className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="aw-pulse-1 absolute w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#718B72]/50"
          />
          <span
            aria-hidden="true"
            className="aw-pulse-2 absolute w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 border-[#D6AE70]/55"
          />
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : phase === 1
                ? { scale: [1, 1.1, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.55 }}
            className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-[16px] bg-[#294D3A] flex items-center justify-center shadow-[0_0_0_5px_rgba(250,247,240,0.92),0_0_0_6px_rgba(41,77,58,0.16),0_14px_26px_-10px_rgba(41,77,58,0.6)]"
          >
            <Leaf className="w-6 h-6 text-[#D6AE70]" />
          </motion.div>
        </div>

        {/* Rich Editorial Active Speech Card (Single Focused Spotlight) */}
        <div className="mt-3 sm:mt-3.5 w-full max-w-[540px] min-h-[78px] sm:min-h-[72px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.id}-${phase}`}
              initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`w-full rounded-2xl px-3.5 sm:px-4 py-2.5 sm:py-3 border shadow-[0_14px_30px_-16px_rgba(41,77,58,0.26)] flex items-center justify-between gap-2.5 sm:gap-3 ${
                phase === 2
                  ? "bg-white border-[#CBD8CB]"
                  : phase === 1
                  ? "bg-[#294D3A] text-[#FAF7F0] border-[#294D3A]"
                  : "bg-white border-[#E5DEC9]"
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    phase === 1
                      ? "bg-[#D6AE70]/20 text-[#D6AE70]"
                      : phase === 2
                      ? "bg-[#E7F0E7] text-[#294D3A]"
                      : "bg-[#FBF0D9] text-[#8A5D12]"
                  }`}
                >
                  {phase === 2 ? (
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <ActiveIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </span>
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-md ${
                        phase === 1
                          ? "bg-[#D6AE70] text-[#294D3A]"
                          : phase === 2
                          ? "bg-[#E2EFE2] text-[#294D3A]"
                          : "bg-[#FBF0D9] text-[#7A5310]"
                      }`}
                    >
                      {phase === 1
                        ? active.planLabel
                        : phase === 2
                        ? active.outcomeTag
                        : active.tag}
                    </span>
                    <span
                      className={`hidden sm:inline text-[11px] font-medium ${
                        phase === 1 ? "text-[#D9E5D9]" : "text-[#637267]"
                      }`}
                    >
                      {phase === 0
                        ? "Everyday concern"
                        : phase === 1
                        ? "Personalised care plan"
                        : active.pillarTitle}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 text-[13px] sm:text-[14.5px] font-semibold leading-snug truncate ${
                      phase === 1 ? "text-white" : "text-[#294D3A]"
                    }`}
                  >
                    {phase === 0
                      ? `“${active.concern}”`
                      : phase === 1
                      ? `${active.planLine} →`
                      : `“${active.outcome}”`}
                  </p>
                </div>
              </div>

              <Link
                href={active.href}
                className={`inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] sm:text-xs font-semibold shrink-0 transition-colors ${
                  phase === 1
                    ? "bg-white/15 text-[#F6E4BE] hover:bg-white/25"
                    : "bg-[#FAF7F0] border border-[#E2D9C2] text-[#294D3A] hover:bg-[#EBF1EB]"
                }`}
              >
                Explore
                <ArrowRight className="w-3 h-3" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Grounded Curved Stage with 6 Symmetrical 3D Senior Characters */}
      <div
        ref={stageRef}
        className="relative z-10 mt-2 sm:mt-3 w-full pt-2 pb-5 sm:pb-6"
      >
        {/* Layered organic sage & beige curved pathway backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[64%] sm:h-[72%]"
        >
          <path
            d="M0,96 C260,18 540,14 720,42 C920,74 1200,14 1440,86 L1440,240 L0,240 Z"
            fill="#E8EFE8"
          />
          <path
            d="M0,142 C320,96 580,104 720,118 C900,136 1180,88 1440,138 L1440,240 L0,240 Z"
            fill="#EFE9D9"
          />
          <path
            d="M0,192 C360,162 1080,162 1440,192 L1440,240 L0,240 Z"
            fill="#FFFFFF"
          />
        </svg>

        {/* Mobile: Single Centered 3D Character Spotlight (one by one, zero clipping) */}
        <div className="sm:hidden relative max-w-sm mx-auto px-4 pt-1 pb-2 flex flex-col items-center">
          <div className="relative h-[260px] w-full flex flex-col items-center justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0, x: 24, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -24, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 w-44 h-44 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(214,174,112,0.4) 0%, rgba(113,139,114,0.14) 52%, transparent 74%)",
                    filter: "blur(18px)",
                  }}
                />
                <img
                  src={active.src}
                  alt={active.alt}
                  draggable={false}
                  className="relative z-10 block h-[238px] w-auto object-contain object-bottom select-none"
                  style={{
                    filter: "drop-shadow(0 18px 22px rgba(41,77,58,0.2))",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="-mt-2 w-28 h-3.5 rounded-full bg-[#294D3A]/20"
                  style={{ filter: "blur(6px)" }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Dots to step through all 6 seniors */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {SENIORS.map((person, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-label={`Show ${person.tag}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer border-0 p-0 ${
                    isCurrent
                      ? "w-7 bg-[#294D3A]"
                      : "w-2 bg-[#718B72]/40 hover:bg-[#718B72]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet: Symmetrical 6-character row */}
        <div className="hidden sm:block relative max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-6 items-end gap-2 lg:gap-4 pb-1 pt-2">
            {SENIORS.map((person, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={person.id}
                  type="button"
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => handleSelect(idx)}
                  onFocus={() => handleSelect(idx)}
                  onClick={() => handleSelect(idx)}
                  aria-label={`${person.tag}: ${person.concern} — click to view ${person.pillarTitle}`}
                  className="group relative flex flex-col items-center cursor-pointer focus:outline-none bg-transparent border-0 p-0"
                  style={{
                    transform: `translateY(${-person.liftPx * 0.35}px)`,
                  }}
                >
                  {/* Warm subtle halo behind active 3D speaker */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2 w-32 h-40 rounded-full transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "radial-gradient(circle, rgba(214,174,112,0.38) 0%, rgba(113,139,114,0.12) 52%, transparent 74%)",
                      filter: "blur(14px)",
                    }}
                  />

                  {/* Subtle active tag pill above character */}
                  <span
                    className={`mb-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? "bg-[#294D3A] text-[#FAF7F0] shadow-xs scale-100 opacity-100"
                        : "bg-white/85 text-[#4F5E53] border border-[#E2D9C2] scale-95 opacity-80 group-hover:opacity-100"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? "bg-[#D6AE70]" : "bg-[#718B72]"
                      }`}
                    />
                    {person.tag}
                  </span>

                  {/* 3D Character Figure with gentle breathing sway */}
                  <div
                    className={`aw-breathe relative transition-all duration-500 ease-out ${
                      isActive
                        ? "scale-[1.07] opacity-100 z-20"
                        : "scale-[0.95] opacity-75 hover:opacity-95 hover:scale-[1.01]"
                    }`}
                    style={
                      {
                        "--aw-dur": `${5.2 + (idx % 3) * 0.7}s`,
                        "--aw-delay": `${idx * -0.9}s`,
                      } as React.CSSProperties
                    }
                  >
                    <img
                      src={person.src}
                      alt={person.alt}
                      draggable={false}
                      className="block h-[175px] md:h-[195px] lg:h-[clamp(185px,24vh,235px)] w-auto object-contain object-bottom select-none"
                      style={{
                        transform: `scaleX(${person.dir})`,
                        filter: isActive
                          ? "drop-shadow(0 16px 20px rgba(41,77,58,0.22))"
                          : "drop-shadow(0 10px 12px rgba(41,77,58,0.12))",
                      }}
                    />
                  </div>

                  {/* Soft realistic ground contact shadow under feet */}
                  <span
                    aria-hidden="true"
                    className={`-mt-2 rounded-full transition-all duration-500 ${
                      isActive
                        ? "w-24 h-3 bg-[#294D3A]/22"
                        : "w-20 h-2.5 bg-[#294D3A]/14"
                    }`}
                    style={{ filter: "blur(5px)" }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ColdEmailCrowdHero;
