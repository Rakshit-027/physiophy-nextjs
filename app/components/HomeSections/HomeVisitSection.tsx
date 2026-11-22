"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home as HomeIcon,
  Smartphone,
  Calendar,
  Layers,
  Video,
  Sparkles,
  QrCode,
  Trophy,
  Cpu,
  Glasses,
  BrainCircuit,
  HandHeart,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Info,
  Building2,
  TrendingUp,
  MapPin,
  Clock,
  X,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import styles from "./HomeVisitSection.module.css";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

// Official PhysioPhy App Graphics
import appHomeVisitImg from "./physiophy_app_home_visit.jpg";
import appDashboardImg from "./physiophy_app_dashboard.png";
import appTeleconsultImg from "./physiophy_app_teleconsult.png";

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.physiophy";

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

const howItWorksSteps = [
  {
    number: "01",
    title: "Download & Create Account",
    subtitle: "Install in Seconds",
    desc: "Get the official PhysioPhy app on Google Play. Set up your patient profile, enter your medical history, and select your preferred location in Nagpur.",
    icon: Smartphone,
    highlight: "Free & secure patient registration",
  },
  {
    number: "02",
    title: "Choose Your Care Mode",
    subtitle: "Doorstep, Clinic or Video",
    desc: "Select a Doorstep Home Visit (therapist arrives at your home), book an In-Clinic appointment for Robotic Setup, or schedule a live video tele-consult.",
    icon: MapPin,
    highlight: "Flexible time slots & transparent pricing",
  },
  {
    number: "03",
    title: "Receive 1-on-1 Specialist Care",
    subtitle: "Clinical Rehabilitation",
    desc: "Your certified physiotherapist conducts thorough evaluations, applies personalized manual therapy & robotic modalities, and designs your recovery roadmap.",
    icon: HandHeart,
    highlight: "Verified senior physiotherapists",
  },
  {
    number: "04",
    title: "Track Progress & Home Exercises",
    subtitle: "AI Recovery Analytics",
    desc: "Follow customized guided exercise videos on your app, monitor joint angle improvements, log pain scores, and stay connected with your therapist.",
    icon: TrendingUp,
    highlight: "Continuous daily recovery tracking",
  },
];

