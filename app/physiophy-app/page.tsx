import React from "react";
import type { Metadata } from "next";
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
} from "lucide-react";
import { FaGooglePlay, FaApple } from "react-icons/fa6";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

// App Graphics
import appHomeVisitImg from "@/app/components/HomeSections/physiophy_app_home_visit.jpg";
import appDashboardImg from "@/app/components/HomeSections/physiophy_app_dashboard.png";
import appTeleconsultImg from "@/app/components/HomeSections/physiophy_app_teleconsult.png";

export const metadata: Metadata = {
  title: "PhysioPhy App | Home Visits, Clinic Appointments & Tele-Rehab",
  description:
    "Discover the official PhysioPhy App. Book doorstep home physiotherapy visits, schedule in-clinic robotic rehabilitation across Nagpur, or connect via online tele-rehab video consultations.",
  keywords: [
    "PhysioPhy app",
    "home visit physiotherapy Nagpur",
    "physiotherapy app India",
    "tele-rehab video physiotherapy",
    "robotic physiotherapy clinic Nagpur",
  ],
};

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.physiophy";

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
    desc: "Access Central India's 1st Robotic Physiotherapy setup across our two premier Nagpur branches (Dhantoli & Shri Krishna Nagar). Featuring high-end motorized gait exoskeletons, virtual reality neuroplasticity suites, PEMF, shockwave, and private therapy rooms.",
    icon: Building2,
    accentColor: "#0284c7",
    image: appDashboardImg,
    benefits: [
      "1st in Central India Robotic Setup & motor gait retraining",
      "Virtual Reality (VR) gamified neuro-sensory recovery",
      "State-of-the-art electrotherapy: TENS, IFT, Ultrasound, Matrix Rhythm",
      "Private sanitized therapy suites with certified specialists",
      "2 convenient clinic locations in Dhantoli & Shri Krishna Nagar",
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

export default function PhysioPhyAppPage() {
  return (
    <div className="min-h-screen bg-inherit font-sans text-gray-900 flex flex-col justify-between">
      <Navbar />

      <main className="w-full flex-1">
        {/* ====================================================================
            1. HERO SECTION WITH BREADCRUMB & GOOGLE PLAY QR
            ==================================================================== */}
        <section className="pt-28 pb-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-8 flex-wrap">
              <Link href="/" className="hover:text-[#6c68dd] flex items-center gap-1 transition-colors font-medium">
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-[#6c68dd] font-semibold">PhysioPhy App</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Heading & CTAs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#6c68dd] border border-[#dcdaff] text-xs font-black uppercase tracking-wider shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#6c68dd] animate-pulse" />
                  Official Mobile Application · Live on Google Play
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.08]">
                  PhysioPhy App —{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] via-[#818cf8] to-[#22c55e]">
                    Physiotherapy That Comes to You
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                  Rehabilitation redefined. The official PhysioPhy app unifies <strong>Doorstep Home Visits</strong>, <strong>Advanced In-Clinic Robotic Sessions</strong>, and <strong>Live Online Tele-Rehab</strong> into one seamless mobile experience.
                </p>

                {/* Quick Care Mode Pills */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#dcdaff] text-xs font-bold text-gray-800 shadow-2xs">
                    <HomeIcon className="w-4 h-4 text-[#6c68dd]" />
                    <span>Home Visits</span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#dcdaff] text-xs font-bold text-gray-800 shadow-2xs">
                    <Building2 className="w-4 h-4 text-[#0284c7]" />
                    <span>In-Clinic &amp; Robotic</span>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#dcdaff] text-xs font-bold text-gray-800 shadow-2xs">
                    <Video className="w-4 h-4 text-[#22c55e]" />
                    <span>Tele-Rehab Video</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-black text-white bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] hover:from-[#5a56cc] hover:to-[#4e4ab8] shadow-md hover:shadow-lg transition-all"
                  >
                    <FaGooglePlay size={20} />
                    <span>Download on Google Play</span>
                  </a>

                  <Link
                    href="/#bookappointment"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-sm transition-all"
                  >
                    <Calendar className="w-4 h-4 text-[#6c68dd]" />
                    <span>Book In-Clinic or Home Visit</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: QR Code & Mockup Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="bg-white/90 backdrop-blur-md rounded-3xl p-7 border border-[#dcdaff] shadow-xl text-center space-y-4 max-w-sm w-full">
                  <div className="p-4 rounded-2xl bg-[#f0f0ff] border border-[#dcdaff]/70 inline-block">
                    <QrCode size={160} className="text-[#6c68dd] mx-auto" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-gray-900">
                      Scan QR to Download App
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Open camera on your phone to install directly from Google Play.
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-center gap-2 text-xs font-bold text-[#22c55e]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Official Verified Application</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. THREE CORE PILLARS: HOME VISIT, CLINIC VISIT, TELE-REHAB
            ==================================================================== */}
        <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-black uppercase tracking-widest text-[#6c68dd] bg-[#f0f0ff] border border-[#dcdaff] px-4 py-1.5 rounded-full inline-block mb-3">
              Comprehensive Care Delivery
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              3 Ways to Experience PhysioPhy
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Whether you need care in our specialized clinics, at your doorstep, or over secure video, the PhysioPhy app coordinates your entire healing journey.
            </p>
          </div>

          <div className="space-y-12">
            {appCoreFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              const isEven = idx % 2 === 1;

              return (
                <div
                  key={feature.id}
                  id={feature.id}
                  className="bg-white/90 backdrop-blur-md rounded-3xl p-7 sm:p-10 border border-[#dcdaff]/80 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isEven ? "lg:flex-row-reverse" : ""}`}>
                    
                    {/* Visual Mockup */}
                    <div className={`lg:col-span-5 flex justify-center ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                      <div className="relative w-64 sm:w-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-50">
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
                    <div className={`lg:col-span-7 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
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
                          className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full"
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
                      <div className="text-sm font-bold text-[#6c68dd]">
                        {feature.subtitle}
                      </div>

                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {feature.desc}
                      </p>

                      {/* Clinical Advantages Checklist */}
                      <div className="space-y-2 pt-2">
                        {feature.benefits.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                            <span className="font-medium">{b}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <div className="pt-4 flex flex-wrap gap-3">
                        <Link
                          href={feature.actionLink}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#6c68dd] to-[#5a56cc] hover:from-[#5a56cc] hover:to-[#4e4ab8] shadow-sm hover:shadow-md transition-all"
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
                          <Smartphone className="w-4 h-4 text-[#6c68dd]" />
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
            3. SMART IN-APP CAPABILITIES GRID
            ==================================================================== */}
        <section className="py-16 bg-white/70 backdrop-blur-sm border-t border-b border-[#dcdaff]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-black uppercase tracking-widest text-[#22c55e] bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full inline-block mb-3">
                Smart Patient Features
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Everything You Need for a Seamless Recovery
              </h3>
              <p className="text-sm sm:text-base text-gray-500 mt-2">
                Designed to make scheduling, tracking, and continuing your physiotherapy effortless.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {smartAppCapabilities.map((cap, cIdx) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cIdx}
                    className="p-6 rounded-3xl bg-white border border-[#dcdaff]/70 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#f0f0ff] text-[#6c68dd] flex items-center justify-center mb-4 shadow-2xs">
                        <Icon className="w-6 h-6 stroke-[2]" />
                      </div>
                      <h4 className="text-base font-extrabold text-gray-900 mb-1.5">
                        {cap.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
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
            4. FINAL DOWNLOAD CTA BANNER
            ==================================================================== */}
        <section className="py-20 relative overflow-hidden bg-gradient-to-r from-[#6c68dd] to-[#4e4ab8] text-white">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
            <span className="text-xs font-black uppercase tracking-widest text-[#4ade80] bg-white/10 px-4 py-1.5 rounded-full inline-block border border-white/15">
              Available Now on Google Play
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Start Your Recovery Journey Today with PhysioPhy
            </h2>
            <p className="text-base text-[#dcdaff] max-w-xl mx-auto leading-relaxed">
              Book doorstep home visits, schedule clinic robotic sessions in Nagpur, or consult via video from anywhere.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-2xl text-sm font-black bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-lg transition-all flex items-center gap-2.5"
              >
                <FaGooglePlay size={20} />
                <span>Download the App</span>
              </a>
              <Link
                href="/#bookappointment"
                className="px-8 py-4 rounded-2xl text-sm font-black bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
