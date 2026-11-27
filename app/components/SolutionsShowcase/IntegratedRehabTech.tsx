"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Cpu,
  Glasses,
  BrainCircuit,
  HandHeart,
  ArrowRight,
} from "lucide-react";
import styles from "./IntegratedRehabTech.module.css";

interface Pillar {
  id: string;
  badge: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  iconAnimClass: string;
  iconBoxExtraClass?: string;
  accentColor: string;
  accentGlow: string;
  metrics: string[];
}

const corePillars: Pillar[] = [
  {
    id: "robotic-setup",
    badge: "1st in Central India",
    title: "Robotic Setup",
    desc: "Advanced motorized robotic gait trainers and body-weight support systems for precise, safe, high-repetition motor rehabilitation.",
    icon: Cpu,
    iconAnimClass: styles.iconRobotic,
    accentColor: "#6c68dd",
    accentGlow: "rgba(108, 104, 221, 0.34)",
    metrics: ["1000+ Assisted Steps", "Automated Pelvic Support", "Zero-Fall Gravity Balance"],
  },
  {
    id: "virtual-reality",
    badge: "Neuro-Immersion",
    title: "Virtual Reality",
    desc: "Gamified 3D virtual sensorimotor feedback that stimulates neuroplasticity and brain rewiring during stroke and motor recovery.",
    icon: Glasses,
    iconAnimClass: styles.iconVr,
    iconBoxExtraClass: styles.iconBoxVr,
    accentColor: "#0284c7",
    accentGlow: "rgba(2, 132, 199, 0.32)",
    metrics: ["Real-time 3D Biofeedback", "Proprioception Retraining", "Interactive Motor Games"],
  },
  {
    id: "artificial-intelligence",
    badge: "Smart Analytics",
    title: "Artificial Intelligence",
    desc: "Computer vision and AI motion tracking that analyze millimeter-level joint angles and detect biomechanical asymmetries dynamically.",
    icon: BrainCircuit,
    iconAnimClass: styles.iconAi,
    iconBoxExtraClass: styles.iconBoxAi,
    accentColor: "#22c55e",
    accentGlow: "rgba(34, 197, 94, 0.32)",
    metrics: ["Millimeter Joint Tracking", "Adaptive Resistance Modeling", "Automated Progress Charts"],
  },
  {
    id: "manual-therapy",
    badge: "Clinical Touch",
    title: "Manual Therapy",
    desc: "Skilled hands-on clinical care from certified senior physiotherapists, combining joint mobilization and fascial release with robotic precision.",
    icon: HandHeart,
    iconAnimClass: styles.iconManual,
    accentColor: "#d97706",
    accentGlow: "rgba(217, 119, 6, 0.32)",
    metrics: ["Certified Specialist Hands", "Joint & Fascial Mobilization", "Kinetic Chain Alignment"],
  },
];

