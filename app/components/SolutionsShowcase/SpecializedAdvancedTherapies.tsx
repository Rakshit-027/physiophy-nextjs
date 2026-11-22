"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  Target,
  Waves,
  CircleDot,
  Activity,
  Zap,
  Flame,
  HeartPulse,
  Layers,
  Bone,
  Hand,
  Footprints,
  Info,
  ChevronRight,
  Stethoscope,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export interface EnrichedTherapy {
  id: string;
  name: string;
  desc: string;
  badge: string;
  category: "pain" | "fascial" | "mobility" | "posture";
  categoryLabel: string;
  featured?: boolean;
  icon: React.ElementType;
  accentColor: string;
  lightBg: string;
  borderColor: string;
  keyBenefits: string[];
  sessionEstimate: string;
  idealFor: string;
}

export const enrichedTherapies: EnrichedTherapy[] = [
  {
    id: "dry-needling",
    name: "Dry Needling",
    desc: "A Western medical technique using fine filiform needles to release painful myofascial trigger points and relieve deep muscle spasm.",
    badge: "Trigger Point Therapy",
    category: "pain",
    categoryLabel: "Pain & Trigger Points",
    featured: true,
    icon: Target,
    accentColor: "#6c68dd",
    lightBg: "from-[#f0f0ff] to-white",
    borderColor: "#dcdaff",
    keyBenefits: ["Deactivates deep muscular knots", "Restores muscle length & mobility", "Zero medication or chemical injection"],
    sessionEstimate: "30-45 Mins",
    idealFor: "Chronic neck/back stiffness, frozen shoulder & sports knots",
  },
  {
    id: "hydro-therapy",
    name: "Hydro Therapy",
    desc: "Low-impact rehabilitation conducted in warm water to reduce joint stress, improve buoyancy, and ease movement.",
    badge: "Aquatic Rehab",
    category: "mobility",
    categoryLabel: "Mobility & Restoration",
    featured: true,
    icon: Waves,
    accentColor: "#0284c7",
    lightBg: "from-sky-50 to-white",
    borderColor: "#bae6fd",
    keyBenefits: ["Near-zero gravitational joint loading", "Warm water hydrostatic pain relief", "Safe progressive muscle re-education"],
    sessionEstimate: "45 Mins",
    idealFor: "Severe arthritis, post-op joint surgery & spine pain",
  },
  {
    id: "electrotherapy",
    name: "Electrotherapy & Pain Management",
    desc: "Clinical stimulation (TENS, IFT, Therapeutic Ultrasound) to block acute pain signals and accelerate tissue healing.",
    badge: "Pain Relief",
    category: "pain",
    categoryLabel: "Pain & Trigger Points",
    featured: true,
    icon: Zap,
    accentColor: "#f59e0b",
    lightBg: "from-amber-50 to-white",
    borderColor: "#fde68a",
    keyBenefits: ["Blocks sensory pain transmission", "Promotes cellular tissue repair", "Reduces localized inflammatory edema"],
    sessionEstimate: "30 Mins",
    idealFor: "Acute sciatica, nerve entrapment & tendonitis",
  },
  {
    id: "cupping-therapy",
    name: "Cupping Therapy",
    desc: "Decompression therapy using specialized suction cups to stimulate circulation, release fascial restrictions, and flush toxins.",
    badge: "Fascial Release",
    category: "fascial",
    categoryLabel: "Fascial & Soft Tissue",
    icon: CircleDot,
    accentColor: "#e11d48",
    lightBg: "from-rose-50 to-white",
    borderColor: "#fecdd3",
    keyBenefits: ["Decompresses tight soft tissue layers", "Stimulates local micro-circulation", "Releases stubborn fascial adhesions"],
    sessionEstimate: "30 Mins",
    idealFor: "Tight fascia, athletic recovery & muscular tension",
  },
  {
    id: "kinesio-taping",
    name: "Kinesio Taping",
    desc: "Elastic therapeutic taping applied strategically to support muscles, stabilize joints, and reduce localized inflammation.",
    badge: "Biomechanical Support",
    category: "posture",
    categoryLabel: "Posture & Biomechanics",
    icon: Activity,
    accentColor: "#22c55e",
    lightBg: "from-emerald-50 to-white",
    borderColor: "#bbf7d0",
    keyBenefits: ["Continuous neuromuscular feedback", "Supports without restricting motion", "Improves lymphatic fluid drainage"],
    sessionEstimate: "20 Mins",
    idealFor: "Joint instability, acute sprains & active athletes",
  },
  {
    id: "moxa-fire-therapy",
    name: "Moxa Fire Therapy",
    desc: "Targeted thermal therapy to stimulate healing circulation, dispel chronic cold stiffness, and relieve arthritic joints.",
    badge: "Thermal Therapy",
    category: "pain",
    categoryLabel: "Pain & Trigger Points",
    icon: Flame,
    accentColor: "#ea580c",
    lightBg: "from-orange-50 to-white",
    borderColor: "#fed7aa",
    keyBenefits: ["Deep thermal heat penetration", "Eases weather-sensitive joint pain", "Stimulates systemic blood flow"],
    sessionEstimate: "30 Mins",
    idealFor: "Chronic osteoarthritic stiffness & cold joint ache",
  },
  {
    id: "lymphatic-drainage",
    name: "Lymphatic Drainage Therapy",
    desc: "Gentle specialized manual technique to stimulate the lymphatic system, reducing post-surgical swelling and fluid retention.",
    badge: "Edema Management",
    category: "fascial",
    categoryLabel: "Fascial & Soft Tissue",
    icon: HeartPulse,
    accentColor: "#ec4899",
    lightBg: "from-pink-50 to-white",
    borderColor: "#fbcfe8",
    keyBenefits: ["Accelerates post-op fluid reabsorption", "Gentle, non-invasive therapeutic rhythm", "Decreases painful tissue swelling"],
    sessionEstimate: "40 Mins",
    idealFor: "Post-surgical swelling, lymphedema & water retention",
  },
  {
    id: "myofascial-release",
    name: "Myofascial Release (MFR)",
    desc: "Hands-on sustained pressure therapy to eliminate pain and restore motion by releasing tight fascial restrictions.",
    badge: "Soft Tissue Care",
    category: "fascial",
    categoryLabel: "Fascial & Soft Tissue",
    icon: Layers,
    accentColor: "#8b5cf6",
    lightBg: "from-purple-50 to-white",
    borderColor: "#ddd6fe",
    keyBenefits: ["Sustained manual pressure release", "Restores normal fascial glide", "Eradicates chronic tension spots"],
    sessionEstimate: "45 Mins",
    idealFor: "Fibromyalgia, tension headaches & chronic back pain",
  },
  {
    id: "manual-therapy",
    name: "Manual Therapy & Joint Mobilization",
    desc: "Skilled passive joint movements to restore normal joint biomechanics, alleviate stiffness, and reduce pain.",
    badge: "Hands-On Care",
    category: "mobility",
    categoryLabel: "Mobility & Restoration",
    icon: Bone,
    accentColor: "#059669",
    lightBg: "from-teal-50 to-white",
    borderColor: "#99f6e4",
    keyBenefits: ["Physiological joint biomechanics recovery", "Immediate reduction in joint friction", "Increases active functional range"],
    sessionEstimate: "40 Mins",
    idealFor: "Spinal disc issues, locked facet joints & stiff hips",
  },
  {
    id: "hand-fine-motor",
    name: "Hand & Fine Motor Rehab",
    desc: "Specialized therapeutic exercises to restore hand strength, finger coordination, pinch grip, and dexterity.",
    badge: "Fine Motor Care",
    category: "mobility",
    categoryLabel: "Mobility & Restoration",
    icon: Hand,
    accentColor: "#d97706",
    lightBg: "from-amber-50 to-white",
    borderColor: "#fde68a",
    keyBenefits: ["Rebuilds precision pinch & grasp strength", "Neuro-motor repatterning", "Independent daily living enablement"],
    sessionEstimate: "35 Mins",
    idealFor: "Stroke recovery, carpal tunnel & tendon repairs",
  },
  {
    id: "gait-training",
    name: "Gait Training & Balance Therapy",
    desc: "Systematic walking re-education and neuro-proprioceptive exercises to improve balance and prevent falls.",
    badge: "Mobility & Balance",
    category: "mobility",
    categoryLabel: "Mobility & Restoration",
    icon: Footprints,
    accentColor: "#2563eb",
    lightBg: "from-blue-50 to-white",
    borderColor: "#bfdbfe",
    keyBenefits: ["Proprioceptive balance training", "Fall risk mitigation protocols", "Cadence & posture optimization"],
    sessionEstimate: "45 Mins",
    idealFor: "Elderly mobility loss, Parkinson's & post-stroke gait",
  },
  {
    id: "ergonomics",
    name: "Ergonomics & Postural Correction",
    desc: "Workstation biomechanical assessments and targeted postural exercises to reverse chronic repetitive strain.",
    badge: "Postural Health",
    category: "posture",
    categoryLabel: "Posture & Biomechanics",
    icon: ShieldCheck,
    accentColor: "#4f46e5",
    lightBg: "from-indigo-50 to-white",
    borderColor: "#c7d2fe",
    keyBenefits: ["Custom workstation ergonomics plan", "Spine decompression exercises", "Permanent habit & alignment correction"],
    sessionEstimate: "30-45 Mins",
    idealFor: "Desk & IT professionals, forward head & text-neck",
  },
];

