import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ChevronRight, Home, Phone } from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import AgeWellGrid from "./AgeWellGrid";

export const metadata: Metadata = {
  title: "AgeWell 50+ — Senior Mobility & Active Ageing | PhysioPhy Nagpur",
  description:
    "PhysioPhy AgeWell 50+ in Nagpur: joint & arthritis care, muscle strength, fall prevention, spine & posture care, osteoporosis rehab, functional independence, cardiac/pulmonary stamina, neuro rehab, and healthy ageing.",
  keywords: [
    "AgeWell 50+ PhysioPhy",
    "senior physiotherapy Nagpur",
    "fall prevention elderly Nagpur",
    "arthritis physiotherapy Nagpur",
    "osteoporosis rehabilitation Nagpur",
    "geriatric physiotherapy Nagpur",
  ],
  alternates: {
    canonical: "https://www.physiophy.com/agewell-50",
  },
};

export default function AgeWellPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#18221e] flex flex-col">
      <main className="w-full flex-1 pt-24 sm:pt-28 pb-20">
        {/* Minimal Editorial Header */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4f5954] mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#144a35] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8c9490]" />
            <span className="text-[#144a35] font-medium">AgeWell 50+</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#144a35]/15 pb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#144a35] mb-2">
                PhysioPhy Presents
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#144a35]">
                AGEWELL 50+ – Our Services
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#3f4a45] max-w-md leading-relaxed">
              Strength, balance, mobility, and dignified independence after 50 —
              tap any pillar to explore its services carousel.
            </p>
          </div>
        </section>

        {/* Symmetrical 3x3 Editorial Grid */}
        <AgeWellGrid />

        {/* Calm Editorial CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl bg-[#144a35] text-white px-7 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200 mb-2">
                Active Ageing Physiotherapy
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Helping you and your parents stay strong &amp; independent.
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 mt-2 max-w-xl">
                Book an in-clinic or home-visit AgeWell 50+ assessment at our
                Dhantoli or Kharbi clinic in Nagpur.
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