export default function HomeVisitSection() {
  const [activeTab, setActiveTab] = useState<"all" | "dashboard" | "homevisit" | "teleconsult">("all");
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={styles.appSectionWrapper} id="app-ecosystem">
      
      {/* ====================================================================
          1. APP HERO SECTION WITH EMBEDDED QR CODE, DOWNLOAD & LEARN MORE CTA
          ==================================================================== */}
      <section className={styles.heroContainer} aria-labelledby="app-hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-8 space-y-4">
            <div className={styles.heroBadge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>PhysioPhy Mobile Ecosystem · Live on Google Play</span>
            </div>

            <h2 id="app-hero-title" className={styles.heroHeadline}>
              PhysioPhy App — <span className={styles.heroHeadlineGradient}>Physiotherapy That Comes to You</span>
            </h2>

            <p className={styles.heroDescription}>
              Access physiotherapy services from wherever you are. With the PhysioPhy app, patients can discover
              physiotherapists, book home visits, schedule clinic appointments, connect for online consultations,
              and manage their complete physiotherapy journey.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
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

              <button
                type="button"
                onClick={() => scrollToSection("app-screens")}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-gray-200 transition-all cursor-pointer shadow-2xs"
              >
                <span>App Screens</span>
                <ChevronDown size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Direct In-Hero QR Code Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="p-5 rounded-3xl bg-white/95 border border-[#dcdaff] shadow-xl text-center space-y-2 max-w-[240px]">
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
          2. THE 4 SQUARE HIGHLIGHT CARDS (Requested by Client in Voice/Video)
             - Robotic setup
             - Virtual reality
             - Artificial intelligence
             - Manual therapy
             - Highlight: 1st in Central India Robotic Physiotherapy
          ==================================================================== */}
      <section className="mb-14 sm:mb-20">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-50 via-white to-amber-50 border border-amber-300 text-amber-900 text-xs font-black uppercase tracking-wider shadow-xs">
            <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>1st in Central India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700">Robotic Physiotherapy</span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            Integrated Rehabilitation Technology
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Combining next-generation robotic gait systems, immersive virtual reality, and artificial intelligence precision with certified hands-on clinical therapy.
          </p>
        </div>

        {/* 4 Square Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {corePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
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

      {/* ====================================================================
          3. HOW PHYSIOPHY APP WORKS (4-STEP PROGRESSION SECTION)
          ==================================================================== */}
      <section className="mb-16 sm:mb-24" id="how-app-works">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#6c68dd] bg-[#f0f0ff] border border-[#dcdaff] px-4 py-1.5 rounded-full inline-block">
            Step-by-Step Recovery
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            How the PhysioPhy App Works
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            From discovering verified physiotherapists to completing daily home exercises and monitoring recovery, experience seamless care in 4 steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-[#dcdaff]/70 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#6c68dd]/40 group-hover:text-[#6c68dd] transition-colors">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#f0f0ff] flex items-center justify-center text-[#6c68dd] shadow-2xs">
                      <Icon size={20} />
                    </div>
                  </div>

                  <h4 className="text-base font-extrabold text-gray-900 mb-1 group-hover:text-[#6c68dd] transition-colors">
                    {step.title}
                  </h4>
                  <div className="text-[11px] font-bold text-[#22c55e] uppercase tracking-wide mb-2.5">
                    {step.subtitle}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 text-[11px] font-semibold text-gray-500 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#22c55e] shrink-0" />
                  <span className="truncate">{step.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          4. REAL IN-APP EXPERIENCE (The Screenshots Section the Client Wanted)
          ==================================================================== */}
      <section className={styles.screenshotsSection} id="app-screens" aria-labelledby="screenshots-title">
        <div className={styles.sectionHeaderCenter}>
          <span className={styles.sectionSubhead}>Real In-App Experience</span>
          <h3 id="screenshots-title" className={styles.sectionTitle}>
            Designed for Effortless Patient Care
          </h3>
          <p className={styles.sectionDescription}>
            Explore the official PhysioPhy mobile application screens. Discover verified physiotherapists,
            book home visits, attend tele-consultations, and track your daily rehabilitation progress.
          </p>
        </div>

        {/* Tab Filters */}
        <div className={styles.tabsBar}>
          <button
            className={`${styles.tabBtn} ${activeTab === "all" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("all")}
          >
            <Layers size={16} />
            <span>All Screens</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "dashboard" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <Smartphone size={16} />
            <span>Patient Dashboard</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "homevisit" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("homevisit")}
          >
            <HomeIcon size={16} />
            <span>Home Visit Booking</span>
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "teleconsult" ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab("teleconsult")}
          >
            <Video size={16} />
            <span>Online Teleconsultation</span>
          </button>
        </div>

        <div className={styles.mockupsStage}>
          {/* Left Screen: Home Visit Booking */}
          {(activeTab === "all" || activeTab === "homevisit") && (
            <div
              className={`${styles.screenshotCard} ${activeTab === "all" ? styles.screenshotCardLeft : styles.screenshotCardCenter}`}
            >
              <Image
                src={appHomeVisitImg}
                alt="PhysioPhy Home Visit Service Selection"
                width={540}
                height={960}
                className={styles.screenshotImage}
              />
              <div className={styles.screenshotLabelBox}>
                <div>
                  <div className={styles.screenshotLabelTitle}>Home Visit Booking</div>
                  <div className={styles.screenshotLabelSub}>Physio comes directly to your home</div>
                </div>
                <HomeIcon size={20} color="#6c68dd" />
              </div>
            </div>
          )}

          {/* Center Screen: Patient Dashboard (Dominant) */}
          {(activeTab === "all" || activeTab === "dashboard") && (
            <div
              className={`${styles.screenshotCard} ${activeTab === "all" ? styles.screenshotCardCenter : styles.screenshotCardCenter}`}
            >
              <Image
                src={appDashboardImg}
                alt="PhysioPhy Patient Dashboard & Doctor Discovery"
                width={540}
                height={960}
                className={styles.screenshotImage}
                priority
              />
              <div className={styles.screenshotLabelBox}>
                <div>
                  <div className={styles.screenshotLabelTitle}>Patient Dashboard & Discovery</div>
                  <div className={styles.screenshotLabelSub}>Book verified physiotherapists & track care</div>
                </div>
                <Sparkles size={20} color="#6c68dd" />
              </div>
            </div>
          )}

          {/* Right Screen: Online Teleconsultation */}
          {(activeTab === "all" || activeTab === "teleconsult") && (
            <div
              className={`${styles.screenshotCard} ${activeTab === "all" ? styles.screenshotCardRight : styles.screenshotCardCenter}`}
            >
              <Image
                src={appTeleconsultImg}
                alt="PhysioPhy Online Video Consultation"
                width={540}
                height={960}
                className={styles.screenshotImage}
              />
              <div className={styles.screenshotLabelBox}>
                <div>
                  <div className={styles.screenshotLabelTitle}>Online Teleconsultation</div>
                  <div className={styles.screenshotLabelSub}>Face-to-face video therapy anywhere</div>
                </div>
                <Video size={20} color="#6c68dd" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          5. SHADCN DIALOG: HOW PHYSIOPHY APP WORKS MODAL
          ==================================================================== */}
      <Dialog open={isHowItWorksOpen} onOpenChange={setIsHowItWorksOpen}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden rounded-3xl border border-[#dcdaff] bg-white shadow-2xl">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>Patient Guide</span>
            </div>
            <DialogTitle className="text-2xl sm:text-3xl font-black text-white">
              How the PhysioPhy App Works
            </DialogTitle>
            <DialogDescription className="text-[#dcdaff] text-xs sm:text-sm mt-1">
              Follow these simple steps to access world-class physiotherapy right from your phone.
            </DialogDescription>
          </div>

          <div className="p-6 sm:p-8 space-y-5 bg-white text-gray-800 max-h-[65vh] overflow-y-auto">
            <div className="space-y-4">
              {howItWorksSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#fbfaff] border border-[#dcdaff]/60"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#6c68dd] text-white flex items-center justify-center text-sm font-black shrink-0 mt-0.5">
                      {step.number}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-base font-extrabold text-gray-900">
                          {step.title}
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#16a34a] border border-emerald-200">
                          {step.subtitle}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {step.desc}
                      </p>
                      <div className="text-[11px] font-semibold text-[#6c68dd] flex items-center gap-1 pt-1">
                        <CheckCircle2 size={13} className="text-[#22c55e]" />
                        <span>{step.highlight}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-[#6c68dd] hover:bg-[#5a56cc] text-white shadow-xs transition-colors"
              >
                <FaGooglePlay size={18} />
                <span>Get on Google Play</span>
              </a>

              <Link
                href="#bookappointment"
                onClick={() => setIsHowItWorksOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-xs transition-colors"
              >
                <Calendar size={18} />
                <span>Book a Home Visit</span>
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
