"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BadgeCheck, GraduationCap, Phone, Stethoscope } from "lucide-react";
import HomeCard from "../HomeCard/HomeCard";

/*
  Direction C: "Recovery path".
  The one orchestrated motion is the line that draws itself as you scroll,
  lighting each milestone. Everything else stays quiet.
  Motion is disabled for prefers-reduced-motion (the path renders fully drawn).
*/
const css = `
@keyframes fp-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fp-zoom {
  from { transform: scale(1.1); }
  to   { transform: scale(1); }
}
@keyframes fp-img-in {
  from { clip-path: inset(0 100% 0 0); opacity: .55; }
  to   { clip-path: inset(0 0 0 0); opacity: 1; }
}
@keyframes fp-ring {
  0%   { box-shadow: 0 0 0 0 rgba(108,104,221,.45); }
  100% { box-shadow: 0 0 0 14px rgba(108,104,221,0); }
}
@keyframes fp-ring-white {
  0%   { box-shadow: 0 0 0 0 rgba(255,255,255,.6); }
  100% { box-shadow: 0 0 0 14px rgba(255,255,255,0); }
}

.fp-reveal { opacity: 0; }
.fp-reveal.fp-on { animation: fp-up .7s cubic-bezier(.2,.8,.2,1) var(--fp-delay, 0ms) both; }

/* Founder photo: horizontal curtain reveal + gentle settle */
.fp-media { clip-path: inset(0 100% 0 0); }
.fp-media.fp-on { animation: fp-img-in 1.05s cubic-bezier(.22,1,.36,1) both; }
.fp-zoom { transform: scale(1.06); }
.fp-media.fp-on .fp-zoom { animation: fp-zoom 1.5s cubic-bezier(.22,1,.36,1) .05s both; }

/* Path fill: vertical on mobile, horizontal on desktop */
.fp-fill {
  transform-origin: top;
  transform: scaleY(var(--p, 0));
  will-change: transform;
}
@media (min-width: 1024px) {
  .fp-fill {
    transform-origin: left;
    transform: scaleX(var(--p, 0));
  }
}

.fp-node-live { animation: fp-ring 2s ease-out infinite; }
.fp-cta-ring  { animation: fp-ring-white 2.2s ease-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .fp-reveal { opacity: 1; }
  .fp-media { clip-path: none; }
  .fp-reveal.fp-on, .fp-zoom, .fp-media.fp-on, .fp-media.fp-on .fp-zoom, .fp-node-live, .fp-cta-ring { animation: none !important; }
  .fp-media .fp-zoom { transform: none !important; }
  .fp-fill { transition: none !important; }
}
`;

const steps = [
  {
    key: "trained",
    title: "Trained",
    icon: GraduationCap,
    items: ["Master in Neurophysiotherapy", "Fellowship in Neuro-Rehab, UK"],
  },
  {
    key: "practised",
    title: "Practised",
    icon: Stethoscope,
    items: [
      "Ex-Consultant, Mission Walk, Hyderabad",
      "Ex-Consultant, Nanavati Hospital, Mumbai",
    ],
  },
  {
    key: "certified",
    title: "Certified",
    icon: BadgeCheck,
    items: [
      "Internationally Certified Autism Therapist",
      "Internationally Certified Garbh Sanskar Coach",
      "Certified Spine Rehab Specialist, USA",
      "Certified Aquatic Therapist",
    ],
  },
];

const TOTAL_STEPS = steps.length + 1; // + the booking step

const delay = (ms: number) => ({ "--fp-delay": `${ms}ms` } as React.CSSProperties);