type CategoryFilter = "all" | "pain" | "fascial" | "mobility" | "posture";

const categories: { id: CategoryFilter; label: string; count: number }[] = [
  { id: "all", label: "All Modalities", count: 12 },
  { id: "pain", label: "Pain & Trigger Points", count: 3 },
  { id: "fascial", label: "Fascial & Soft Tissue", count: 3 },
  { id: "mobility", label: "Mobility & Aquatic", count: 4 },
  { id: "posture", label: "Posture & Support", count: 2 },
];

export default function SpecializedAdvancedTherapies() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedTherapy, setSelectedTherapy] = useState<EnrichedTherapy | null>(null);

  const filteredTherapies =
    activeCategory === "all"
      ? enrichedTherapies
      : enrichedTherapies.filter((t) => t.category === activeCategory);

  const featuredTherapies = filteredTherapies.filter((t) => t.featured);
  const regularTherapies = filteredTherapies.filter((t) => !t.featured);

  return (
    <section
      id="specialized-advanced-therapies"
      className="relative w-full py-8 bg-inherit"
      aria-label="Specialized Advanced Therapies"
    >
      {/* ====================================================================
          1. HEADER AREA: Distinctive, modern healthcare design
          ==================================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 relative"
      >
        {/* Ambient background glow behind header */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-32 bg-gradient-to-r from-[#6c68dd]/15 via-[#22c55e]/10 to-[#9333ea]/15 blur-3xl pointer-events-none" />

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-[#dcdaff] shadow-xs mb-4">
          <span className="w-2 h-2 rounded-full bg-[#9333ea] animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#9333ea]">
            Clinical Modalities
          </span>
          <span className="text-[10px] text-gray-400 font-semibold border-l border-gray-200 pl-2">
            12 Targeted Interventions
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.12] mb-4">
          Specialized{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] via-[#818cf8] to-[#9333ea]">
            Advanced
          </span>{" "}
          Therapies
        </h2>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-2 my-4" aria-hidden="true">
          <div className="h-0.5 w-10 bg-gradient-to-r from-transparent to-[#6c68dd]/50 rounded-full" />
          <div className="w-2 h-2 rounded-full bg-[#6c68dd]" />
          <div className="h-0.5 w-16 bg-gradient-to-r from-[#6c68dd] via-[#22c55e] to-transparent rounded-full" />
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Modern treatment modalities applied by certified therapists to accelerate muscle activation, alleviate acute pain, and optimize biomechanics.
        </p>

        {/* Category Filter Pills (shadcn inspired) */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-8">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
                className={cn(
                  "px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-2xs",
                  isActive
                    ? "bg-[#6c68dd] text-white shadow-md shadow-[#6c68dd]/20 scale-102"
                    : "bg-white/80 backdrop-blur-xs text-gray-600 hover:text-gray-900 hover:bg-white border border-[#dcdaff]/70"
                )}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "text-[10px] font-black px-1.5 py-0.2 rounded-full",
                    isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* ====================================================================
          2. THERAPY CARDS SYSTEM: Asymmetric & Editorial Hierarchy
          ==================================================================== */}
      <div className="space-y-8">
        {/* A. FEATURED MODALITIES (Top Row when featured therapies present) */}
        {featuredTherapies.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#6c68dd]" />
                Primary Flagship Interventions
              </span>
              <span className="text-[11px] text-gray-400 font-medium hidden sm:inline">
                Most requested advanced clinical modalities
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTherapies.map((therapy, idx) => {
                const IconComponent = therapy.icon;
                return (
                  <motion.div
                    key={therapy.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -6 }}
                    className="group relative rounded-3xl p-7 bg-white/85 backdrop-blur-md border border-[#dcdaff]/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    {/* Top colored accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1.5 opacity-90 transition-all duration-300 group-hover:h-2"
                      style={{ backgroundColor: therapy.accentColor }}
                    />

                    {/* Subtle corner aura */}
                    <div
                      className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-20 pointer-events-none transition-opacity duration-300 group-hover:opacity-40"
                      style={{ backgroundColor: therapy.accentColor }}
                    />

                    <div>
                      {/* Top Badges & Icon */}
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${therapy.accentColor}15`,
                            color: therapy.accentColor,
                            border: `1px solid ${therapy.accentColor}30`,
                          }}
                        >
                          <IconComponent className="w-7 h-7 stroke-[2.2]" />
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                          <span
                            className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${therapy.accentColor}15`,
                              color: therapy.accentColor,
                              border: `1px solid ${therapy.accentColor}30`,
                            }}
                          >
                            {therapy.badge}
                          </span>
                          <span className="text-[10px] font-semibold text-gray-600 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-500" />
                            {therapy.sessionEstimate}
                          </span>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-xl font-extrabold text-gray-900 mb-2 group-hover:text-[#6c68dd] transition-colors duration-200">
                        {therapy.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                        {therapy.desc}
                      </p>

                      {/* Key Clinical Benefits */}
                      <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 mb-6 space-y-1.5">
                        <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block mb-1">
                          Clinical Advantages:
                        </span>
                        {therapy.keyBenefits.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-2 text-xs text-gray-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                            <span className="font-medium truncate">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedTherapy(therapy)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6c68dd] hover:text-[#504bc2] transition-colors cursor-pointer group/link"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Quick Protocol View</span>
                      </button>

                      <Link
                        href="#bookappoitment"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] hover:from-[#5a56cc] hover:to-[#4e4ab8] shadow-xs hover:shadow-md transition-all duration-200"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* B. REGULAR THERAPY CARDS (Editorial Grid) */}
        {regularTherapies.length > 0 && (
          <div className="space-y-4">
            {featuredTherapies.length > 0 && (
              <span className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5 pt-2">
                <Stethoscope className="w-3.5 h-3.5 text-[#22c55e]" />
                Targeted Modalities &amp; Specialized Care
              </span>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5">
              {regularTherapies.map((therapy, idx) => {
                const IconComponent = therapy.icon;
                return (
                  <motion.div
                    key={therapy.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group bg-white/85 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/70 hover:border-[#6c68dd]/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
                  >
                    <div>
                      {/* Top Header Row */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform"
                          style={{
                            backgroundColor: `${therapy.accentColor}15`,
                            color: therapy.accentColor,
                            border: `1px solid ${therapy.accentColor}30`,
                          }}
                        >
                          <IconComponent className="w-5 h-5 stroke-[2.2]" />
                        </div>
                        <span
                          className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${therapy.accentColor}12`,
                            color: therapy.accentColor,
                            border: `1px solid ${therapy.accentColor}25`,
                          }}
                        >
                          {therapy.badge}
                        </span>
                      </div>

                      <h4 className="text-base font-extrabold text-gray-900 mb-1.5 group-hover:text-[#6c68dd] transition-colors duration-200">
                        {therapy.name}
                      </h4>

                      <p className="text-xs text-gray-600 leading-relaxed mb-4">
                        {therapy.desc}
                      </p>

                      {/* Bullet Highlight */}
                      <div className="space-y-1 mb-5">
                        {therapy.keyBenefits.slice(0, 2).map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-1.5 text-[11px] text-gray-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0" />
                            <span className="truncate">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedTherapy(therapy)}
                        className="text-[11px] font-bold text-gray-500 hover:text-[#6c68dd] transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Info className="w-3 h-3" />
                        <span>Details</span>
                      </button>

                      <Link
                        href="#bookappoitment"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#6c68dd] group-hover:text-[#4f46e5] transition-colors"
                      >
                        <span>Inquire</span>
                        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          3. SHADCN DIALOG: Quick Protocol & Inquiry Modal
          ==================================================================== */}
      <Dialog
        open={!!selectedTherapy}
        onOpenChange={(open) => !open && setSelectedTherapy(null)}
      >
        <DialogContent className="sm:max-w-xl p-0 overflow-hidden rounded-3xl border border-[#dcdaff] bg-white shadow-2xl">
          {selectedTherapy && (
            <div>
              {/* Modal Top Header with Therapy Accent Color */}
              <div
                className="p-6 sm:p-7 relative text-white"
                style={{
                  background: `linear-gradient(135deg, ${selectedTherapy.accentColor} 0%, #4f46e5 100%)`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className="border-white/30 text-white bg-white/10 uppercase text-[10px] tracking-wider"
                  >
                    {selectedTherapy.badge}
                  </Badge>
                  <span className="text-xs text-white/80 font-medium">
                    · {selectedTherapy.sessionEstimate}
                  </span>
                </div>

                <DialogTitle className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
                  {selectedTherapy.name}
                </DialogTitle>

                <DialogDescription className="text-white/90 text-xs sm:text-sm leading-relaxed">
                  {selectedTherapy.desc}
                </DialogDescription>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-7 space-y-5 bg-white text-gray-800">
                {/* Clinical Advantages */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-2.5">
                    Clinical Advantages:
                  </h4>
                  <div className="space-y-2">
                    {selectedTherapy.keyBenefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Who is it ideal for */}
                <div className="p-4 rounded-2xl bg-[#f0f0ff] border border-[#dcdaff]/70 text-xs sm:text-sm">
                  <span className="font-bold text-[#6c68dd] block mb-1">
                    Ideal Clinical Candidates:
                  </span>
                  <p className="text-gray-700 leading-snug">
                    {selectedTherapy.idealFor}
                  </p>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/919970127614?text=${encodeURIComponent(
                      `Hello PhysioPhy team, I would like to inquire about ${selectedTherapy.name} therapy and schedule an evaluation.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire via WhatsApp</span>
                  </a>

                  <Link
                    href="#bookappoitment"
                    onClick={() => setSelectedTherapy(null)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold bg-[#6c68dd] hover:bg-[#5a56cc] text-white shadow-xs transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book In-Clinic / Home Visit</span>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
