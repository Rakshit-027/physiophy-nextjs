"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { HER_HEALTH_CATEGORIES } from "./herHealthData";
import VerticalContactForm from "@/app/components/VerticalContactForm/VerticalContactForm";

const CONDITION_TABS = [
  {
    id: "hormonal",
    label: "Hormonal & Cycle",
    slug: "hormonal-reproductive-health",
  },
  {
    id: "pregnancy",
    label: "Pregnancy & Antenatal",
    slug: "pre-pregnancy-antenatal-care",
  },
  {
    id: "postpartum",
    label: "Postpartum Recovery",
    slug: "post-pregnancy-postpartum-recovery",
  },
  {
    id: "pelvic",
    label: "Pelvic Floor",
    slug: "pelvic-floor-intimate-health",
  },
  {
    id: "menopause",
    label: "Menopause & Bones",
    slug: "menopause-perimenopause-care",
  },
  {
    id: "pain",
    label: "Pain & Posture",
    slug: "womens-pain-management",
  },
];

const WHY_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Private, Stigma-Free 1-on-1 Care",
    description:
      "Dedicated private assessment rooms for pelvic floor, intimate health, antenatal, and postpartum consultations.",
    metric: "100% Discreet",
  },
  {
    icon: Stethoscope,
    title: "Women-Focused Clinical Protocols",
    description:
      "Evidence-based physiotherapy tailored specifically to female physiology across hormones, pregnancy, midlife, and ageing.",
    metric: "15 Verticals",
  },
  {
    icon: Activity,
    title: "Modern Rehab Technology",
    description:
      "From pelvic biofeedback and manual therapy to AI-assisted and robotic-assisted neurological rehabilitation where appropriate.",
    metric: "Advanced Rehab",
  },
  {
    icon: HeartPulse,
    title: "Life-Stage Continuity",
    description:
      "Thoughtful care pathways supporting adolescent girls, young women, expectant mothers, new moms, and 50+/60+ active ageing.",
    metric: "Teens to 60+",
  },
  {
    icon: Users,
    title: "Multidisciplinary Support",
    description:
      "Physiotherapy seamlessly paired with lifestyle guidance, Vegetarian & Jain nutrition education, and trusted specialist referrals.",
    metric: "Whole-Person",
  },
  {
    icon: Award,
    title: "Trusted Across Nagpur",
    description:
      "Backed by PhysioPhy's experienced clinical leadership with two accessible clinics in Dhantoli and Kharbi.",
    metric: "4.9★ Rated",
  },
];

const EXPERTS = [
  {
    name: "Dr. Tanvi Katariya",
    role: "Founder & Senior Neuro Physiotherapist",
    focus: "Clinical Leadership · Neuro & Women's Recovery",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-1.png",
    href: "/Doctors/DrTanvi",
  },
  {
    name: "Dr. Urvashi Gahukar",
    role: "Shrikrishna Nagar Branch Head",
    focus: "Orthopaedic Consultant Physiotherapist",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/docs/cropped-image-2.png",
    href: "/Doctors/DrUrvashi",
  },
  {
    name: "Dr. Swejal Wankhade",
    role: "Consultant Physiotherapist (BPT)",
    focus: "Kinesio Taping · Cupping · IASTM · Neuro Rehab",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-swejal-wankhade.png",
    href: "/Doctors/DrSwejal",
  },
  {
    name: "Dr. Harshada Bawanthade",
    role: "Consultant Physiotherapist (BPT)",
    focus: "Dry Needling · NDT/Bobath · Cupping · IASTM",
    image:
      "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/doctors/dr-harshada-bawanthade.png",
    href: "/Doctors/DrHarshada",
  },
];

const REVIEWS = [
  {
    name: "Sneha Chandghode",
    text: "It's one of the best physiotherapy centres. Including the service and staff, everything was so good. Must visit once.",
    rating: 5,
    date: "Verified Google Review",
  },
  {
    name: "Priti Choudhary",
    text: "I can't thank you enough for the special care you have provided. Thank you so much for the great care.",
    rating: 5,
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
    name: "Manisha Hivse",
    text: "Majha mulga 4 varsha cha aahe ani toh chalu navta shakt na ubha. Me Physiophy clinic mdhe aali, tyachi treatment shuru keli. Aata toh ubha rahu shakt aani pakdun chalnya cha prayatna karto. Me khup khush aahe improvement ni.",
    rating: 5,
    date: "Verified Google Review",
  },
];

