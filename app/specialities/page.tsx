import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Phone,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  ChevronRight,
  Home,
  Star,
  Users,
  Clock,
  Award,
} from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import {
  clinicalSpecialitiesData,
} from "@/app/components/SolutionsShowcase/careData";
import SpecializedAdvancedTherapies from "@/app/components/SolutionsShowcase/SpecializedAdvancedTherapies";

export const metadata: Metadata = {
  title: "Clinical Specialities & Treated Conditions | PhysioPhy Nagpur",
  description:
    "Explore PhysioPhy's clinical specialities in Nagpur: Pediatric, Neuro, Orthopaedic, Spine, Women's Health, and Geriatric Rehabilitation. Book an expert consultation today.",
  keywords: [
    "physiotherapy specialities Nagpur",
    "neuro physiotherapy Nagpur",
    "pediatric rehabilitation Nagpur",
    "orthopaedic physiotherapy Nagpur",
    "spine rehabilitation clinic",
  ],
  alternates: {
    canonical: "https://www.physiophy.com/specialities",
  },
};

const stats = [
  { label: "Clinical Specialities", value: "6+", icon: Star },
  { label: "Conditions Treated", value: "40+", icon: Stethoscope },
  { label: "Years of Expertise", value: "5+", icon: Award },
  { label: "Patients Recovered", value: "2000+", icon: Users },
];

