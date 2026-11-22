"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Cpu,
  Glasses,
  BrainCircuit,
  HandHeart,
  Sparkles,
  Trophy,
  Play,
  Pause,
  Volume2,
  VolumeX,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const pillars = [
  {
    id: "robotic-setup",
    badge: "1st in Central India",
    title: "Robotic Setup",
    subtitle: "Precision Gait & Motor Exoskeletons",
    desc: "Motorized robotic gait training and dynamic body-weight support systems that enable neurological and post-surgical patients to take thousands of precise, repetitive steps in a safe, fatigue-free environment.",
    icon: Cpu,
    accentColor: "#6c68dd",
    lightBg: "from-[#f0f0ff] to-white",
    borderColor: "#dcdaff",
    metrics: ["1,000+ Assisted Steps / Session", "Zero-Fall Gravity Compensation", "Automated Pelvic & Hip Alignment"],
  },
  {
    id: "virtual-reality",
    badge: "Neuro-Immersion",
    title: "Virtual Reality (VR)",
    subtitle: "Gamified Sensorimotor Neuroplasticity",
    desc: "Clinically engineered 3D virtual environments and sensory feedback that stimulate brain rewiring, accelerate limb recovery after stroke, and turn repetitive motor rehabilitation into highly engaging tasks.",
    icon: Glasses,
    accentColor: "#0284c7",
    lightBg: "from-sky-50 to-white",
    borderColor: "#bae6fd",
    metrics: ["Neural Pathway Stimulation", "Real-Time Visual Biofeedback", "Proprioception & Balance Mastery"],
  },
  {
    id: "artificial-intelligence",
    badge: "Smart Analytics",
    title: "Artificial Intelligence",
    subtitle: "Biomechanical Motion Tracking & AI",
    desc: "Computer vision and AI motion-capture algorithms that continuously measure joint angles, detect micro-compensations in real-time, and adapt resistance curves to each patient's exact progress rate.",
    icon: BrainCircuit,
    accentColor: "#22c55e",
    lightBg: "from-emerald-50 to-white",
    borderColor: "#bbf7d0",
    metrics: ["Millimeter Joint Angle Tracking", "Dynamic Recovery Curve Modeling", "Asymmetry & Muscle Imbalance Alerts"],
  },
  {
    id: "manual-therapy",
    badge: "Human Clinical Touch",
    title: "Manual Therapy",
    subtitle: "Evidence-Based Hands-On Care",
    desc: "High-tech robotic precision seamlessly combined with compassionate human hands. Our certified senior therapists provide skilled joint mobilizations, soft-tissue release, and neuromuscular re-education.",
    icon: HandHeart,
    accentColor: "#d97706",
    lightBg: "from-amber-50 to-white",
    borderColor: "#fde68a",
    metrics: ["1-on-1 Certified Specialist Touch", "Deep Myofascial & Joint Mobilization", "Holistic Kinetic Chain Balance"],
  },
];

export default function RoboticShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section
      id="robotic-physiotherapy"
      ref={containerRef}
      className="w-full py-14 sm:py-20 relative bg-inherit font-sans text-gray-900"
      aria-labelledby="robotic-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14 sm:space-y-16">
        
        {/* ====================================================================
            1. HEADER WITH "1ST IN CENTRAL INDIA" TROPHY BADGE
            ==================================================================== */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          {/* Shimmering Landmark Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-gradient-to-r from-amber-50 via-white to-amber-50 border-2 border-amber-300 shadow-md text-amber-900 text-xs sm:text-sm font-black uppercase tracking-wider"
          >
            <Trophy className="w-4 h-4 text-amber-500 fill-amber-400 animate-bounce" />
            <span>1st in Central India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-emerald-700 font-bold">Robotic Physiotherapy</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            id="robotic-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]"
          >
            Next-Gen{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] via-[#818cf8] to-[#22c55e]">
              Robotic Physiotherapy
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            PhysioPhy brings Central India its first integrated neuro-rehabilitation ecosystem combining <strong>Robotic Setup</strong>, <strong>Virtual Reality</strong>, and <strong>Artificial Intelligence</strong> with expert <strong>Manual Therapy</strong>.
          </motion.p>
        </div>

        {/* ====================================================================
            2. VIDEO SPOTLIGHT & CLINIC FOOTAGE
            ==================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-2 border-[#dcdaff] bg-black/90 group"
        >
          {/* Top Video Overlay Bar */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>Live In-Clinic Robotic Setup · Nagpur</span>
            </div>
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* HTML5 Video */}
          <div className="relative aspect-video sm:aspect-[21/9] w-full max-h-[500px] flex items-center justify-center bg-black">
            <video
              ref={videoRef}
              src="/videos/robotic-physiotherapy.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            {/* Subtle bottom gradient for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
          </div>

          {/* Bottom Video Banner */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-white pointer-events-none">
            <div>
              <p className="text-sm sm:text-base font-extrabold tracking-tight">
                Robotics · Virtual Reality · Artificial Intelligence · Manual Therapy
              </p>
              <p className="text-xs text-gray-300">
                Pioneering evidence-based accelerated recovery for Stroke, Spinal Cord &amp; Orthopaedic conditions.
              </p>
            </div>
            <Link
              href="#bookappoitment"
              className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-md transition-all duration-200 self-start sm:self-auto shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Robotic Rehab</span>
            </Link>
          </div>
        </motion.div>

        {/* ====================================================================
            3. THE 4 PILLARS GRID
            ==================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white/85 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5 opacity-90 transition-all duration-300 group-hover:h-2"
                  style={{ backgroundColor: pillar.accentColor }}
                />

                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between gap-2 mb-5">
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110"
                      style={{
                        width: "52px",
                        height: "52px",
                        backgroundColor: `${pillar.accentColor}15`,
                        color: pillar.accentColor,
                        border: `1px solid ${pillar.accentColor}30`,
                      }}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <span
                      className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: `${pillar.accentColor}12`,
                        color: pillar.accentColor,
                        border: `1px solid ${pillar.accentColor}30`,
                      }}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-extrabold text-gray-900 mb-1 group-hover:text-[#6c68dd] transition-colors duration-200">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-bold text-[#6c68dd] mb-3 uppercase tracking-wide">
                    {pillar.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                    {pillar.desc}
                  </p>

                  {/* Highlights Checklist */}
                  <div className="p-3.5 rounded-2xl bg-gray-50/80 border border-gray-100 space-y-1.5 mb-5">
                    {pillar.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                        <span className="font-medium truncate">{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="pt-2 border-t border-gray-100">
                  <Link
                    href="#bookappoitment"
                    className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#6c68dd] bg-[#f0f0ff] hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] transition-all duration-200 group/btn"
                  >
                    <span>Inquire for {pillar.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#6c68dd] to-[#4e4ab8] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-[#4ade80] block">
              Experience Central India&apos;s Most Advanced Rehab Setup
            </span>
            <h4 className="text-xl sm:text-2xl font-extrabold">
              Accelerate Recovery with 1st-in-Central-India Robotic Technology
            </h4>
            <p className="text-xs sm:text-sm text-[#dcdaff] max-w-xl">
              Available at our Nagpur flagship clinic. Speak with our clinical specialists to evaluate whether robotic rehabilitation is right for your condition.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="#bookappoitment"
              className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-md transition-all duration-200"
            >
              Book Evaluation
            </Link>
            <a
              href="tel:+919970127614"
              className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-xs transition-all duration-200"
            >
              Call Clinic
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
