"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AGEWELL_CATEGORIES,
  type AgeWellCategory,
} from "./ageWellData";

const clamp = (v: number, min = 0, max = 100) => Math.min(Math.max(v, min), max);
const round = (v: number, p = 3) => parseFloat(v.toFixed(p));
const adjust = (v: number, fMin: number, fMax: number, tMin: number, tMax: number) =>
  round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

function AgeWellTiltCard({
  cat,
  index,
}: {
  cat: AgeWellCategory;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const wrap = wrapRef.current;
    const shell = shellRef.current;
    if (!wrap || !shell) return;

    let rafId: number | null = null;
    let running = false;
    let lastTs = 0;

    let currentX = wrap.clientWidth / 2;
    let currentY = wrap.clientHeight / 2;
    let targetX = currentX;
    let targetY = currentY;
    let tau = 0.14;

    const applyVars = (x: number, y: number) => {
      const width = shell.clientWidth || 1;
      const height = shell.clientHeight || 1;
      const percentX = clamp((100 / width) * x);
      const percentY = clamp((100 / height) * y);
      const centerX = percentX - 50;
      const centerY = percentY - 50;

      wrap.style.setProperty("--pointer-x", `${percentX}%`);
      wrap.style.setProperty("--pointer-y", `${percentY}%`);
      wrap.style.setProperty("--background-x", `${adjust(percentX, 0, 100, 35, 65)}%`);
      wrap.style.setProperty("--background-y", `${adjust(percentY, 0, 100, 35, 65)}%`);
      wrap.style.setProperty("--rotate-x", `${round(centerX / 4.2)}deg`);
      wrap.style.setProperty("--rotate-y", `${round(-(centerY / 3.8))}deg`);
      wrap.style.setProperty("--move-x", `${round(centerX * 0.16)}px`);
      wrap.style.setProperty("--move-y", `${round(centerY * 0.16)}px`);
      wrap.style.setProperty("--img-x", `${round(-centerX * 0.14)}px`);
      wrap.style.setProperty("--img-y", `${round(-centerY * 0.14)}px`);
    };

    const step = (ts: number) => {
      if (!running) return;
      if (lastTs === 0) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;

      const k = 1 - Math.exp(-dt / tau);
      currentX += (targetX - currentX) * k;
      currentY += (targetY - currentY) * k;
      applyVars(currentX, currentY);

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = requestAnimationFrame(step);
      } else {
        running = false;
        lastTs = 0;
        rafId = null;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      lastTs = 0;
      rafId = requestAnimationFrame(step);
    };

    const onEnter = (e: PointerEvent) => {
      const rect = shell.getBoundingClientRect();
      tau = 0.09;
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      wrap.setAttribute("data-active", "1");
      start();
    };

    const onMove = (e: PointerEvent) => {
      const rect = shell.getBoundingClientRect();
      tau = 0.09;
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      start();
    };

    const onLeave = () => {
      tau = 0.24;
      targetX = shell.clientWidth / 2;
      targetY = shell.clientHeight / 2;
      wrap.setAttribute("data-active", "0");
      start();
    };

    applyVars(currentX, currentY);
    shell.addEventListener("pointerenter", onEnter);
    shell.addEventListener("pointermove", onMove);
    shell.addEventListener("pointerleave", onLeave);

    return () => {
      shell.removeEventListener("pointerenter", onEnter);
      shell.removeEventListener("pointermove", onMove);
      shell.removeEventListener("pointerleave", onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  const colDelay = (index % 3) * 0.08;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.7, delay: colDelay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
    >
      <div
        ref={wrapRef}
        data-active="0"
        className="aw-tilt-wrap relative"
        style={{ perspective: "650px" }}
      >
        {!prefersReduced && (
          <div
            aria-hidden="true"
            className="aw-tilt-glow pointer-events-none absolute -inset-2 opacity-0 transition-opacity duration-500"
          />
        )}

        <div ref={shellRef} className="aw-tilt-shell relative will-change-transform">
          <Link
            href={`/agewell-50/${cat.slug}`}
            className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#294D3A] rounded-2xl"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EDE7D9] border border-[#E2D9C2] shadow-[0_10px_28px_-18px_rgba(41,77,58,0.22)] transition-shadow duration-500 group-hover:shadow-[0_26px_48px_-20px_rgba(41,77,58,0.34)]">
              <div className="aw-tilt-media relative w-full h-full will-change-transform">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  priority={index < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              {!prefersReduced && (
                <>
                  <div aria-hidden="true" className="aw-tilt-glare pointer-events-none absolute inset-0" />
                  <div aria-hidden="true" className="aw-tilt-shine pointer-events-none absolute inset-0" />
                </>
              )}

              <div
                aria-hidden="true"
                className="aw-cursor-pill pointer-events-none hidden sm:flex items-center gap-1.5"
              >
                <span>View More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="aw-tilt-caption pt-4">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-lora text-[19px] sm:text-[20px] font-semibold tracking-tight text-[#294D3A] group-hover:text-[#718B72] transition-colors leading-snug">
                  {cat.number}. {cat.shortTitle}
                </h2>
                <ArrowRight className="w-4.5 h-4.5 text-[#D6AE70] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 mt-1.5" />
              </div>
              <p className="text-[14.5px] text-[#4F5E53] mt-1 leading-snug">
                {cat.subtitle}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

const AW_TILT_CSS = `
.aw-tilt-wrap {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --background-x: 50%;
  --background-y: 50%;
  --rotate-x: 0deg;
  --rotate-y: 0deg;
  --move-x: 0px;
  --move-y: 0px;
  --img-x: 0px;
  --img-y: 0px;
}
.aw-tilt-shell {
  transform-style: preserve-3d;
  transform: translate3d(var(--move-x), var(--move-y), 0) rotateX(var(--rotate-y)) rotateY(var(--rotate-x));
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.aw-tilt-wrap[data-active="1"] .aw-tilt-shell {
  transition: none;
  z-index: 10;
}
.aw-tilt-media {
  transform: translate3d(var(--img-x), var(--img-y), 0) scale(1);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.aw-tilt-wrap[data-active="1"] .aw-tilt-media {
  transform: translate3d(var(--img-x), var(--img-y), 0) scale(1.08);
  transition: none;
}
.aw-tilt-caption {
  transform: translateZ(26px);
}
.aw-tilt-glow {
  background: radial-gradient(
    circle at var(--pointer-x) var(--pointer-y),
    rgba(113, 139, 114, 0.24),
    rgba(214, 174, 112, 0.22) 48%,
    transparent 74%
  );
  filter: blur(22px);
}
.aw-tilt-wrap[data-active="1"] .aw-tilt-glow {
  opacity: 0.9;
}
.aw-tilt-glare {
  opacity: 0;
  background: radial-gradient(
    farthest-corner circle at var(--pointer-x) var(--pointer-y),
    rgba(255, 255, 255, 0.42) 0%,
    rgba(220, 240, 230, 0.16) 28%,
    rgba(0, 0, 0, 0.18) 85%
  );
  mix-blend-mode: overlay;
  transition: opacity 0.4s ease;
}
.aw-tilt-shine {
  opacity: 0;
  background: linear-gradient(
    125deg,
    transparent 20%,
    rgba(255, 255, 255, 0.26) 46%,
    rgba(215, 237, 226, 0.18) 54%,
    transparent 78%
  );
  background-size: 220% 220%;
  background-position: var(--background-x) var(--background-y);
  mix-blend-mode: soft-light;
  transition: opacity 0.4s ease;
}
.aw-tilt-wrap[data-active="1"] .aw-tilt-glare,
.aw-tilt-wrap[data-active="1"] .aw-tilt-shine {
  opacity: 1;
}
.aw-cursor-pill {
  position: absolute;
  left: var(--pointer-x);
  top: var(--pointer-y);
  transform: translate(-50%, -50%) scale(0.65);
  opacity: 0;
  z-index: 15;
  padding: 8px 15px;
  border-radius: 9999px;
  background: rgba(41, 77, 58, 0.94);
  color: #FAF7F0;
  border: 1px solid rgba(214, 174, 112, 0.45);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  white-space: nowrap;
  box-shadow: 0 10px 24px -8px rgba(41, 77, 58, 0.48);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition: opacity 0.22s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}
@media (hover: hover) {
  .aw-tilt-wrap[data-active="1"] .aw-tilt-shell a {
    cursor: none;
  }
  .aw-tilt-wrap[data-active="1"] .aw-cursor-pill {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
`;

export default function AgeWellGrid() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <style>{AW_TILT_CSS}</style>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 sm:gap-y-12">
        {AGEWELL_CATEGORIES.map((cat, idx) => (
          <AgeWellTiltCard key={cat.slug} cat={cat} index={idx} />
        ))}
      </div>
    </div>
  );
}
