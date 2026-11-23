"use client";

import React from "react";
import Link from "next/link";
import {
  Home as HomeIcon,
  QrCode,
  Trophy,
  Cpu,
  Glasses,
  BrainCircuit,
  HandHeart,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import styles from "./HomeVisitSection.module.css";

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.physiophy";

const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

const corePillars = [
  {
    id: "robotic-setup",
    badge: "1st in Central India",
    title: "Robotic Setup",
    desc: "Advanced motorized robotic gait trainers and body-weight support systems for precise, safe, high-repetition motor rehabilitation.",
    icon: Cpu,
    accentColor: "#6c68dd",
    bgClass: "from-[#f0f0ff] to-white",
    metrics: ["1000+ Assisted Steps", "Automated Pelvic Support", "Zero-Fall Gravity Balance"],
  },
  {
    id: "virtual-reality",
    badge: "Neuro-Immersion",
    title: "Virtual Reality",
    desc: "Gamified 3D virtual sensorimotor feedback that stimulates neuroplasticity and brain rewiring during stroke and motor recovery.",
    icon: Glasses,
    accentColor: "#0284c7",
    bgClass: "from-sky-50 to-white",
    metrics: ["Real-time 3D Biofeedback", "Proprioception Retraining", "Interactive Motor Games"],
  },
  {
    id: "artificial-intelligence",
    badge: "Smart Analytics",
    title: "Artificial Intelligence",
    desc: "Computer vision and AI motion tracking that analyze millimeter-level joint angles and detect biomechanical asymmetries dynamically.",
    icon: BrainCircuit,
    accentColor: "#22c55e",
    bgClass: "from-emerald-50 to-white",
    metrics: ["Millimeter Joint Tracking", "Adaptive Resistance Modeling", "Automated Progress Charts"],
  },
  {
    id: "manual-therapy",
    badge: "Clinical Touch",
    title: "Manual Therapy",
    desc: "Skilled hands-on clinical care from certified senior physiotherapists, combining joint mobilization and fascial release with robotic precision.",
    icon: HandHeart,
    accentColor: "#d97706",
    bgClass: "from-amber-50 to-white",
    metrics: ["Certified Specialist Hands", "Joint & Fascial Mobilization", "Kinetic Chain Alignment"],
  },
];

export default function HomeVisitSection() {
  return (
    <div className={styles.appSectionWrapper} id="app-ecosystem">
      
      {/* ====================================================================
          1. APP HERO SECTION WITH EMBEDDED QR CODE, DOWNLOAD & LEARN MORE CTA
          ==================================================================== */}
      <section className={styles.heroContainer} aria-labelledby="app-hero-title">
        <div className={styles.heroGlow} aria-hidden="true" data-parallax="-0.025" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-8 space-y-4">
            <div className={styles.heroBadge} data-reveal="fade">
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>PhysioPhy Mobile Ecosystem · Live on Google Play</span>
            </div>

            <h2 id="app-hero-title" className={styles.heroHeadline} data-reveal="text" style={revealDelay(90)}>
              PhysioPhy App — <span className={styles.heroHeadlineGradient}>Physiotherapy That Comes to You</span>
            </h2>

            <p className={styles.heroDescription} data-reveal="up" style={revealDelay(170)}>
              Access physiotherapy services from wherever you are. With the PhysioPhy app, patients can discover
              physiotherapists, book home visits, schedule clinic appointments, connect for online consultations,
              and manage their complete physiotherapy journey.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2" data-reveal="up" style={revealDelay(250)}>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
                id="hero-download-btn"
              >
                <FaGooglePlay size={20} />
                <span>Download on Google Play</span>
              </a>

              <Link href="#bookappointment" className={styles.secondaryBtn} id="hero-book-home-btn">
                <HomeIcon size={19} />
                <span>Book a Home Visit</span>
              </Link>

              {/* Dedicated Learn More Page Link */}
              <Link
                href="/physiophy-app"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold text-[#6c68dd] bg-[#f0f0ff] hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] transition-all cursor-pointer shadow-xs"
              >
                <Info size={17} />
                <span>Learn More About App</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right Column: Direct In-Hero QR Code Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end" data-reveal="scale" style={revealDelay(220)}>
            <div className="p-5 rounded-3xl bg-white/95 border border-[#dcdaff] shadow-xl text-center space-y-2 max-w-[240px]" data-parallax="0.02">
              <div className="p-3 rounded-2xl bg-[#f0f0ff] border border-[#dcdaff]/60 inline-block">
                <QrCode size={130} className="text-[#6c68dd] mx-auto" />
              </div>
              <div className="text-xs font-black uppercase tracking-wider text-gray-900">
                Scan to Download
              </div>
              <div className="text-[11px] font-semibold text-gray-500">
                Official Google Play Store App
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. THE 4 SQUARE HIGHLIGHT CARDS
             - Robotic setup
             - Virtual reality
             - Artificial intelligence
             - Manual therapy
             - Highlight: 1st in Central India Robotic Physiotherapy
          ==================================================================== */}
      <section className="mb-14 sm:mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-amber-300 text-amber-900 text-xs font-black uppercase tracking-wider shadow-xs" data-reveal="fade">
            <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>1st in Central India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700">Robotic Physiotherapy</span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight" data-reveal="text" style={revealDelay(80)}>
            Integrated Rehabilitation Technology
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto" data-reveal="up" style={revealDelay(150)}>
            Combining next-generation robotic gait systems, immersive virtual reality, and artificial intelligence precision with certified hands-on clinical therapy.
          </p>
        </div>

        {/* 4 Square Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {corePillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                data-reveal="up"
                style={revealDelay(Math.min(index, 3) * 80)}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 opacity-90 transition-all duration-300 group-hover:h-2"
                  style={{ backgroundColor: pillar.accentColor }}
                />

                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between gap-2 mb-4 mt-1">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${pillar.accentColor}15`,
                        color: pillar.accentColor,
                        border: `1px solid ${pillar.accentColor}30`,
                      }}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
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

                  {/* Highlights checklist */}
                  <div className="space-y-1.5 pt-3 border-t border-gray-100 mb-4">
                    {pillar.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-1.5 text-[11px] text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                        <span className="font-medium truncate">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="#bookappointment"
                  className="inline-flex items-center justify-between text-xs font-bold text-[#6c68dd] hover:text-[#504bc2] pt-2 border-t border-gray-100 group/link"
                >
                  <span>Inquire for {pillar.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
