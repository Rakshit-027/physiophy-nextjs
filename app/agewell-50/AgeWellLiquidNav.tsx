"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Home,
  LayoutGrid,
} from "lucide-react";
import { AGEWELL_CATEGORIES, type AgeWellCategory } from "./ageWellData";
import AgeWellCarousel from "./AgeWellCarousel";

interface AgeWellLiquidNavProps {
  prev: AgeWellCategory;
  next: AgeWellCategory;
}

export default function AgeWellLiquidNav({
  prev,
  next,
}: AgeWellLiquidNavProps) {
  const router = useRouter();
  const [transition, setTransition] = useState<{
    direction: "prev" | "next";
    target: AgeWellCategory;
    originY: number;
  } | null>(null);

  const pageLayerRef = useRef<HTMLDivElement | null>(null);
  const clipPathRef = useRef<SVGPathElement | null>(null);
  const shadowPathRef = useRef<SVGPathElement | null>(null);
  const tintPathRef = useRef<SVGPathElement | null>(null);
  const glintMainRef = useRef<SVGPathElement | null>(null);
  const glintSubRef = useRef<SVGPathElement | null>(null);

  const triggerTransition = (
    e: React.MouseEvent<HTMLAnchorElement>,
    direction: "prev" | "next",
    target: AgeWellCategory
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      router.push(`/agewell-50/${target.slug}`);
      return;
    }

    const originY = Math.min(
      0.88,
      Math.max(0.18, e.clientY / Math.max(window.innerHeight, 1))
    );

    router.prefetch(`/agewell-50/${target.slug}`);
    setTransition({ direction, target, originY });
  };

  useEffect(() => {
    if (!transition) return;

    const isNext = transition.direction === "next";
    const originY = transition.originY;
    const duration = 1900;
    const startTime = performance.now();
    let raf = 0;
    let cancelled = false;

    const buildPaths = (ease: number) => {
      const env = Math.sin(ease * Math.PI);
      const bow = 0.145 * env;
      const amp1 = 0.032 * env;
      const amp2 = 0.015 * env;
      const phase = ease * 5.2;

      const edgeX = (y: number) => {
        const pull = Math.exp(-Math.pow((y - originY) * 2.35, 2));
        const swell = Math.exp(-Math.pow((y - 0.5) * 1.9, 2));
        const harmonic =
          Math.sin(y * Math.PI * 2.1 - phase) * amp1 +
          Math.cos(y * Math.PI * 4.4 + phase * 0.72) * amp2;

        if (isNext) {
          const base = 1.24 - 1.48 * ease;
          return base - bow * (0.68 * pull + 0.32 * swell) + harmonic;
        }
        const base = -0.24 + 1.48 * ease;
        return base + bow * (0.68 * pull + 0.32 * swell) - harmonic;
      };

      const steps = 48;
      const crestPts: string[] = [];
      const trailingPts: string[] = [];
      for (let i = 0; i <= steps; i++) {
        const y = i / steps;
        const x = edgeX(y);
        crestPts.push(`${x.toFixed(4)},${y.toFixed(4)}`);
        const offset = isNext ? 0.014 * env : -0.014 * env;
        trailingPts.push(`${(x + offset).toFixed(4)},${y.toFixed(4)}`);
      }

      const dClip = isNext
        ? `M 1.4,0 L ${crestPts.join(" L ")} L 1.4,1 Z`
        : `M -0.4,0 L ${crestPts.join(" L ")} L -0.4,1 Z`;
      const dEdge = `M ${crestPts.join(" L ")}`;
      const dSub = `M ${trailingPts.join(" L ")}`;

      return { dClip, dEdge, dSub, env };
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const raw = Math.min(1, (now - startTime) / duration);
      const ease =
        raw < 0.5
          ? 16 * raw * raw * raw * raw * raw
          : 1 - Math.pow(-2 * raw + 2, 5) / 2;

      const { dClip, dEdge, dSub, env } = buildPaths(ease);
      clipPathRef.current?.setAttribute("d", dClip);
      shadowPathRef.current?.setAttribute("d", dEdge);
      tintPathRef.current?.setAttribute("d", dEdge);
      glintMainRef.current?.setAttribute("d", dEdge);
      glintSubRef.current?.setAttribute("d", dSub);

      const layer = pageLayerRef.current;
      if (layer) {
        const shift = (isNext ? 1 : -1) * (1 - ease) * 32;
        const scale = 1 + (1 - ease) * 0.014;
        layer.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0) scale(${scale.toFixed(4)})`;
      }

      const opacity = Math.min(1, env * 1.45);
      glintMainRef.current?.setAttribute("stroke-opacity", (0.88 * opacity).toFixed(3));
      glintSubRef.current?.setAttribute("stroke-opacity", (0.45 * opacity).toFixed(3));
      tintPathRef.current?.setAttribute("stroke-opacity", (0.22 * opacity).toFixed(3));
      shadowPathRef.current?.setAttribute("stroke-opacity", (0.24 * opacity).toFixed(3));

      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        router.push(`/agewell-50/${transition.target.slug}`);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [transition, router]);

  const clipId = "agewell-liquid-clip";
  const blurId = "agewell-liquid-blur";

  const targetIdx = transition
    ? AGEWELL_CATEGORIES.findIndex((c) => c.slug === transition.target.slug)
    : -1;
  const targetPrev =
    targetIdx >= 0
      ? AGEWELL_CATEGORIES[
          (targetIdx - 1 + AGEWELL_CATEGORIES.length) %
            AGEWELL_CATEGORIES.length
        ]
      : prev;
  const targetNext =
    targetIdx >= 0
      ? AGEWELL_CATEGORIES[(targetIdx + 1) % AGEWELL_CATEGORIES.length]
      : next;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 pt-10 border-t border-[#E3DCC9]">
        <Link
          href={`/agewell-50/${prev.slug}`}
          onClick={(e) => triggerTransition(e, "prev", prev)}
          className="group rounded-2xl bg-white border border-[#E2D9C2] p-5 flex items-center gap-4 hover:border-[#294D3A] hover:shadow-sm transition-all"
        >
          <div className="w-11 h-11 rounded-full bg-[#EBF1EB] text-[#294D3A] flex items-center justify-center shrink-0 group-hover:bg-[#294D3A] group-hover:text-[#FAF7F0] transition-colors">
            <ArrowLeft className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786D]">
              Previous · {prev.number}
            </span>
            <span className="font-lora block text-lg font-semibold text-[#294D3A] group-hover:text-[#718B72] transition-colors truncate">
              {prev.shortTitle}
            </span>
          </div>
        </Link>

        <Link
          href="/agewell-50"
          className="group rounded-2xl bg-[#294D3A] text-[#FAF7F0] p-5 flex flex-col items-center justify-center text-center hover:bg-[#1E3B2B] transition-colors"
        >
          <LayoutGrid className="w-5 h-5 text-[#D6AE70] mb-1" />
          <span className="font-lora text-lg font-semibold">
            All AgeWell 50+ Pillars
          </span>
        </Link>

        <Link
          href={`/agewell-50/${next.slug}`}
          onClick={(e) => triggerTransition(e, "next", next)}
          className="group rounded-2xl bg-white border border-[#E2D9C2] p-5 flex items-center justify-end gap-4 text-right hover:border-[#294D3A] hover:shadow-sm transition-all"
        >
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786D]">
              Next · {next.number}
            </span>
            <span className="font-lora block text-lg font-semibold text-[#294D3A] group-hover:text-[#718B72] transition-colors truncate">
              {next.shortTitle}
            </span>
          </div>
          <div className="w-11 h-11 rounded-full bg-[#EBF1EB] text-[#294D3A] flex items-center justify-center shrink-0 group-hover:bg-[#294D3A] group-hover:text-[#FAF7F0] transition-colors">
            <ArrowRight className="w-4.5 h-4.5" />
          </div>
        </Link>
      </div>

      {/* Seamless Exact-Page Liquid Glass Wave Wipe (below real Navbar z-2000) */}
      {transition && (
        <>
          <svg
            width="0"
            height="0"
            className="fixed pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path ref={clipPathRef} d="" />
              </clipPath>
            </defs>
          </svg>

          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            className="fixed inset-0 z-[1899] w-screen h-screen pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <filter id={blurId} x="-20%" y="-10%" width="140%" height="120%">
                <feGaussianBlur stdDeviation="0.016" />
              </filter>
            </defs>
            <path
              ref={shadowPathRef}
              d=""
              fill="none"
              stroke="#1E3B2B"
              strokeOpacity="0"
              strokeWidth="0.038"
              filter={`url(#${blurId})`}
            />
          </svg>

          <div
            className="fixed inset-0 z-[1900] bg-[#FAF7F0] text-[#303D35] overflow-hidden will-change-[clip-path]"
            style={{ clipPath: `url(#${clipId})` }}
            aria-live="polite"
            aria-label={`Switching to ${transition.target.title}`}
          >
            <div
              ref={pageLayerRef}
              className="w-full h-full will-change-transform origin-center"
            >
              <main className="w-full pt-28 sm:pt-32 pb-16 sm:pb-20">
                <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-sm text-[#546458] mb-8 flex-wrap"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Home className="w-4 h-4" />
                      <span>Home</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#9AA69B]" />
                    <span>AgeWell 50+</span>
                    <ChevronRight className="w-4 h-4 text-[#9AA69B]" />
                    <span className="text-[#294D3A] font-semibold">
                      {transition.target.shortTitle}
                    </span>
                  </nav>

                  <AgeWellCarousel category={transition.target} />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 pt-10 border-t border-[#E3DCC9]">
                    <div className="rounded-2xl bg-white border border-[#E2D9C2] p-5 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-full bg-[#EBF1EB] text-[#294D3A] flex items-center justify-center shrink-0">
                        <ArrowLeft className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786D]">
                          Previous · {targetPrev.number}
                        </span>
                        <span className="font-lora block text-lg font-semibold text-[#294D3A] truncate">
                          {targetPrev.shortTitle}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#294D3A] text-[#FAF7F0] p-5 flex flex-col items-center justify-center text-center">
                      <LayoutGrid className="w-5 h-5 text-[#D6AE70] mb-1" />
                      <span className="font-lora text-lg font-semibold">
                        All AgeWell 50+ Pillars
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white border border-[#E2D9C2] p-5 flex items-center justify-end gap-4 text-right">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6A786D]">
                          Next · {targetNext.number}
                        </span>
                        <span className="font-lora block text-lg font-semibold text-[#294D3A] truncate">
                          {targetNext.shortTitle}
                        </span>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-[#EBF1EB] text-[#294D3A] flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4.5 h-4.5" />
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            </div>
          </div>

          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            className="fixed inset-0 z-[1901] w-screen h-screen pointer-events-none"
            aria-hidden="true"
          >
            <path
              ref={tintPathRef}
              d=""
              fill="none"
              stroke="#294D3A"
              strokeOpacity="0"
              strokeWidth="0.022"
            />
            <path
              ref={glintSubRef}
              d=""
              fill="none"
              stroke="#D6AE70"
              strokeOpacity="0"
              strokeWidth="0.006"
            />
            <path
              ref={glintMainRef}
              d=""
              fill="none"
              stroke="#FAF7F0"
              strokeOpacity="0"
              strokeWidth="0.0045"
            />
          </svg>
        </>
      )}
    </>
  );
}
