"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Footprints,
  HeartHandshake,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { AGEWELL_CATEGORIES } from "./ageWellData";
import VerticalContactForm from "@/app/components/VerticalContactForm/VerticalContactForm";

const HERO_IMAGE =
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-fitness-active-ageing.jpg";

const ABOUT_IMAGE =
  "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/her-health/womens-bone-joint-health.jpg";

const CARE_HIGHLIGHTS = [
  {
    icon: Footprints,
    title: "Mobility & Balance Improvement",
    description:
      "Steady walking mechanics, vestibular care for dizziness or vertigo, and everyday coordination drills so every step feels sure and unhurried.",
    points: ["Gait & stride assessment", "Vestibular & vertigo rehab", "Outdoor walking confidence"],
    href: "/agewell-50/balance-fall-prevention",
    cta: "Explore Balance Care",
  },
  {
    icon: HeartHandshake,
    title: "Joint Pain & Arthritis Management",
    description:
      "Gentle, evidence-based physiotherapy for knees, hips, and shoulders — easing morning stiffness and guiding calm recovery after joint replacements.",
    points: ["Knee & hip osteoarthritis", "Frozen shoulder relief", "Pre & post-replacement rehab"],
    href: "/agewell-50/joint-arthritis-care",
    cta: "Explore Joint Care",
  },
  {
    icon: Activity,
    title: "Strength & Flexibility",
    description:
      "Respectful, progressive resistance and mobility training to rebuild muscle lost with age, climb stairs comfortably, and rise from chairs with ease.",
    points: ["Sarcopenia & muscle strength", "Stair & sit-to-stand power", "Daily flexibility flows"],
    href: "/agewell-50/muscle-strength-functional-fitness",
    cta: "Explore Strength Care",
  },
  {
    icon: ShieldCheck,
    title: "Fall Prevention",
    description:
      "Proactive fall-risk screening paired with balance confidence exercises and practical home safety advice for lasting peace of mind.",
    points: ["Fall-risk screening", "Reaction & stability training", "Home safety guidance"],
    href: "/agewell-50/balance-fall-prevention",
    cta: "Explore Fall Prevention",
  },
];

const EXPERTS = [
  {
    name: "Dr. Tanvi Katariya",
    role: "Founder & Senior Neuro Physiotherapist",
    focus: "Leadership · Neuro & Active Ageing Care",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-1.png",
    href: "/Doctors/DrTanvi",
  },
  {
    name: "Dr. Urvashi Gahukar",
    role: "Shrikrishna Nagar Branch Head",
    focus: "Orthopaedic & Joint Rehabilitation",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-2.png",
    href: "/Doctors/DrUrvashi",
  },
  {
    name: "Dr. Tejas Rathod",
    role: "Consultant Physiotherapist (BPT)",
    focus: "Stroke, Neuro & Orthopaedic Recovery",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-tejas-rathod.png",
    href: "/Doctors/DrTejas",
  },
  {
    name: "Dr. Apurva Teltumbade",
    role: "Consultant Physiotherapist (BPT)",
    focus: "Customised Care & Home Physiotherapy",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-apurva-teltumbade.png",
    href: "/Doctors/DrApurva",
  },
];

const STORIES = [
  {
    name: "Shailendra Purale",
    text: "My experience was very good at this clinic. Proper guidance & treatment was given to me. I feel very good and relaxed. Thank you for giving me the best treatment to Doctor & their staff.",
    rating: 4,
    date: "Verified Google Review",
  },
  {
    name: "Champadevi Gundecha",
    text: "Best clinic and supreme trained doctors. I was relieved in no time.",
    rating: 4,
    date: "Verified Google Review",
  },
  {
    name: "Manda Waghmare",
    text: "Good clinic and doctors are highly qualified.",
    rating: 4,
    date: "Verified Google Review",
  },
  {
    name: "Adinath Bhagat",
    text: "Good treatment done in this hospital. I am satisfied with the services.",
    rating: 5,
    date: "Verified Google Review",
  },
];

