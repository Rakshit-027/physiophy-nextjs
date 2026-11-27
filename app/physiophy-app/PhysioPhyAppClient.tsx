"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Home as HomeIcon,
  Building2,
  Video,
  Smartphone,
  CheckCircle2,
  Calendar,
  Phone,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Clock,
  MapPin,
  ChevronRight,
  Cpu,
  Glasses,
  BrainCircuit,
  HandHeart,
  Star,
  Users,
  Layers,
  Info,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";

// App Mockups & Graphics
import appHomeVisitImg from "@/app/components/HomeSections/physiophy_app_home_visit.jpg";
import appDashboardImg from "@/app/components/HomeSections/physiophy_app_dashboard.png";
import appTeleconsultImg from "@/app/components/HomeSections/physiophy_app_teleconsult.png";

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.physiophy";

const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

// 4-Step Process from the screenshot
const howItWorksSteps = [
  {
    number: "01",
    title: "Download & Create Account",
    subtitle: "INSTALL IN SECONDS",
    desc: "Get the official PhysioPhy app on Google Play. Set up your patient profile, enter your medical history, and select your preferred location in Nagpur.",
    icon: Smartphone,
    highlight: "Free & secure patient registration",
  },
  {
    number: "02",
    title: "Choose Your Care Mode",
    subtitle: "DOORSTEP, CLINIC OR VIDEO",
    desc: "Select a Doorstep Home Visit (therapist arrives at your home), book an In-Clinic appointment for Robotic Setup, or schedule a live video tele-consult.",
    icon: MapPin,
    highlight: "Flexible time slots & transparent pricing",
  },
  {
    number: "03",
    title: "Receive 1-on-1 Specialist Care",
    subtitle: "CLINICAL REHABILITATION",
    desc: "Your certified physiotherapist conducts thorough evaluations, applies personalized manual therapy & robotic modalities, and designs your recovery roadmap.",
    icon: HandHeart,
    highlight: "Verified senior physiotherapists",
  },
  {
    number: "04",
    title: "Track Progress & Home Exercises",
    subtitle: "AI RECOVERY ANALYTICS",
    desc: "Follow customized guided exercise videos on your app, monitor joint angle improvements, log pain scores, and stay connected with your therapist.",
    icon: TrendingUp,
    highlight: "Continuous daily recovery tracking",
  },
];

// 3 Core Care Delivery Modes
const appCoreFeatures = [
  {
    id: "home-visits",
    tag: "Doorstep Service",
    title: "Home Visits",
    subtitle: "Professional Physiotherapy in the Comfort of Your Home",
    desc: "Designed for elderly patients, post-surgical recovery, severe pain, and busy professionals who cannot travel. Verified senior physiotherapists arrive directly at your residence with specialized portable diagnostic, electrotherapy, and rehabilitation equipment.",
    icon: HomeIcon,
    accentColor: "#6c68dd",
    image: appHomeVisitImg,
    benefits: [
      "Zero travel fatigue or waiting in clinic queues",
      "1-on-1 dedicated personalized therapist attention",
      "Therapist brings portable therapeutic modalities & exercise kits",
      "Safe and hygienic recovery in familiar home surroundings",
      "Family members can actively participate in rehab planning",
    ],
    actionText: "Book Doorstep Home Visit",
    actionLink: "/#bookappointment",
  },
  {
    id: "clinic-visits",
    tag: "Flagship Facilities",
    title: "Clinic Visits",
    subtitle: "Advanced In-Clinic & Robotic Rehabilitation in Nagpur",
    desc: "Access Central India's 1st Robotic Physiotherapy setup across our two premier Nagpur branches (Dhantoli & Kharbi). Featuring motorized gait exoskeletons, virtual reality neuroplasticity suites, PEMF, shockwave, and private therapy rooms.",
    icon: Building2,
    accentColor: "#0284c7",
    image: appDashboardImg,
    benefits: [
      "1st in Central India Robotic Setup & motor gait retraining",
      "Virtual Reality (VR) gamified neuro-sensory recovery",
      "State-of-the-art electrotherapy: TENS, IFT, Ultrasound, Matrix Rhythm",
      "Private sanitized therapy suites with certified specialists",
      "2 convenient clinic locations in Dhantoli & Kharbi",
    ],
    actionText: "Schedule Clinic Appointment",
    actionLink: "/#bookappointment",
  },
  {
    id: "tele-rehab",
    tag: "Virtual Care",
    title: "Tele-Rehab",
    subtitle: "Live Online Video Consultations Wherever You Are",
    desc: "Connect face-to-face with PhysioPhy senior clinical specialists through secure, high-definition video consultations. Perfect for ongoing posture assessments, remote exercise guidance, ergonomic evaluations, and patients residing outside Nagpur.",
    icon: Video,
    accentColor: "#22c55e",
    image: appTeleconsultImg,
    benefits: [
      "HD encrypted video therapy sessions from any smartphone or tablet",
      "Real-time visual posture, joint range & biomechanical screening",
      "Instant customized digital exercise prescriptions & guided reps",
      "Continuous follow-ups & progress check-ins between clinic visits",
      "Access top specialist doctors regardless of your geographical location",
    ],
    actionText: "Start Tele-Rehab Session",
    actionLink: "/#bookappointment",
  },
];