/** Adds the "on" state once the element scrolls into view (runs once). */
function useInView<T extends Element>(threshold = 0.1) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export default function Founder() {
  const { ref: introRef, inView } = useInView<HTMLElement>(0.08);
  const on = inView ? "fp-on" : "";

  const pathRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(1); // how many milestones are lit

  // Scroll progress drives the line (via a CSS variable) and the lit milestones
  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.setProperty("--p", "1");
      setActive(TOTAL_STEPS);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height * 0.9)));
      el.style.setProperty("--p", p.toFixed(3));
      const lit = Math.min(TOTAL_STEPS, Math.floor(p * (TOTAL_STEPS - 1) + 0.02) + 1);
      setActive((prev) => (prev === lit ? prev : lit));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const nodeClass = (lit: boolean, current: boolean) =>
    `relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
      lit
        ? "border-transparent bg-gradient-to-br from-[#6c68dd] to-[#8583e1] text-white shadow-md shadow-[#6c68dd]/30"
        : "border-[#dcdaff] bg-white text-[#b3b0ee]"
    } ${current ? "fp-node-live" : ""}`;

  return (
    <div className="w-full bg-inherit font-sans">
      <style>{css}</style>

      {/* ===================== INTRO: PHOTO + STORY ===================== */}
      <section
        ref={introRef}
        aria-labelledby="founder-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Photo */}
          <div className={`fp-media ${on} lg:col-span-4`}>
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none overflow-hidden rounded-2xl border border-[#dcdaff] shadow-[0_20px_40px_-16px_rgba(108,104,221,0.4)]">
              <div className="relative aspect-[16/11] sm:aspect-[16/9] lg:aspect-[4/4.6] w-full bg-[#f0f0ff]">
                <Image
                  src="https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/IMG_2805%20(1).JPG"
                  alt="Dr. Tanvi Katariya - Founder of Physiophy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="fp-zoom object-cover object-top"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#2b2870]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-medium text-white/80">Founder, Physiophy</p>
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight">Dr. Tanvi Katariya</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="lg:col-span-8 space-y-4">
            <div className={`fp-reveal ${on}`} style={delay(120)}>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dcdaff] bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#6c68dd]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6c68dd]" aria-hidden="true" />
                Leadership &amp; Vision
              </span>
              <h2
                id="founder-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-[1.15] tracking-tight text-gray-900"
              >
                From Passion to Practice: The Founder’s Journey
              </h2>
              <div
                className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#6c68dd] to-[#22c55e]"
                aria-hidden="true"
              />
            </div>

            <div className={`fp-reveal ${on} space-y-2.5`} style={delay(240)}>
              <p className="text-sm sm:text-[15px] leading-relaxed text-gray-700">
                <strong className="font-semibold text-gray-900">Physiophy</strong> is more than a
                rehabilitation center—it’s a sanctuary of transformation, resilience, and hope.
                Founded by{" "}
                <strong className="font-semibold text-[#6c68dd]">Dr. Tanvi Katariya</strong>, a
                distinguished physiotherapist with over five years of specialized expertise,
                Physiophy embodies the belief that healing transcends mere recovery.
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-gray-700">
                As a celebrity physiotherapist, Dr. Katariya has worked with renowned personalities
                across India, yet her true calling lies in democratizing world-class
                rehabilitation. Her patient-centric philosophy redefines physiotherapy as an
                empowering movement toward strength, clinical innovation, and long-term functional
                recovery.
              </p>
            </div>

            <figure
              className={`fp-reveal ${on} rounded-r-xl border-l-4 border-[#6c68dd] bg-gradient-to-r from-[#f0f0ff] to-transparent py-3 pl-4 pr-3`}
              style={delay(360)}
            >
              <blockquote className="text-sm sm:text-base italic leading-relaxed text-gray-800">
                “Every patient is a unique story. At Physiophy, we weave expertise, compassion, and
                dedication into every journey, breaking barriers and celebrating every step
                forward.”
              </blockquote>
              <figcaption className="mt-1.5 text-xs sm:text-sm font-bold text-[#6c68dd]">
                Dr. Tanvi Katariya, Founder
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===================== RECOVERY PATH ===================== */}
      <section
        aria-labelledby="path-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12"
      >
        <div className="mb-6 text-center">
          <h2 id="path-heading" className="text-lg sm:text-xl font-bold text-gray-900">
            At Physiophy, we don’t just heal, we transform lives.
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-500">The path behind the practice</p>
        </div>

        <div
          ref={pathRef}
          className="relative grid grid-cols-1 gap-7 lg:grid-cols-4 lg:gap-6"
          style={{ "--p": 0 } as React.CSSProperties}
        >
          {/* Track + fill (vertical on mobile, horizontal on desktop) */}
          <div
            className="pointer-events-none absolute left-[15px] top-4 bottom-4 w-0.5 rounded-full bg-[#dcdaff] lg:left-[12.5%] lg:right-[12.5%] lg:top-[15px] lg:bottom-auto lg:h-0.5 lg:w-auto"
            aria-hidden="true"
          >
            <div className="fp-fill h-full w-full rounded-full bg-gradient-to-b from-[#6c68dd] to-[#22c55e] lg:bg-gradient-to-r" />
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            const lit = active > i;
            const current = active === i + 1 && active < TOTAL_STEPS;
            return (
              <div
                key={step.key}
                className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center"
              >
                <div className={nodeClass(lit, current)}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div
                  className={`transition-all duration-500 ${
                    lit ? "opacity-100 translate-y-0" : "opacity-40 translate-y-1"
                  }`}
                >
                  <h3 className="text-base font-bold text-gray-900">{step.title}</h3>
                  <ul className="mt-1.5 space-y-1">
                    {step.items.map((item) => (
                      <li key={item} className="text-xs sm:text-sm font-bold leading-snug text-gray-800">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* Final step: booking */}
          <div className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center">
            <div className={nodeClass(active >= TOTAL_STEPS, false)}>
              <Phone className="h-4 w-4" aria-hidden="true" />
            </div>
            <div
              className={`transition-all duration-500 ${
                active >= TOTAL_STEPS ? "opacity-100 translate-y-0" : "opacity-40 translate-y-1"
              }`}
            >
              <h3 className="text-base font-bold text-gray-900">Begin</h3>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-snug text-gray-600">
                Your healing journey starts with one call.
              </p>
              <a
                href="tel:+919970127614"
                className="fp-cta-ring mt-3 inline-flex items-center gap-2 rounded-xl bg-[#6c68dd] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6c68dd]/30 transition duration-300 hover:-translate-y-0.5 hover:bg-[#5c58cf] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#6c68dd] focus-visible:ring-offset-2"
                aria-label="Book your consultation by calling +91 99701 27614"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Book Your Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SUPPORTING CARDS ===================== */}
      <HomeCard />
    </div>
  );
}