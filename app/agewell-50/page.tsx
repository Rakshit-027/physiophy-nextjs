import React from "react";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer/Footer";
import AgeWellNavbar from "./AgeWellNavbar";
import AgeWellGrid from "./AgeWellGrid";
import { ColdEmailCrowdHero } from "@/components/ui/cold-email-crowd-hero";
import {
  AboutAgeWellSection,
  AgeWellBookingSection,
  AgeWellExpertsSection,
  AgeWellStoriesSection,
  CareFocusSection,
} from "./AgeWellSections";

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
    <div className="min-h-screen bg-[#FAF7F0] text-[#303D35] flex flex-col">
      <AgeWellNavbar />

      <main className="w-full flex-1">
        {/* 1. Interactive Senior Crowd Hero for AgeWell 50+ */}
        <ColdEmailCrowdHero />

        {/* 2. About AgeWell 50+ (White) */}
        <AboutAgeWellSection />

        {/* 3. Physiotherapy for Older Adults — All 9 Care Pillars (Warm Cream) */}
        <section id="programs" className="w-full bg-[#FAF7F0] py-20 sm:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 border-b border-[#E3DCC9] pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718B72] mb-2">
                  Physiotherapy for Older Adults
                </p>
                <h2 className="font-lora text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#294D3A]">
                  Nine Pillars of{" "}
                  <span className="italic font-normal text-[#718B72]">
                    Healthy Ageing
                  </span>
                </h2>
              </div>
              <p className="text-[16px] text-[#4A594F] max-w-md leading-relaxed">
                Select any pillar to explore its guided carousel of treatments,
                mobility exercises, and everyday independence support.
              </p>
            </div>
          </div>

          <AgeWellGrid />
        </section>

        {/* 4. Mobility, Joint Care, Strength & Fall Prevention (Light Sage) */}
        <CareFocusSection />

        {/* 5. Expert Physiotherapists (White) */}
        <AgeWellExpertsSection />

        {/* 6. Patient Stories & Testimonials (Soft Beige) */}
        <AgeWellStoriesSection />

        {/* 7. Appointment Booking (Warm Cream + Forest Green) */}
        <AgeWellBookingSection />
      </main>

      <Footer />
    </div>
  );
}
