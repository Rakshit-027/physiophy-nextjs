"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Calendar,
  X,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  coreServicesData,
  clinicalSpecialitiesData,
  specializedTherapiesData,
  verticalBrandsData,
} from "./careData";
import { VerticalBrandItem, ClinicalSpecialityItem } from "./types";
import SpecializedAdvancedTherapies from "./SpecializedAdvancedTherapies";

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -8, scale: 1.015, transition: { type: "spring", stiffness: 300, damping: 22 } },
};

/* ============================================================
   DECORATIVE BACKGROUND
   ============================================================ */
function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Floating gradient blobs */}
      <motion.div
        className="absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#6c68dd]/20 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#22c55e]/15 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] rounded-full bg-rose-400/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #6c68dd 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
    </div>
  );
}

/* ============================================================
   SECTION HEADER (reusable, animated)
   ============================================================ */
function SectionHeader({
  eyebrow,
  eyebrowClass,
  eyebrowBorder,
  title,
  subtitle,
  gradient,
  id,
}: {
  eyebrow: string;
  eyebrowClass: string;
  eyebrowBorder: string;
  title: string;
  subtitle?: string;
  gradient: string;
  id: string;
}) {
  return (
    <motion.div
      className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
    >
      <motion.span
        variants={fadeUp}
        className={`text-xs font-bold tracking-widest uppercase ${eyebrowClass} ${eyebrowBorder} px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-xs`}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        id={id}
        className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-3"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeUp}
        className={`h-1 w-24 bg-gradient-to-r ${gradient} rounded-full mx-auto mb-5`}
        aria-hidden="true"
      />
      {subtitle && (
        <motion.p variants={fadeUp} className="text-base sm:text-lg text-gray-600 leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
export default function SolutionsShowcase() {
  const [selectedBrand, setSelectedBrand] = useState<VerticalBrandItem | null>(null);
  const [selectedSpeciality, setSelectedSpeciality] = useState<ClinicalSpecialityItem | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedBrand(null);
        setSelectedSpeciality(null);
      }
    };
    if (selectedBrand || selectedSpeciality) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedBrand, selectedSpeciality]);

  return (
    <div className="w-full relative bg-inherit font-sans text-gray-900">
      <AnimatedBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20 relative z-10 space-y-24 sm:space-y-28">
        {/* ============================================================
            SECTION 1: CORE SERVICES
            ============================================================ */}
        <section id="core-services" aria-labelledby="core-services-heading">
          <SectionHeader
            id="core-services-heading"
            eyebrow="Physiophy Ecosystem"
            eyebrowClass="text-[#6c68dd] bg-[#f0f0ff]"
            eyebrowBorder="border border-[#dcdaff]"
            title="PHYSIOPHY"
            subtitle="Comprehensive Clinical Physiotherapy & Rehabilitation through specialised clinics, home visits and tele-rehabilitation."
            gradient="from-[#6c68dd] to-[#22c55e]"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#22c55e] to-[#6c68dd] -mt-8 mb-10"
          >
            Rehabilitation Redefined.
          </motion.p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {coreServicesData.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={fadeUp}
                  custom={idx}
                  whileHover={prefersReduced ? undefined : "hover"}
                  initial="rest"
                  animate="rest"
                  className="relative group"
                >
                  <motion.div
                    variants={cardHover}
                    className="relative bg-white/90 backdrop-blur-md rounded-3xl border border-[#dcdaff]/70 overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#6c68dd]/40 transition-colors duration-300 flex flex-col justify-between h-full"
                  >
                    {/* Gradient border shimmer on hover */}
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#6c68dd]/10 via-transparent to-[#22c55e]/10" />

                    <div>
                      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                        <Image
                          src={service.image}
                          alt={`${service.title} at Physiophy`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                        <motion.span
                          className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs text-[#6c68dd] text-xs font-bold px-3 py-1 rounded-full shadow-xs border border-[#dcdaff]"
                          initial={{ opacity: 0, x: 12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                        >
                          {service.badge}
                        </motion.span>

                        <motion.div
                          className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-white/95 backdrop-blur-xs text-[#6c68dd] flex items-center justify-center shadow-md"
                          whileHover={{ rotate: 8, scale: 1.12 }}
                        >
                          <Icon className="w-5 h-5 stroke-[2.2]" />
                        </motion.div>
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6c68dd] uppercase tracking-wider mb-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{service.location}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#6c68dd] transition-colors duration-200">
                          {service.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 sm:p-7 sm:pt-0">
                      <Link
                        href={service.href}
                        className="w-full inline-flex items-center justify-between px-5 py-3 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] hover:from-[#5a56cc] hover:to-[#4e4ab8] transition-all duration-200 shadow-sm hover:shadow-lg group/btn focus:outline-hidden focus:ring-2 focus:ring-[#6c68dd] focus:ring-offset-2"
                      >
                        <span>{service.actionLabel}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ============================================================
            SECTION 2: SPECIALITIES
            ============================================================ */}
        <section id="specialities" aria-labelledby="specialities-heading">
          <SectionHeader
            id="specialities-heading"
            eyebrow="OUR SPECIALITIES"
            eyebrowClass="text-[#22c55e] bg-[#f0fdf4]"
            eyebrowBorder="border border-[#bbf7d0]"
            title="What Do We Specialise In?"
            subtitle="Targeted, evidence-based clinical rehabilitation addressing root causes across key stages of life and recovery. Click any speciality to explore all treated conditions."
            gradient="from-[#22c55e] to-[#6c68dd]"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {clinicalSpecialitiesData.map((spec, idx) => {
              const Icon = spec.icon;
              return (
                <motion.div
                  key={spec.id}
                  variants={fadeUp}
                  custom={idx}
                  whileHover={prefersReduced ? undefined : { y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="relative group"
                >
                  <div className="relative bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-[#dcdaff]/70 shadow-xs hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between h-full overflow-hidden">
                    {/* Animated top accent stripe */}
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-1.5"
                      style={{ backgroundColor: spec.accentColor }}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.2 + idx * 0.05, ease: "easeOut" }}
                    />
                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(400px circle at 50% 0%, ${spec.accentColor}18, transparent 60%)`,
                      }}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5 mt-1">
                        <motion.div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center p-3 ring-1 shadow-xs ${spec.iconBgClass} ${spec.ringClass}`}
                          whileHover={{ rotate: -8, scale: 1.1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Icon className="w-6 h-6 stroke-[2.2]" />
                        </motion.div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700">
                          {spec.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#6c68dd] transition-colors duration-200">
                        {spec.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#6c68dd] mb-3">
                        {spec.category}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                        {spec.description}
                      </p>

                      <div className="space-y-1.5 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                            Treated Conditions:
                          </span>
                          <span className="text-[11px] font-bold text-[#6c68dd]">
                            {spec.conditions.length} Conditions
                          </span>
                        </div>
                        {spec.conditions.slice(0, 4).map((cond, i) => (
                          <motion.div
                            key={i}
                            className="flex items-center gap-2 text-xs text-gray-700"
                            initial={{ opacity: 0, x: -6 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + i * 0.05 }}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" aria-hidden="true" />
                            <span className="truncate">{cond.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-gray-100/80">
                      <Link
                        href={`/specialities/${spec.id}`}
                        className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-gray-800 bg-[#f0f0ff] hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] transition-all duration-200 group/btn shadow-2xs"
                      >
                        <span>Explore All Conditions ({spec.conditions.length})</span>
                        <ChevronRight className="w-4 h-4 text-[#6c68dd] group-hover/btn:text-white group-hover/btn:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* ---------- SPECIALIZED ADVANCED THERAPIES ---------- */}
          <SpecializedAdvancedTherapies />
        </section>

        {/* ============================================================
            SECTION 3: VERTICAL BRANDS
            ============================================================ */}
        <section id="vertical-brands" aria-labelledby="vertical-brands-heading">
          <SectionHeader
            id="vertical-brands-heading"
            eyebrow="SPECIALISED VERTICAL BRANDS"
            eyebrowClass="text-[#e11d48] bg-rose-50"
            eyebrowBorder="border border-rose-200"
            title="Our Specialised Vertical Brands"
            subtitle="Dedicated, specialized clinical programs created to deliver tailored physiotherapy care for every life stage."
            gradient="from-rose-500 to-sky-500"
          />

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={staggerContainer}
          >
            {verticalBrandsData.map((brand, idx) => {
              const Icon = brand.icon;
              return (
                <motion.div
                  key={brand.id}
                  variants={fadeUp}
                  custom={idx}
                  whileHover={prefersReduced ? undefined : { y: -8 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="bg-white/90 backdrop-blur-md rounded-3xl border border-[#dcdaff]/80 shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={brand.image}
                        alt={`${brand.brandName} ${brand.byline}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                      <motion.div
                        className="absolute top-4 left-4"
                        initial={{ opacity: 0, y: -10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-gray-900 shadow-sm backdrop-blur-xs">
                          <Icon className="w-3.5 h-3.5 text-[#6c68dd]" />
                          {brand.category}
                        </span>
                      </motion.div>

                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow-sm">
                            {brand.brandName}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-rose-200">
                            {brand.byline}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-200 mt-1">
                          {brand.category}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {brand.tags.map((tag, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15 + i * 0.06 }}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${brand.theme.badgeBg} ${brand.theme.badgeText} ${brand.theme.badgeBorder}`}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-2">
                        {brand.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0 sm:pt-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                      <motion.button
                        type="button"
                        onClick={() => setSelectedBrand(brand)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-bold text-gray-800 bg-[#f0f0ff] hover:bg-[#dcdaff]/70 border border-[#dcdaff] transition-colors duration-200 focus:outline-hidden focus:ring-2 focus:ring-[#6c68dd]"
                      >
                        <span>Explore More</span>
                        <ChevronRight className="w-4 h-4 text-[#6c68dd]" />
                      </motion.button>

                      <Link
                        href={brand.bookHref}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] transition-all duration-200 shadow-sm hover:shadow-md focus:outline-hidden focus:ring-2 focus:ring-[#22c55e]"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Book Consultation</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </section>
      </div>

      {/* ============================================================
          MODALS with spring animation
          ============================================================ */}
      <AnimatePresence>
        {selectedSpeciality && (
          <motion.div
            key="spec-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="speciality-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSpeciality(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-gray-200 relative p-6 sm:p-8 text-gray-900"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedSpeciality(null)}
                aria-label="Close conditions view"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#6c68dd]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">
                  {selectedSpeciality.badge}
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {selectedSpeciality.category}
                </span>
              </div>

              <h3 id="speciality-modal-title" className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 pr-10">
                {selectedSpeciality.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {selectedSpeciality.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#6c68dd]" />
                  Conditions Treated Under {selectedSpeciality.title}:
                </h4>
                <div className="space-y-3">
                  {selectedSpeciality.conditions.map((cond, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + idx * 0.04 }}
                      className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#6c68dd]/30 transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-sm font-bold text-gray-900 block">{cond.name}</span>
                          <span className="text-xs text-gray-600 leading-relaxed block mt-0.5">{cond.desc}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedSpeciality(null)}
                  className="w-full py-3 rounded-2xl text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Close View
                </button>
                <Link
                  href="#bookappoitment"
                  onClick={() => setSelectedSpeciality(null)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}

        {selectedBrand && (
          <motion.div
            key="brand-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brand-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedBrand(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 relative p-6 sm:p-8 text-gray-900"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                aria-label="Close details"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#6c68dd]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase border ${selectedBrand.theme.badgeBg} ${selectedBrand.theme.badgeText} ${selectedBrand.theme.badgeBorder}`}>
                  {selectedBrand.category}
                </span>
                <span className="text-xs font-semibold text-gray-500">{selectedBrand.byline}</span>
              </div>

              <h3 id="brand-modal-title" className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 pr-10">
                {selectedBrand.modalDetails.heading}
              </h3>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                {selectedBrand.modalDetails.description}
              </p>

              <div className="mb-6 bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#6c68dd]" />
                  Key Clinical Focus Programs:
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                  {selectedBrand.modalDetails.keyPrograms.map((prog, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06 }}
                      className="flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                      <span>{prog}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">
                  Who Is This Program Ideal For?
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                  {selectedBrand.modalDetails.idealFor.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      className="flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6c68dd] shrink-0 mt-2" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mb-8 pt-4 border-t border-gray-100">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">
                  Why Choose Physiophy For This Care?
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedBrand.modalDetails.benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 font-medium"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#22c55e] shrink-0" />
                      <span>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setSelectedBrand(null)}
                  className="w-full py-3 rounded-2xl text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Close Details
                </button>
                <Link
                  href={selectedBrand.bookHref}
                  onClick={() => setSelectedBrand(null)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Now</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}