export function ConditionsWeTreatSection() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState(CONDITION_TABS[0]);
  const category =
    HER_HEALTH_CATEGORIES.find((c) => c.slug === activeTab.slug) ??
    HER_HEALTH_CATEGORIES[0];

  const items = category.groups.flatMap((g) => g.items).slice(0, 9);

  return (
    <section
      id="conditions"
      className="w-full bg-white py-20 sm:py-24 border-y border-[#E4DDD0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D24B3E] mb-2.5">
              Conditions We Treat
            </p>
            <h2 className="font-hh-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#121212]">
              Targeted relief across every life stage
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A4A48] max-w-md leading-relaxed">
            Browse common conditions supported inside our 15 specialised Herr
            Health verticals, each backed by personalised physiotherapy plans.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CONDITION_TABS.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                  active
                    ? "bg-[#D24B3E] text-white border-[#D24B3E] shadow-xs"
                    : "bg-[#F8F6F1] text-[#2B2B29] border-[#E4DDD0] hover:border-[#D24B3E] hover:text-[#D24B3E]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Conditions Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {items.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl bg-[#F8F6F1] border border-[#E4DDD0] p-5 hover:bg-white hover:border-[#D24B3E]/55 hover:shadow-[0_14px_30px_-20px_rgba(18,18,18,0.18)] transition-all duration-200"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#28633C] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-[15px] font-bold text-[#121212] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#4A4A48] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E4DDD0]">
          <p className="text-sm text-[#4A4A48]">
            Showing key conditions under{" "}
            <span className="font-bold text-[#121212]">{category.title}</span>
          </p>
          <Link
            href={`/herr-health/${category.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D24B3E] hover:text-[#121212] transition-colors"
          >
            Explore full {category.shortTitle} carousel
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseHerrHealthSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-us"
      className="relative w-full bg-[#121212] text-[#F8F6F1] py-20 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px]"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(210,75,62,0.16) 0%, rgba(18,18,18,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FD9D82] mb-2.5">
              Why Choose Herr Health
            </p>
            <h2 className="font-hh-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-white">
              Built as a dedicated women&apos;s health brand — not an add-on.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#CFC9BC] max-w-md leading-relaxed">
            Every protocol, room setup, and exercise milestone is thoughtfully
            shaped around comfort, clinical rigour, and long-term confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl bg-[#1D1C1A] border border-white/10 p-6 hover:border-[#D24B3E]/65 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="w-11 h-11 rounded-xl bg-[#D24B3E]/16 border border-[#FD9D82]/30 text-[#FD9D82] flex items-center justify-center group-hover:bg-[#D24B3E] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FEC430]">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#CFC9BC] mt-2 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ExpertsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experts" className="w-full bg-[#F8F6F1] py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#28633C] mb-2.5">
              Clinical Team
            </p>
            <h2 className="font-hh-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#121212]">
              Expert physiotherapists behind your recovery
            </h2>
          </div>
          <Link
            href="/pages/About"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121212] hover:text-[#D24B3E] transition-colors shrink-0"
          >
            Meet the full PhysioPhy team
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTS.map((doc, idx) => (
            <motion.div
              key={doc.name}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <Link
                href={doc.href}
                className="group flex flex-col h-full rounded-2xl bg-white border border-[#E4DDD0] overflow-hidden shadow-[0_8px_24px_-18px_rgba(18,18,18,0.16)] hover:border-[#D24B3E]/55 hover:-translate-y-1 hover:shadow-[0_22px_40px_-22px_rgba(18,18,18,0.24)] transition-all duration-300"
              >
                <div className="relative aspect-[4/4.2] w-full bg-[#EFEAE0] overflow-hidden">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-[17px] font-bold text-[#121212] group-hover:text-[#D24B3E] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#28633C] mt-1">
                    {doc.role}
                  </p>
                  <p className="text-xs text-[#4A4A48] mt-2 leading-relaxed flex-1">
                    {doc.focus}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#121212] mt-4 pt-3 border-t border-[#EFEAE0]">
                    View Profile
                    <ArrowRight className="w-3.5 h-3.5 text-[#D24B3E] transition-transform group-hover:translate-x-0.5" />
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

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;
  const active = REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      id="stories"
      className="relative w-full bg-[#28633C] text-white py-20 sm:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-[-20%] w-[460px] h-[460px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(254,196,48,0.16) 0%, rgba(40,99,60,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
              <div className="flex items-center gap-0.5 text-[#FEC430]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FEC430]" />
                ))}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                4.9 / 5 Google Rating
              </span>
            </div>

            <h2 className="font-hh-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-white">
              Trusted by women and families across Nagpur
            </h2>

            <p className="text-sm sm:text-base text-[#E2ECE5] leading-relaxed">
              Verified feedback from patients who experienced compassionate,
              goal-driven physiotherapy care at our Dhantoli and Kharbi clinics.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full border border-white/30 text-white hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-[#D24B3E] text-white hover:bg-[#B93F33] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="ml-2 text-xs font-mono tracking-widest text-[#DCE8DF]">
                0{index + 1} / 0{total}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-[#F8F6F1] text-[#121212] p-8 sm:p-10 shadow-[0_28px_60px_-28px_rgba(10,28,16,0.55)]"
              >
                <Quote className="w-9 h-9 text-[#D24B3E] mb-5" />
                <p className="text-lg sm:text-xl text-[#121212] leading-relaxed font-medium min-h-[112px]">
                  &ldquo;{active.text}&rdquo;
                </p>

                <div className="mt-8 pt-6 border-t border-[#E4DDD0] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-full bg-[#FCEEEB] text-[#D24B3E] font-bold text-sm flex items-center justify-center">
                      {active.name
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#121212]">
                        {active.name}
                      </p>
                      <p className="text-xs text-[#4A4A48]">{active.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[#D24B3E]">
                    {[...Array(active.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D24B3E]" />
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

export function BookingSection() {
  return (
    <section id="book" className="w-full bg-white py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#F8F6F1] border border-[#E4DDD0] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Real Nagpur Clinics + Quick Actions */}
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D24B3E] mb-2">
                  Visit Herr Health by PhysioPhy
                </p>
                <h2 className="font-hh-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] text-[#121212]">
                  Two clinics in Nagpur, ready for you
                </h2>
                <p className="text-sm sm:text-base text-[#4A4A48] mt-3 leading-relaxed">
                  Fill out the private callback form or reach out directly to our
                  women&apos;s health physiotherapists at Dhantoli or Kharbi.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-[#E4DDD0] p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#28633C]">
                    <MapPin className="w-3.5 h-3.5" />
                    Dhantoli Branch
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#4A4A48] leading-relaxed">
                    Ground Floor, Hyatt Medicare, Besides Get Wel Hospital,
                    Dhantoli, Nagpur 440012
                  </p>
                  <a
                    href="tel:+919970127614"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#121212] hover:text-[#D24B3E] transition-colors pt-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D24B3E]" />
                    +91 99701 27614
                  </a>
                </div>

                <div className="rounded-2xl bg-white border border-[#E4DDD0] p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#28633C]">
                    <MapPin className="w-3.5 h-3.5" />
                    Kharbi Branch
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#4A4A48] leading-relaxed">
                    Plot No 83, Beside Bhavan&apos;s School Gate No 1, Shrikrishna
                    Nagar, Kharbi, Nagpur 440024
                  </p>
                  <a
                    href="tel:+917020427614"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#121212] hover:text-[#D24B3E] transition-colors pt-1"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D24B3E]" />
                    +91 70204 27614
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A4A48]">
                <Clock className="w-4 h-4 text-[#28633C] shrink-0" />
                <span>Monday – Saturday · 9:00 AM – 6:00 PM</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919970127614"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#D8CFC0] bg-white text-[#121212] text-xs sm:text-sm font-semibold hover:border-[#D24B3E] hover:text-[#D24B3E] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Clinic
                </a>
                <a
                  href="https://wa.me/919970127614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#28633C] text-white text-xs sm:text-sm font-semibold hover:bg-[#1F4F30] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right: Ink Contact Form Panel with Coral Accents */}
          <div className="lg:col-span-6 bg-[#121212] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-center gap-6 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-60 h-60 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(210,75,62,0.24) 0%, rgba(18,18,18,0) 70%)",
              }}
            />

            <div className="relative space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FD9D82]">
                Private Inquiry
              </p>
              <h3 className="font-hh-display text-2xl sm:text-3xl font-extrabold uppercase leading-snug">
                Request a Herr Health callback
              </h3>
            </div>

            <div className="relative">
              <VerticalContactForm
                theme="herr-health"
                brandName="Herr Health"
                options={HER_HEALTH_CATEGORIES.map((cat) => ({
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