export function AgeWellHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#FAF7F0] pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Soft organic sage & warm gold washes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-24 right-[-8%] w-[560px] h-[560px] sm:w-[700px] sm:h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(113,139,114,0.2) 0%, rgba(240,235,221,0.12) 45%, rgba(250,247,240,0) 72%)",
          }}
        />
        <div
          className="absolute bottom-[-18%] -left-24 w-[480px] h-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(214,174,112,0.18) 0%, rgba(250,247,240,0) 70%)",
          }}
        />
        {/* Subtle bottom organic wave */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-14 sm:h-20 text-white"
        >
          <path
            fill="currentColor"
            d="M0,64 C280,118 540,12 860,64 C1120,106 1300,48 1440,32 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EBF1EB] border border-[#CBD8CB] text-[#294D3A] text-xs font-semibold uppercase tracking-[0.18em]">
              <Leaf className="w-3.5 h-3.5 text-[#718B72]" />
              Healthy Ageing &amp; Mobility
            </div>

            <h1 className="font-lora text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.09] tracking-[-0.015em] text-[#294D3A]">
              Move with strength.{" "}
              <span className="italic font-normal text-[#718B72]">
                Age with confidence.
              </span>
            </h1>

            <p className="text-lg sm:text-[19px] text-[#3E4C43] leading-[1.65] max-w-xl">
              Thoughtful physiotherapy designed for adults 50+ to protect
              independence, ease joint stiffness, improve balance, and keep
              everyday life joyful — at home or in our Nagpur clinics.
            </p>

            {/* Accessible Large CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#book"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#294D3A] text-[#FAF7F0] text-[15.5px] font-semibold hover:bg-[#1E3B2B] transition-all duration-200 shadow-[0_14px_30px_-14px_rgba(41,77,58,0.55)]"
              >
                <Calendar className="w-4 h-4 text-[#D6AE70]" />
                Book an Appointment
              </Link>
              <Link
                href="#programs"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border-2 border-[#294D3A]/25 bg-white/80 text-[#294D3A] text-[15.5px] font-semibold hover:border-[#294D3A] hover:bg-white transition-all duration-200"
              >
                Explore 9 Care Pillars
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Warm Trust Strip */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-5 border-t border-[#E3DCC9] text-[14.5px] text-[#45544A]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#718B72]" />
                In-Clinic &amp; Home Visits
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#718B72]" />
                Dhantoli &amp; Kharbi, Nagpur
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#718B72]" />
                Gentle, 1-on-1 Pacing
              </span>
            </div>
          </motion.div>

          {/* Right Organic Curved Arch Photograph + Floating Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[490px] lg:ml-auto lg:mr-0">
              {/* Soft beige backing arch */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 bottom-5 left-5 rounded-t-[260px] rounded-b-[40px] bg-[#E8E0CC] border border-[#D6AE70]/35"
              />

              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-[260px] rounded-b-[32px] bg-[#E8E3D5] border-4 border-white shadow-[0_28px_60px_-28px_rgba(41,77,58,0.34)]">
                <Image
                  src={HERO_IMAGE}
                  alt="Active, smiling adult over 50 stretching gracefully in warm natural sunlight"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#294D3A]/45 via-transparent to-transparent"
                />
              </div>

              {/* Subtle Floating Benefit Card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-8 sm:-left-10 bg-white rounded-2xl px-5 py-4 shadow-[0_18px_38px_-16px_rgba(41,77,58,0.28)] border border-[#E5DEC9] flex items-center gap-3.5 max-w-[300px]"
              >
                <span className="w-11 h-11 rounded-full bg-[#EBF1EB] text-[#294D3A] flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5 text-[#718B72]" />
                </span>
                <div>
                  <p className="font-lora text-[15px] font-semibold text-[#294D3A] leading-snug">
                    Stay Steady &amp; Independent
                  </p>
                  <p className="text-[13px] text-[#556359] mt-0.5">
                    Clinic sessions &amp; home visits
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function AboutAgeWellSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="w-full bg-white py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[28px] bg-[#F0EBDD] border border-[#E5DEC9] shadow-[0_20px_44px_-24px_rgba(41,77,58,0.22)]">
              <Image
                src={ABOUT_IMAGE}
                alt="Healthy ageing mobility and joint care session in natural light"
                fill
                sizes="(max-width: 1024px) 95vw, 40vw"
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718B72]">
              About AgeWell 50+
            </p>
            <h2 className="font-lora text-3xl sm:text-4xl font-semibold text-[#294D3A] leading-tight">
              Physiotherapy built around the real joys of everyday living.
            </h2>
            <p className="text-[17px] text-[#3E4C43] leading-[1.7] max-w-2xl">
              Growing older shouldn&apos;t mean giving up morning walks, playing
              with grandchildren, climbing stairs comfortably, or sitting on the
              floor with family. AgeWell 50+ combines gentle clinical
              physiotherapy with respectful pacing — helping adults in their
              50s, 60s, 70s, and beyond move with dignity and ease.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] p-5">
                <p className="font-lora text-2xl font-semibold text-[#294D3A]">
                  9
                </p>
                <p className="text-sm text-[#4A594F] mt-1">
                  Focused healthy-ageing pillars
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] p-5">
                <p className="font-lora text-2xl font-semibold text-[#294D3A]">
                  50+ to 80+
                </p>
                <p className="text-sm text-[#4A594F] mt-1">
                  Tailored safely to your pace
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] p-5">
                <p className="font-lora text-2xl font-semibold text-[#294D3A]">
                  Family-First
                </p>
                <p className="text-sm text-[#4A594F] mt-1">
                  Caregiver &amp; home safety guidance
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CareFocusSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="care-focus"
      className="w-full bg-[#EEF3EE] py-20 sm:py-24 border-y border-[#DBE5DB]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718B72] mb-2.5">
            What We Focus On
          </p>
          <h2 className="font-lora text-3xl sm:text-4xl font-semibold text-[#294D3A] leading-tight">
            Everyday confidence, supported gently step by step.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CARE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (idx % 2) * 0.08 }}
                className="rounded-3xl bg-white border border-[#DCE5DC] p-7 sm:p-8 shadow-[0_12px_32px_-22px_rgba(41,77,58,0.2)] hover:shadow-[0_20px_42px_-22px_rgba(41,77,58,0.28)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EBF1EB] text-[#294D3A] mb-5">
                    <Icon className="w-6 h-6 text-[#294D3A]" />
                  </span>
                  <h3 className="font-lora text-2xl font-semibold text-[#294D3A]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-[#3E4C43] leading-[1.65] mt-2.5">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 text-[15px] text-[#303D35]"
                      >
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#718B72] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#294D3A] hover:text-[#718B72] transition-colors mt-7 pt-5 border-t border-[#E8EFE8]"
                >
                  {item.cta}
                  <ArrowRight className="w-4 h-4 text-[#D6AE70]" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AgeWellExpertsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experts" className="w-full bg-white py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718B72] mb-2.5">
              Expert Physiotherapists
            </p>
            <h2 className="font-lora text-3xl sm:text-4xl font-semibold text-[#294D3A]">
              Warm, experienced hands guiding every session
            </h2>
          </div>
          <Link
            href="/pages/About"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#294D3A] hover:text-[#718B72] transition-colors shrink-0"
          >
            Meet the full team
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTS.map((doc, idx) => (
            <motion.div
              key={doc.name}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
            >
              <Link
                href={doc.href}
                className="group flex flex-col h-full rounded-3xl bg-[#FAF7F0] border border-[#E6DFCE] overflow-hidden shadow-[0_10px_28px_-20px_rgba(41,77,58,0.18)] hover:border-[#718B72] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[4/4.2] w-full bg-[#ECE6D8] overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-lora text-lg font-semibold text-[#294D3A] group-hover:text-[#718B72] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#718B72] mt-1">
                    {doc.role}
                  </p>
                  <p className="text-[13.5px] text-[#4A594F] mt-2 leading-relaxed flex-1">
                    {doc.focus}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#294D3A] mt-4 pt-3 border-t border-[#E6DFCE]">
                    View Profile
                    <ArrowRight className="w-4 h-4 text-[#D6AE70]" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AgeWellStoriesSection() {
  const [index, setIndex] = useState(0);
  const total = STORIES.length;
  const current = STORIES[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      id="stories"
      className="w-full bg-[#F0EBDD] py-20 sm:py-24 border-y border-[#E2D9C2]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DFD6BF]">
              <div className="flex items-center gap-0.5 text-[#D6AE70]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D6AE70]" />
                ))}
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#294D3A]">
                Verified Patient Stories
              </span>
            </div>

            <h2 className="font-lora text-3xl sm:text-4xl font-semibold text-[#294D3A] leading-tight">
              Words from patients &amp; families we&apos;ve cared for
            </h2>

            <p className="text-[16.5px] text-[#3E4C43] leading-relaxed">
              Genuine reviews shared by families across Nagpur who trust
              PhysioPhy for thoughtful, steady recovery.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous story"
                className="w-12 h-12 rounded-full border-2 border-[#294D3A]/20 bg-white text-[#294D3A] hover:border-[#294D3A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next story"
                className="w-12 h-12 rounded-full bg-[#294D3A] text-[#FAF7F0] hover:bg-[#1E3B2B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="ml-2 text-sm font-medium text-[#546458]">
                0{index + 1} / 0{total}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-white border border-[#E2D9C2] p-8 sm:p-11 shadow-[0_20px_48px_-28px_rgba(41,77,58,0.22)]"
              >
                <Quote className="w-10 h-10 text-[#D6AE70] mb-5" />
                <p className="font-lora text-xl sm:text-[23px] text-[#294D3A] leading-[1.6] min-h-[112px]">
                  &ldquo;{current.text}&rdquo;
                </p>

                <div className="mt-8 pt-6 border-t border-[#EEE8D8] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-bold text-[#294D3A]">
                      {current.name}
                    </p>
                    <p className="text-sm text-[#617065]">{current.date}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#D6AE70]">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-[#D6AE70]" />
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AgeWellBookingSection() {
  return (
    <section id="book" className="w-full bg-[#FAF7F0] py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-white border border-[#E4DCC7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_22px_50px_-30px_rgba(41,77,58,0.22)]">
          {/* Left: Warm Clinic Info + Quick Actions */}
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718B72] mb-2">
                  Visit or Request a Home Visit
                </p>
                <h2 className="font-lora text-3xl sm:text-4xl font-semibold text-[#294D3A]">
                  Two welcoming clinics across Nagpur
                </h2>
                <p className="text-[15.5px] text-[#4A594F] mt-3 leading-relaxed">
                  Leave your details for a calm, unhurried callback — or reach
                  our Dhantoli or Kharbi team directly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#718B72]">
                    <MapPin className="w-4 h-4" />
                    Dhantoli Branch
                  </div>
                  <p className="text-[14.5px] text-[#3E4C43] leading-relaxed">
                    Ground Floor, Hyatt Medicare, Besides Get Wel Hospital,
                    Dhantoli, Nagpur 440012
                  </p>
                  <a
                    href="tel:+919970127614"
                    className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#294D3A] hover:text-[#718B72] pt-1"
                  >
                    <Phone className="w-4 h-4 text-[#718B72]" />
                    +91 99701 27614
                  </a>
                </div>

                <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6DFCE] p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#718B72]">
                    <MapPin className="w-4 h-4" />
                    Kharbi Branch
                  </div>
                  <p className="text-[14.5px] text-[#3E4C43] leading-relaxed">
                    Plot No 83, Beside Bhavan&apos;s School Gate No 1, Shrikrishna
                    Nagar, Kharbi, Nagpur 440024
                  </p>
                  <a
                    href="tel:+917020427614"
                    className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#294D3A] hover:text-[#718B72] pt-1"
                  >
                    <Phone className="w-4 h-4 text-[#718B72]" />
                    +91 70204 27614
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-[15px] text-[#4A594F]">
                <Clock className="w-4.5 h-4.5 text-[#718B72] shrink-0" />
                <span>Monday – Saturday · 9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919970127614"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-[#294D3A]/20 bg-[#FAF7F0] text-[#294D3A] text-[14.5px] font-semibold hover:border-[#294D3A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#718B72]" />
                  Call Us
                </a>
                <a
                  href="https://wa.me/919970127614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#EBF1EB] border border-[#CBD8CB] text-[#294D3A] text-[14.5px] font-semibold hover:bg-[#DCE7DC] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#294D3A]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Forest Green Contact Form Panel */}
          <div className="lg:col-span-6 bg-[#294D3A] text-[#FAF7F0] p-8 sm:p-10 lg:p-12 flex flex-col justify-center gap-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(214,174,112,0.22) 0%, rgba(41,77,58,0) 70%)",
              }}
            />

            <div className="relative space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE70]">
                Book an Appointment
              </p>
              <h3 className="font-lora text-2xl sm:text-3xl font-semibold leading-snug text-white">
                Arrange a gentle 1-on-1 assessment
              </h3>
            </div>

            <div className="relative">
              <VerticalContactForm
                theme="agewell"
                brandName="AgeWell 50+"
                showVisitType
                options={AGEWELL_CATEGORIES.map((cat) => ({
                  label: `${cat.number}. ${cat.shortTitle}`,
                  value: cat.title,
                }))}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