// Smart In-App Capabilities
const smartAppCapabilities = [
  {
    title: "Therapist Discovery",
    desc: "Browse verified, specialized physiotherapists filtered by condition (Neuro, Ortho, Pediatric, Spine, Geriatric).",
    icon: Users,
  },
  {
    title: "1-Tap Appointment Booking",
    desc: "Pick your preferred date, morning/evening time slot, and treatment mode (Home, Clinic, or Video) in seconds.",
    icon: Calendar,
  },
  {
    title: "Guided Home Exercise Videos",
    desc: "Watch personalized HD video demos prescribed by your therapist with exact sets, reps, and precautions.",
    icon: Smartphone,
  },
  {
    title: "AI Recovery & Angle Tracking",
    desc: "Monitor your range-of-motion progress, pain scores, and daily rehabilitation consistency curves.",
    icon: TrendingUp,
  },
  {
    title: "Digital Prescription Vault",
    desc: "Access your clinical notes, diagnostic assessments, and session invoices safely stored in the cloud.",
    icon: ShieldCheck,
  },
  {
    title: "Direct Therapist Messaging",
    desc: "Ask quick recovery questions and receive timely guidance directly between your treatment appointments.",
    icon: Sparkles,
  },
];

export default function PhysioPhyAppClient() {
  const [activeTab, setActiveTab] = useState<"all" | "dashboard" | "homevisit" | "teleconsult">("all");

  return (
    <div className="w-full">
      {/* ====================================================================
          1. HERO SECTION WITH BREADCRUMB & GOOGLE PLAY QR
          ==================================================================== */}
      <section className="pt-28 sm:pt-32 pb-16 relative overflow-hidden bg-gradient-to-b from-[#f0fbf4] via-[#f8faf9] to-[#fafbfc] border-b border-gray-100">
        {/* Subtle Ambient Glows */}
        <div className="absolute -top-24 -right-20 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-indigo-400/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-8 flex-wrap">
            <Link href="/" className="hover:text-[#22c55e] flex items-center gap-1 transition-colors font-medium text-gray-600">
              <HomeIcon className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60">
              PhysioPhy App
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Heading & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider shadow-2xs"
                data-reveal="fade"
              >
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                Official Mobile Application · Live on Google Play
              </div>

              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.12]"
                data-reveal="text"
                style={revealDelay(80)}
              >
                PhysioPhy App —{" "}
                <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#6c68dd]">
                  Physiotherapy That Comes to You
                </span>
              </h1>

              <p
                className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl font-normal"
                data-reveal="up"
                style={revealDelay(170)}
              >
                Rehabilitation redefined. The official PhysioPhy app unifies <strong>Doorstep Home Visits</strong>, <strong>Advanced In-Clinic Robotic Sessions</strong>, and <strong>Live Online Tele-Rehab</strong> into one seamless mobile experience.
              </p>

              {/* Quick Care Mode Pills */}
              <div
                className="flex flex-wrap gap-2.5 pt-1"
                data-reveal="up"
                style={revealDelay(240)}
              >
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800 shadow-2xs">
                  <HomeIcon className="w-4 h-4 text-[#6c68dd]" />
                  <span>Home Visits</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800 shadow-2xs">
                  <Building2 className="w-4 h-4 text-[#0284c7]" />
                  <span>In-Clinic &amp; Robotic</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800 shadow-2xs">
                  <Video className="w-4 h-4 text-[#22c55e]" />
                  <span>Tele-Rehab Video</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div
                className="flex flex-wrap gap-3.5 pt-2"
                data-reveal="up"
                style={revealDelay(310)}
              >
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-md hover:shadow-emerald-500/25 transition-all active:scale-[0.98]"
                >
                  <FaGooglePlay size={18} />
                  <span>Download on Google Play</span>
                </a>

                <Link
                  href="/pages/Bookappoitment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-2xs transition-all active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4 text-[#22c55e]" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Column: QR Code & Mockup Card */}
            <div
              className="lg:col-span-5 flex justify-center"
              data-reveal="scale"
              style={revealDelay(220)}
            >
              <div
                className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-xl text-center space-y-4 max-w-sm w-full"
                data-parallax="0.022"
              >
                <div className="p-3 rounded-2xl bg-[#f0fbf4] border border-emerald-100 inline-block">
                  <Image
                    src="/physiophy-app-qr.png"
                    alt="Scan QR to Download PhysioPhy App"
                    width={170}
                    height={170}
                    className="w-[164px] h-[164px] object-contain mx-auto mix-blend-multiply"
                  />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-gray-900">
                    Scan QR to Download App
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Open camera on your phone to install directly from Google Play.
                  </p>
                </div>
                <div className="pt-3 border-t border-gray-100 flex items-center justify-center gap-2 text-xs font-bold text-[#22c55e]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Official Verified Application</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. HOW THE PHYSIOPHY APP WORKS (4 STEPS FROM SCREENSHOT)
          ==================================================================== */}
      <section className="py-16 sm:py-20 bg-[#f4f5fd] relative overflow-hidden">
        {/* Soft Ambient Tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#eef0fd]/60 via-[#f4f5fd] to-[#f4f5fd] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-3"
              data-reveal="text"
            >
              How the PhysioPhy App Works
            </h2>
            <p
              className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed font-normal"
              data-reveal="up"
              style={revealDelay(90)}
            >
              From discovering verified physiotherapists to completing daily home exercises and monitoring recovery, experience seamless care in 4 steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorksSteps.map((step, stepIdx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-[#e2e4f8] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                  data-reveal="up"
                  style={revealDelay(Math.min(stepIdx, 3) * 80)}
                >
                  <div>
                    {/* Number & Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-black text-gray-300 group-hover:text-indigo-400 transition-colors">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-2xl bg-[#f0f2ff] flex items-center justify-center text-indigo-600 shadow-2xs">
                        <Icon size={19} />
                      </div>
                    </div>

                    <h3 className="text-base font-extrabold text-gray-900 mb-1 leading-snug">
                      {step.title}
                    </h3>

                    <div className="text-[11px] font-bold text-[#22c55e] uppercase tracking-wider mb-3">
                      {step.subtitle}
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed mb-6 font-normal">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-gray-100 text-[11px] font-semibold text-gray-500 flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-[#22c55e] shrink-0" />
                    <span className="truncate">{step.highlight}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. REAL IN-APP EXPERIENCE (SCREENSHOTS SHOWCASE WITH TABS)
          ==================================================================== */}
      <section className="py-16 sm:py-24 bg-[#f4f5fd] border-t border-[#e2e4f8] relative overflow-hidden" id="app-screens">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header from Screenshot */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span
              className="text-[11px] font-bold uppercase tracking-widest text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-4 py-1.5 rounded-full inline-block mb-3.5 shadow-2xs"
              data-reveal="fade"
            >
              REAL IN-APP EXPERIENCE
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-3"
              data-reveal="text"
              style={revealDelay(80)}
            >
              Designed for Effortless Patient Care
            </h2>
            <p
              className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed font-normal max-w-2xl mx-auto"
              data-reveal="up"
              style={revealDelay(150)}
            >
              Explore the official PhysioPhy mobile application screens. Discover verified physiotherapists, book home visits, attend tele-consultations, and track your daily rehabilitation progress.
            </p>
          </div>

          {/* Interactive Screen Selector Tabs from Screenshot */}
          <div className="flex justify-center gap-2.5 sm:gap-3.5 mb-12 flex-wrap" data-reveal="fade" style={revealDelay(180)}>
            <button
              onClick={() => setActiveTab("all")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
                activeTab === "all"
                  ? "bg-[#6c68dd] text-white shadow-md shadow-indigo-500/25"
                  : "bg-white text-gray-700 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              <Layers size={16} />
              <span>All Screens</span>
            </button>

            <button
              onClick={() => setActiveTab("dashboard")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
                activeTab === "dashboard"
                  ? "bg-[#6c68dd] text-white shadow-md shadow-indigo-500/25"
                  : "bg-white text-gray-700 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              <Smartphone size={16} />
              <span>Patient Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("homevisit")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
                activeTab === "homevisit"
                  ? "bg-[#6c68dd] text-white shadow-md shadow-indigo-500/25"
                  : "bg-white text-gray-700 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              <HomeIcon size={16} />
              <span>Home Visit Booking</span>
            </button>

            <button
              onClick={() => setActiveTab("teleconsult")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${
                activeTab === "teleconsult"
                  ? "bg-[#6c68dd] text-white shadow-md shadow-indigo-500/25"
                  : "bg-white text-gray-700 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              <Video size={16} />
              <span>Online Teleconsultation</span>
            </button>
          </div>

          {/* 3 Screens Stage Mockup */}
          <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-10 max-w-6xl mx-auto">
            {/* Left Screen: Home Visit Booking */}
            {(activeTab === "all" || activeTab === "homevisit") && (
              <div
                className={`w-full max-w-xs rounded-3xl bg-white border border-[#e2e4f8] shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  activeTab === "all" ? "lg:-rotate-2 lg:scale-95 hover:scale-100 hover:rotate-0" : "scale-100"
                }`}
                data-reveal="fade"
                data-parallax="0.018"
              >
                <div className="p-3 bg-gray-50 flex items-center justify-center">
                  <Image
                    src={appHomeVisitImg}
                    alt="PhysioPhy Home Visit Service Selection"
                    width={540}
                    height={960}
                    className="w-full h-auto rounded-2xl shadow-sm object-cover"
                  />
                </div>
                <div className="p-5 flex items-center justify-between border-t border-gray-100 bg-white">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">
                      Home Visit Booking
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Physio comes directly to your home
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                    <HomeIcon size={18} />
                  </div>
                </div>
              </div>
            )}

            {/* Center Screen: Patient Dashboard (Dominant) */}
            {(activeTab === "all" || activeTab === "dashboard") && (
              <div
                className={`w-full max-w-xs rounded-3xl bg-white border-2 border-indigo-200 shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between z-10 ${
                  activeTab === "all" ? "lg:scale-105" : "scale-100"
                }`}
                data-reveal="fade"
                data-parallax="0.026"
              >
                <div className="p-3 bg-indigo-50/40 flex items-center justify-center">
                  <Image
                    src={appDashboardImg}
                    alt="PhysioPhy Patient Dashboard & Doctor Discovery"
                    width={540}
                    height={960}
                    className="w-full h-auto rounded-2xl shadow-sm object-cover"
                    priority
                  />
                </div>
                <div className="p-5 flex items-center justify-between border-t border-indigo-100 bg-white">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">
                      Patient Dashboard &amp; Discovery
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Book verified physiotherapists &amp; track care
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                    <Sparkles size={18} />
                  </div>
                </div>
              </div>
            )}

            {/* Right Screen: Online Teleconsultation */}
            {(activeTab === "all" || activeTab === "teleconsult") && (
              <div
                className={`w-full max-w-xs rounded-3xl bg-white border border-[#e2e4f8] shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  activeTab === "all" ? "lg:rotate-2 lg:scale-95 hover:scale-100 hover:rotate-0" : "scale-100"
                }`}
                data-reveal="fade"
                data-parallax="0.018"
              >
                <div className="p-3 bg-gray-50 flex items-center justify-center">
                  <Image
                    src={appTeleconsultImg}
                    alt="PhysioPhy Online Video Consultation"
                    width={540}
                    height={960}
                    className="w-full h-auto rounded-2xl shadow-sm object-cover"
                  />
                </div>
                <div className="p-5 flex items-center justify-between border-t border-gray-100 bg-white">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">
                      Online Teleconsultation
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Face-to-face video therapy anywhere
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                    <Video size={18} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. THREE CORE PILLARS: HOME VISIT, CLINIC VISIT, TELE-REHAB
          ==================================================================== */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto">
          <span
            className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-4 py-1.5 rounded-full inline-block mb-3 shadow-2xs"
            data-reveal="fade"
          >
            Comprehensive Care Delivery
          </span>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight"
            data-reveal="text"
            style={revealDelay(80)}
          >
            3 Ways to Experience PhysioPhy
          </h2>
          <div
            className="h-1 w-20 bg-gradient-to-r from-[#22c55e] to-[#4ade80] rounded-full mx-auto my-3.5"
            data-reveal="line"
            style={revealDelay(140)}
          />
          <p
            className="text-sm sm:text-base text-gray-600 font-normal"
            data-reveal="up"
            style={revealDelay(170)}
          >
            Whether you need care in our specialized clinics, at your doorstep, or over secure video, the PhysioPhy app coordinates your entire healing journey.
          </p>
        </div>

        <div className="space-y-10">
          {appCoreFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            const isEven = idx % 2 === 1;

            return (
              <div
                key={feature.id}
                id={feature.id}
                className="bg-white rounded-3xl p-6 sm:p-9 border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isEven ? "lg:flex-row-reverse" : ""}`}>
                  
                  {/* Visual Mockup */}
                  <div
                    className={`lg:col-span-5 flex justify-center ${isEven ? "lg:order-2" : "lg:order-1"}`}
                    data-reveal={isEven ? "right" : "left"}
                  >
                    <div className="relative w-64 sm:w-72 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-gray-50" data-parallax="0.02">
                      <Image
                        src={feature.image}
                        alt={`${feature.title} in PhysioPhy App`}
                        width={540}
                        height={960}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>

                  {/* Feature Details */}
                  <div
                    className={`lg:col-span-7 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}
                    data-reveal={isEven ? "left" : "right"}
                    style={revealDelay(90)}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shadow-2xs"
                        style={{
                          backgroundColor: `${feature.accentColor}15`,
                          color: feature.accentColor,
                          border: `1px solid ${feature.accentColor}30`,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: `${feature.accentColor}12`,
                          color: feature.accentColor,
                          border: `1px solid ${feature.accentColor}30`,
                        }}
                      >
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                      {feature.title}
                    </h3>
                    <div className="text-xs sm:text-sm font-bold text-gray-600">
                      {feature.subtitle}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                      {feature.desc}
                    </p>

                    {/* Clinical Advantages Checklist */}
                    <div className="space-y-2 pt-1">
                      {feature.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                          <span className="font-medium">{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Button */}
                    <div className="pt-3 flex flex-wrap gap-3">
                      <Link
                        href={feature.actionLink}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-xs hover:shadow-md transition-all"
                      >
                        <span>{feature.actionText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={GOOGLE_PLAY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all"
                      >
                        <Smartphone className="w-4 h-4 text-emerald-600" />
                        <span>View in App</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          5. SMART IN-APP CAPABILITIES GRID
          ==================================================================== */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full inline-block mb-3 shadow-2xs"
              data-reveal="fade"
            >
              Smart Patient Features
            </span>
            <h3
              className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight"
              data-reveal="text"
              style={revealDelay(80)}
            >
              Everything You Need for a Seamless Recovery
            </h3>
            <p
              className="text-xs sm:text-sm text-gray-500 mt-2"
              data-reveal="up"
              style={revealDelay(150)}
            >
              Designed to make scheduling, tracking, and continuing your physiotherapy effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {smartAppCapabilities.map((cap, cIdx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cIdx}
                  className="p-6 rounded-2xl bg-[#fafbfc] border border-gray-200/80 shadow-2xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  data-reveal="up"
                  style={revealDelay(Math.min(cIdx, 5) * 65)}
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-gray-900 mb-1">
                      {cap.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. FINAL DOWNLOAD CTA BANNER
          ==================================================================== */}
      <section className="py-16 sm:py-20 relative overflow-hidden bg-gradient-to-r from-[#0f172a] via-[#111827] to-[#0f172a] text-white">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-5 relative z-10" data-reveal="scale">
          <span className="text-xs font-bold uppercase tracking-widest text-[#22c55e] bg-emerald-950/60 px-4 py-1.5 rounded-full inline-block border border-emerald-500/30">
            Available Now on Google Play
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-snug">
            Start Your Recovery Journey Today with PhysioPhy
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl mx-auto leading-relaxed font-normal">
            Book doorstep home visits, schedule clinic robotic sessions in Nagpur, or consult via video from anywhere.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl text-sm font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center gap-2"
            >
              <FaGooglePlay size={18} />
              <span>Download on Google Play</span>
            </a>
            <Link
              href="/pages/Bookappoitment"
              className="px-7 py-3.5 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
