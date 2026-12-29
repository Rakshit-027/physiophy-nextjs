import React from "react";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer/Footer";
import Brusha from "@/components/ui/brusha-illustration-studio-hero";
import HerHealthExperience from "./HerHealthExperience";
import {
  BookingSection,
  ConditionsWeTreatSection,
  ExpertsSection,
  TestimonialsSection,
  WhyChooseHerrHealthSection,
} from "./HerHealthSections";

export const metadata: Metadata = {
  title: "Herr Health by PhysioPhy — Women's Physiotherapy & Wellness | Nagpur",
  description:
    "Explore PhysioPhy's dedicated Herr Health vertical in Nagpur: hormonal & reproductive health, antenatal & postpartum recovery, pelvic floor therapy, menopause care, bone health, and 15 personalised programs.",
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
    <div className="min-h-screen bg-[#F8F6F1] text-[#121212] flex flex-col">
      <main className="w-full flex-1">
        {/* 1. Brusha Illustrated Hero adapted for Herr Health by PhysioPhy */}
        <Brusha
          brand="Herr Health"
          brandSubtitle="by PhysioPhy"
          girl={{
            src: "/assets/herr-health-hero-woman.png",
            hoverSrc: "",
            alt: "Smiling young Indian woman sitting peacefully on a stone representing Herr Health wellness care",
            width: 570,
            height: 796,
          }}
          navLinks={[
            { label: "Services", href: "#services" },
            { label: "Conditions", href: "#conditions" },
            { label: "Why Us", href: "#why-us" },
            { label: "Experts", href: "#experts" },
            { label: "Stories", href: "#stories" },
          ]}
          copy={{
            headline: ["Care designed", "for every woman"],
            description: [
              "From hormonal balance, pregnancy, and postpartum recovery to pelvic floor",
              "rehabilitation, menopause wellness, and active ageing — private,",
              "evidence-based women's physiotherapy by PhysioPhy in Nagpur.",
            ],
            navCta: { label: "Book Consultation", href: "#book" },
            primaryCta: { label: "Explore 15 Verticals", href: "#services" },
            secondaryCta: {
              label: "Call +91 99701 27614",
              href: "tel:+919970127614",
            },
          }}
        />

        {/* 2. Services & Treatments — All 15 Herr Health Verticals */}
        <section id="services" className="w-full bg-[#F8F6F1] py-20 sm:py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 border-b border-[#E4DDD0] pb-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D24B3E] mb-2">
                  Services &amp; Treatments
                </p>
                <h2 className="font-hh-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold uppercase tracking-[-0.02em] text-[#121212]">
                  15 Specialised{" "}
                  <span className="text-[#D24B3E]">Care Verticals</span>
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4A4A48] max-w-md leading-relaxed">
                Dedicated women&apos;s physiotherapy, recovery, and lifelong
                wellness across every phase — tap any vertical to explore its
                interactive services carousel.
              </p>
            </div>
          </div>

          <HerHealthExperience />
        </section>

        {/* 3. Conditions We Treat (White) */}
        <ConditionsWeTreatSection />

        {/* 4. Why Choose Herr Health (Warm Ink Charcoal) */}
        <WhyChooseHerrHealthSection />

        {/* 5. Expert Physiotherapists (Warm Paper Cream) */}
        <ExpertsSection />

        {/* 6. Patient Testimonials (Meadow Forest Green) */}
        <TestimonialsSection />

        {/* 7. Appointment Booking Section (White + Ink/Coral Panel) */}
        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}