export default function SpecialitiesIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.physiophy.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Specialities",
        item: "https://www.physiophy.com/specialities",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-inherit font-sans text-gray-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="w-full flex-1">
        {/* ====================================================================
            1. HERO SECTION — Rich gradient with pattern
            ==================================================================== */}
        <section className="relative pt-28 pb-20 overflow-hidden">
          {/* Background gradient blob */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#6c68dd]/10 via-[#f0f0ff] to-[#dcdaff]/30 pointer-events-none" />
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#6c68dd]/8 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-16 w-72 h-72 rounded-full bg-[#22c55e]/6 blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-8 flex-wrap">
              <Link href="/" className="hover:text-[#6c68dd] flex items-center gap-1 transition-colors font-medium">
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[#6c68dd] font-semibold">Specialities</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Headline */}
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-white text-[#6c68dd] border border-[#dcdaff] shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6c68dd] animate-pulse" />
                  Clinical Excellence · PhysioPhy Nagpur
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
                  What We{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] to-[#9333ea]">
                    Specialise
                  </span>{" "}
                  In
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-lg">
                  Evidence-based physiotherapy for pediatric development, neuro recovery, joint pain, spinal conditions, women&apos;s wellness, and senior vitality — delivered by specialists.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/#bookappoitment"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] hover:from-[#5a56cc] hover:to-[#4e4ab8] shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation
                  </Link>
                  <a
                    href="tel:+919970127614"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-sm transition-all duration-200"
                  >
                    <Phone className="w-4 h-4 text-[#6c68dd]" />
                    +91 99701 27614
                  </a>
                </div>
              </div>

              {/* Right: Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-[#dcdaff]/80 shadow-sm hover:shadow-md transition-all duration-200 text-center group"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[#f0f0ff] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200">
                        <Icon className="w-5 h-5 text-[#6c68dd]" />
                      </div>
                      <div className="text-3xl font-black text-[#6c68dd] mb-1">{stat.value}</div>
                      <div className="text-xs font-semibold text-gray-600">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. TRUST BADGES STRIP
            ==================================================================== */}
        <section className="py-5 border-y border-[#dcdaff]/50 bg-white/60 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 items-center text-xs sm:text-sm font-semibold text-gray-700">
              {[
                { icon: ShieldCheck, text: "Evidence-Based Protocols", color: "text-[#22c55e]" },
                { icon: Star, text: "5+ Years of Clinical Expertise", color: "text-[#6c68dd]" },
                { icon: Clock, text: "Same-Day Consultations Available", color: "text-[#f59e0b]" },
                { icon: Users, text: "2000+ Patients Recovered", color: "text-[#6c68dd]" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${item.color}`} />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. ALL SPECIALITIES GRID
            ==================================================================== */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-widest uppercase text-[#6c68dd] bg-[#f0f0ff] border border-[#dcdaff] px-4 py-1.5 rounded-full inline-block mb-3">
                Our Specialities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                6 Clinical Speciality Domains
              </h2>
              <p className="text-sm sm:text-base text-gray-500 mt-2 max-w-xl mx-auto">
                Each speciality is led by a trained expert with domain-specific certifications and clinical experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {clinicalSpecialitiesData.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.id}
                    className="bg-white/95 backdrop-blur-sm rounded-3xl border border-[#dcdaff]/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden"
                  >
                    {/* Top accent stripe */}
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: spec.accentColor }}
                    />

                    <div className="p-7 flex flex-col flex-1 justify-between">
                      <div>
                        {/* Icon + Badge row */}
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div
                            className={`w-13 h-13 rounded-2xl flex items-center justify-center p-3.5 ring-1 shadow-sm transition-transform duration-300 group-hover:scale-110 ${spec.iconBgClass} ${spec.ringClass}`}
                            style={{ width: "52px", height: "52px" }}
                          >
                            <Icon className="w-6 h-6 stroke-[2.2]" style={{ color: spec.accentColor }} />
                          </div>
                          <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 uppercase tracking-wide">
                            {spec.badge}
                          </span>
                        </div>

                        <h2 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-[#6c68dd] transition-colors duration-200 leading-snug">
                          {spec.title}
                        </h2>
                        <p className="text-xs font-bold text-[#6c68dd] mb-3 uppercase tracking-wide">
                          {spec.category}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                          {spec.description}
                        </p>

                        {/* Conditions preview */}
                        <div className="pt-4 border-t border-gray-100 mb-5">
                          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2.5">
                            Conditions Treated ({spec.conditions.length}):
                          </span>
                          <div className="space-y-1.5">
                            {spec.conditions.slice(0, 4).map((cond, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                                <span className="truncate">{cond.name}</span>
                              </div>
                            ))}
                            {spec.conditions.length > 4 && (
                              <span className="text-[10px] text-gray-400 pl-5">
                                +{spec.conditions.length - 4} more conditions...
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/specialities/${spec.id}`}
                        className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-2xl text-sm font-bold text-[#6c68dd] bg-[#f0f0ff] hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] transition-all duration-200 group/btn"
                      >
                        <span>Explore All {spec.conditions.length} Conditions</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. SPECIALIZED THERAPIES SECTION
            ==================================================================== */}
        <section className="py-16 border-t border-[#dcdaff]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SpecializedAdvancedTherapies />
          </div>
        </section>

        {/* ====================================================================
            5. BOOKING CTA BANNER
            ==================================================================== */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#6c68dd] to-[#4e4ab8]" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }} />
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#22c55e]/10 blur-2xl" />

          <div className="relative max-w-4xl mx-auto px-4 text-center space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-[#4ade80] bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full inline-block border border-white/10">
              Consultations Available · In-Clinic & Home Visits
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
              Not Sure Where to Start?
              <br />
              <span className="text-[#a5f3d4]">Our Specialists Will Guide You.</span>
            </h2>
            <p className="text-base text-[#dcdaff] max-w-xl mx-auto leading-relaxed">
              Book a consultation at our Nagpur clinic or request a doorstep home visit. Recovery starts with one conversation.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-3">
              <Link
                href="/#bookappoitment"
                className="px-8 py-4 rounded-2xl text-sm font-black bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <a
                href="tel:+919970127614"
                className="px-8 py-4 rounded-2xl text-sm font-black bg-white/10 hover:bg-white/20 text-white border border-white/20 shadow-sm transition-all duration-200 flex items-center gap-2 backdrop-blur-sm"
              >
                <Phone className="w-4 h-4" />
                Call Clinic
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
