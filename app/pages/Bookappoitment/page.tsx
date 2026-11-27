"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Phone, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function BookAppointmentSection() {
  return (
    <section
      id="bookappoitment"
      className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-8"
      aria-label="Begin Your Recovery Journey"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="relative rounded-3xl p-8 sm:p-12 bg-white/92 backdrop-blur-md text-gray-900 shadow-[0_22px_55px_-14px_rgba(108,104,221,0.22)] border border-[#dcdaff] overflow-hidden text-center"
          data-reveal="scale"
        >
          {/* Top brand gradient bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#6c68dd] via-[#8b5cf6] to-[#22c55e]" />

          {/* Soft ambient glow accents */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#6c68dd]/12 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#22c55e]/12 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f0ff] border border-[#dcdaff] text-xs font-bold uppercase tracking-wider text-[#6c68dd]">
              <Sparkles className="w-3.5 h-3.5 text-[#6c68dd]" />
              <span>1-on-1 Specialist Evaluation · Nagpur</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              Begin Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] to-[#22c55e]">
                Recovery Journey Today
              </span>
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Let our experienced team guide you through personalized in-clinic,
              robotic, or doorstep home-visit rehabilitation.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-md shadow-emerald-500/25 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Calendar className="w-4 h-4" />
                <span>Make a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:+919970127614"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#6c68dd] bg-[#f0f0ff] hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] shadow-xs hover:-translate-y-0.5 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 99701 27614</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
                Dhantoli &amp; Kharbi Clinics
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
                Doorstep Home Visits
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
                4.9/5 Patient Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
