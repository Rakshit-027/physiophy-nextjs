import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ChevronRight, Home, Phone } from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import HerHealthExperience from "./HerHealthExperience";

export const metadata: Metadata = {
  title: "Herr Health — Women's Physiotherapy & Wellness | PhysioPhy Nagpur",
  description:
    "Explore PhysioPhy's comprehensive Herr Health vertical in Nagpur: hormonal & reproductive health, antenatal & postpartum recovery, pelvic floor therapy, menopause care, bone health, and 15 personalised programs.",
  keywords: [
    "Herr Health PhysioPhy",
    "women's health physiotherapy Nagpur",
    "postpartum rehabilitation Nagpur",
    "pelvic floor physiotherapy Nagpur",
    "antenatal exercise Nagpur",
    "PCOS physiotherapy Nagpur",
    "menopause care Nagpur",
  ],
  alternates: {
    canonical: "https://www.physiophy.com/herr-health",
  },
};

export default function HerHealthPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#18221e] flex flex-col">
      <main className="w-full flex-1 pt-24 sm:pt-28 pb-20">
        {/* Minimal Editorial Top Header */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#6b736e] mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#144a35] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#a8a299]" />
            <span className="text-[#144a35] font-medium">Herr Health</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#144a35]/15 pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#144a35] mb-2">
                PhysioPhy Presents
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#144a35]">
                HERR HEALTH – Our Services
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#3f4a45] max-w-md leading-relaxed">
              Dedicated women&apos;s physiotherapy, recovery, and lifelong
              wellness across every phase — tap any vertical to explore its
              services carousel.
            </p>
          </div>
        </section>

        {/* Original 3-Column Editorial Square Grid */}
        <HerHealthExperience />

        {/* Calm Editorial CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl bg-[#144a35] text-white px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200 mb-2">
                Personalised Women&apos;s Physiotherapy
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Not sure which Herr Health program is right for you?
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 mt-2 max-w-xl">
                Speak privately with our women&apos;s health physiotherapists at
                our Dhantoli or Kharbi clinic in Nagpur.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#144a35] text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <a
                href="tel:+919970127614"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/35 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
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