/** Self-drawing SVG check circle animated via stroke-dashoffset */
function AnimatedCheckIcon({ delayMs }: { delayMs: number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-3.5 h-3.5 text-[#22c55e] shrink-0"
      aria-hidden="true"
      style={{ "--item-delay": `${delayMs}ms` } as React.CSSProperties}
    >
      <circle
        cx="8"
        cy="8"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        className={styles.checkCirclePath}
      />
      <path
        d="M5.2 8.2L7.1 10.1L10.9 6.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={styles.checkTickPath}
      />
    </svg>
  );
}

export default function IntegratedRehabTech() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setStepCount(1000);
      return;
    }

    let rafId = 0;

    // Trigger once when ~20% of the section enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;

        setIsVisible(true);
        observer.disconnect();

        // Count up "1000+" from 0 to 1000 over 1500ms
        const duration = 1500;
        const startTime = performance.now();

        const updateCounter = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic for smooth deceleration
          const eased = 1 - Math.pow(1 - progress, 3);
          setStepCount(Math.round(eased * 1000));

          if (progress < 1) {
            rafId = requestAnimationFrame(updateCounter);
          }
        };

        rafId = requestAnimationFrame(updateCounter);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      id="robotic-physiotherapy"
      ref={sectionRef}
      className={`mb-16 sm:mb-20 ${styles.section} ${isVisible ? styles.isVisible : ""}`}
    >
      {/* Header: Badge pops in -> Heading blurs to sharp -> Subtitle fades in */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
        <div
          className={`inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-5 py-2.5 sm:px-7 sm:py-3 rounded-2xl sm:rounded-full bg-gradient-to-r from-amber-100 via-amber-50 to-emerald-50 border-2 border-amber-400/90 text-amber-950 ${styles.badgeReveal} ${styles.pioneerBanner}`}
        >
          <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-400/25 border border-amber-400/60 shrink-0">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 fill-amber-400" />
          </span>
          <span className="text-sm sm:text-base md:text-lg font-black uppercase tracking-wider text-amber-900">
            1st in Central India
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-sm sm:text-base md:text-lg font-black uppercase tracking-wider text-emerald-700">
            Robotic Physiotherapy
          </span>
        </div>

        <h3
          className={`text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight ${styles.headingReveal}`}
        >
          Integrated Rehabilitation Technology
        </h3>
        <p
          className={`text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto ${styles.subtitleReveal}`}
        >
          Combining next-generation robotic gait systems, immersive virtual reality, and artificial intelligence precision with certified hands-on clinical therapy.
        </p>
      </div>

      {/* 4 Square Cards Grid (120ms stagger per card) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {corePillars.map((pillar, index) => {
          const Icon = pillar.icon;
          const cardDelayMs = 300 + index * 120;

          return (
            <div
              key={pillar.id}
              className={`${styles.cardReveal} ${isVisible ? styles.cardVisible : ""}`}
              style={
                {
                  "--card-delay": `${cardDelayMs}ms`,
                  "--accent": pillar.accentColor,
                  "--accent-glow": pillar.accentGlow,
                } as React.CSSProperties
              }
            >
              <div
                className={`bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/80 shadow-sm flex flex-col justify-between group relative overflow-hidden h-full ${styles.card}`}
              >
                {/* Top accent bar: grows from 4px to 6px on hover */}
                <div
                  className={`absolute top-0 left-0 right-0 opacity-90 ${styles.topBar}`}
                />

                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between gap-2 mb-4 mt-1">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${styles.iconBox} ${pillar.iconBoxExtraClass ?? ""}`}
                      style={{
                        backgroundColor: `${pillar.accentColor}15`,
                        color: pillar.accentColor,
                        border: `1px solid ${pillar.accentColor}30`,
                      }}
                    >
                      <Icon className={`w-6 h-6 stroke-[2.2] ${pillar.iconAnimClass}`} />
                    </div>
                    <span
                      className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${pillar.accentColor}12`,
                        color: pillar.accentColor,
                        border: `1px solid ${pillar.accentColor}25`,
                      }}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  <h4 className="text-lg font-extrabold text-gray-900 mb-1.5 group-hover:text-[#6c68dd] transition-colors">
                    {pillar.title}
                  </h4>

                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {pillar.desc}
                  </p>

                  {/* Checklist: SVG check-circles draw themselves + labels slide in (150ms stagger) */}
                  <div className="space-y-1.5 pt-3 border-t border-gray-100 mb-4">
                    {pillar.metrics.map((metric, mIdx) => {
                      const itemDelayMs = cardDelayMs + 150 + mIdx * 150;
                      const displayMetric =
                        pillar.id === "robotic-setup" && mIdx === 0
                          ? `${stepCount}+ Assisted Steps`
                          : metric;

                      return (
                        <div
                          key={mIdx}
                          className="flex items-center gap-1.5 text-[11px] text-gray-700"
                        >
                          <AnimatedCheckIcon delayMs={itemDelayMs} />
                          <span
                            className={`font-medium truncate ${styles.checkLabel}`}
                            style={{ "--item-delay": `${itemDelayMs}ms` } as React.CSSProperties}
                          >
                            {displayMetric}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <Link
                  href="#bookappointment"
                  className={`inline-flex items-center justify-between text-xs font-bold text-[#6c68dd] hover:text-[#504bc2] pt-2 border-t border-gray-100 ${styles.ctaLink}`}
                >
                  <span className={styles.ctaText}>Inquire for {pillar.title}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${styles.ctaArrow}`} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
