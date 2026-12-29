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
import { HER_HEALTH_CATEGORIES, type HerHealthCategory } from "./herHealthData";
import CategoryInkCarousel from "./CategoryInkCarousel";

interface HerHealthLiquidNavProps {
  prev: HerHealthCategory;
  next: HerHealthCategory;
}

export default function HerHealthLiquidNav({
  prev,
  next,
}: HerHealthLiquidNavProps) {
  const router = useRouter();
  const [transition, setTransition] = useState<{
    direction: "prev" | "next";
    target: HerHealthCategory;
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
    target: HerHealthCategory
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      router.push(`/herr-health/${target.slug}`);
      return;
    }

    const originY = Math.min(
      0.88,
      Math.max(0.18, e.clientY / Math.max(window.innerHeight, 1))
    );

    router.prefetch(`/herr-health/${target.slug}`);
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
        router.push(`/her-health/${transition.target.slug}`);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [transition, router]);

  const clipId = "her-health-liquid-clip";
  const blurId = "her-health-liquid-blur";

  const targetIdx = transition
    ? HER_HEALTH_CATEGORIES.findIndex((c) => c.slug === transition.target.slug)
    : -1;
  const targetPrev =
    targetIdx >= 0
      ? HER_HEALTH_CATEGORIES[
          (targetIdx - 1 + HER_HEALTH_CATEGORIES.length) %
            HER_HEALTH_CATEGORIES.length
        ]
      : prev;
  const targetNext =
    targetIdx >= 0
      ? HER_HEALTH_CATEGORIES[(targetIdx + 1) % HER_HEALTH_CATEGORIES.length]
      : next;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 pt-10 border-t border-[#144a35]/15">
        <Link
          href={`/herr-health/${prev.slug}`}
          onClick={(e) => triggerTransition(e, "prev", prev)}
          className="group rounded-2xl bg-white/95 border border-[#e5dfd5] p-5 flex items-center gap-4 hover:border-[#144a35] hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-[#edf4f0] text-[#144a35] flex items-center justify-center shrink-0 group-hover:bg-[#144a35] group-hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6f7872]">
              Previous · {prev.number}
            </span>
            <span className="block font-serif text-lg font-semibold text-[#18221e] group-hover:text-[#144a35] transition-colors truncate">
              {prev.shortTitle}
            </span>
          </div>
        </Link>

        <Link
          href="/herr-health"
          className="group rounded-2xl bg-[#144a35] text-white p-5 flex flex-col items-center justify-center text-center hover:bg-[#0f3a29] transition-colors"
        >
          <LayoutGrid className="w-5 h-5 text-emerald-200 mb-1" />
          <span className="font-serif text-lg font-semibold">
            All Herr Health Specialties
          </span>
        </Link>

        <Link
          href={`/herr-health/${next.slug}`}
          onClick={(e) => triggerTransition(e, "next", next)}
          className="group rounded-2xl bg-white/95 border border-[#e5dfd5] p-5 flex items-center justify-end gap-4 text-right hover:border-[#144a35] hover:shadow-sm transition-all"
        >
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6f7872]">
              Next · {next.number}
            </span>
            <span className="block font-serif text-lg font-semibold text-[#18221e] group-hover:text-[#144a35] transition-colors truncate">
              {next.shortTitle}
            </span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#edf4f0] text-[#144a35] flex items-center justify-center shrink-0 group-hover:bg-[#144a35] group-hover:text-white transition-colors">
            <ArrowRight className="w-4 h-4" />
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

          {/* Soft shadowed meniscus behind the advancing crest */}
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
              stroke="#103023"
              strokeOpacity="0"
              strokeWidth="0.038"
              filter={`url(#${blurId})`}
            />
          </svg>

          {/* Exact rendered destination page over the global PhysioPhy background */}
          <div
            className="fixed inset-0 z-[1900] bg-[#dcd8ff] bg-[url('https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/background/bg7.jpg')] md:bg-fixed max-md:bg-[url('https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/background/mobile-bg.png')] max-md:bg-center bg-cover bg-top bg-no-repeat text-[#18221e] overflow-hidden will-change-[clip-path]"
            style={{ clipPath: `url(#${clipId})` }}
            aria-live="polite"
            aria-label={`Switching to ${transition.target.title}`}
          >
            <div
              ref={pageLayerRef}
              className="w-full h-full will-change-transform origin-center"
            >
              <main className="w-full pt-24 sm:pt-28 pb-16 sm:pb-20">
                <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4f5954] mb-8 flex-wrap"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Home className="w-3.5 h-3.5" />
                      <span>Home</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8c9490]" />
                    <span>Herr Health</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8c9490]" />
                    <span className="text-[#144a35] font-medium">
                      {transition.target.shortTitle}
                    </span>
                  </nav>

                  <CategoryInkCarousel category={transition.target} />

                  {/* Matching Previous / All / Next buttons for the destination page */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-14 pt-10 border-t border-[#144a35]/15">
                    <div className="rounded-2xl bg-white/95 border border-[#e5dfd5] p-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#edf4f0] text-[#144a35] flex items-center justify-center shrink-0">
                        <ArrowLeft className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6f7872]">
                          Previous · {targetPrev.number}
                        </span>
                        <span className="block font-serif text-lg font-semibold text-[#18221e] truncate">
                          {targetPrev.shortTitle}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#144a35] text-white p-5 flex flex-col items-center justify-center text-center">
                      <LayoutGrid className="w-5 h-5 text-emerald-200 mb-1" />
                      <span className="font-serif text-lg font-semibold">
                        All Herr Health Specialties
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white/95 border border-[#e5dfd5] p-5 flex items-center justify-end gap-4 text-right">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#6f7872]">
                          Next · {targetNext.number}
                        </span>
                        <span className="block font-serif text-lg font-semibold text-[#18221e] truncate">
                          {targetNext.shortTitle}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#edf4f0] text-[#144a35] flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </section>
              </main>
            </div>
          </div>

          {/* Layered specular crest + emerald meniscus sheen */}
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
              stroke="#144a35"
              strokeOpacity="0"
              strokeWidth="0.022"
            />
            <path
              ref={glintSubRef}
              d=""
              fill="none"
              stroke="#d7ede2"
              strokeOpacity="0"
              strokeWidth="0.006"
            />
            <path
              ref={glintMainRef}
              d=""
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0"
              strokeWidth="0.0045"
            />
          </svg>
        </>
      )}
    </>
  );
}
