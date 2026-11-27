"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Home as HomeIcon,
  ArrowRight,
  Info,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa6";
import styles from "./HomeVisitSection.module.css";

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.physiophy";

const revealDelay = (ms: number) =>
  ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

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
              <div className="p-2.5 rounded-2xl bg-[#f0f0ff] border border-[#dcdaff]/60 inline-block">
                <Image
                  src="/physiophy-app-qr.png"
                  alt="Scan to Download PhysioPhy App"
                  width={140}
                  height={140}
                  className="w-[136px] h-[136px] object-contain mx-auto mix-blend-multiply"
                />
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

    </div>
  );
}
