import React from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import {
  Calendar,
  Phone,
  CheckCircle2,
  ArrowRight,
  Star,
  MapPin,
  Sparkles,
} from "lucide-react";

export interface SeoCardItem {
  title: string;
  description: string;
  accentColor?: string;
}

export interface SeoDetailSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface SeoFactItem {
  label: string;
  value: string;
}

export interface SeoLandingProps {
  badge: string;
  title: string;
  highlightText?: string;
  subtitle: string;
  ratingText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  cardsHeading?: string;
  cardsSubheading?: string;
  cards: SeoCardItem[];
  detailSections?: SeoDetailSection[];
  quickFacts?: SeoFactItem[];
  ctaHeading?: string;
  ctaDescription?: string;
}

const ACCENT_PALETTE = ["#6c68dd", "#22c55e", "#0284c7", "#d97706", "#e11d48", "#6c68dd"];

export default function SeoLandingTemplate({
  badge,
  title,
  highlightText,
  subtitle,
  ratingText = "4.9/5 Patient Rating · 200+ Verified Reviews",
  primaryCtaLabel = "Book Appointment",
  primaryCtaHref = "/pages/Bookappoitment",
  secondaryCtaLabel = "Call +91 99701 27614",
  secondaryCtaHref = "tel:+919970127614",
  cardsHeading = "Why Choose PhysioPhy in Nagpur",
  cardsSubheading,
  cards,
  detailSections = [],
  quickFacts = [
    { label: "Clinics", value: "Dhantoli & Kharbi, Nagpur" },
    { label: "Home Visits", value: "Across All Nagpur Areas" },
    { label: "Session Duration", value: "45–60 Minutes (1-on-1)" },
    { label: "Availability", value: "Mon–Sat · Flexible Slots" },
  ],
  ctaHeading = "Ready to Start Your Pain-Free Recovery?",
  ctaDescription = "Book an in-clinic evaluation, robotic physiotherapy session, or doorstep home visit with our certified specialists in Nagpur.",
}: SeoLandingProps) {
  return (
    <div className="min-h-screen bg-inherit font-sans text-gray-900 flex flex-col">
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#dcdaff] shadow-xs mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#6c68dd]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#6c68dd]">
                {badge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-5 max-w-4xl mx-auto">
              {title}{" "}
              {highlightText && (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6c68dd] to-[#22c55e]">
                  {highlightText}
                </span>
              )}
            </h1>

            {ratingText && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50/95 border border-amber-200 text-amber-900 text-xs sm:text-sm font-bold mb-5 shadow-2xs">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span>{ratingText}</span>
              </div>
            )}

            <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                <Calendar className="w-4 h-4" />
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#6c68dd] bg-white/90 hover:bg-[#6c68dd] hover:text-white border border-[#dcdaff] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>{secondaryCtaLabel}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Highlights / Feature Cards Grid */}
        <section className="py-8 sm:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-3">
                {cardsHeading}
              </h2>
              {cardsSubheading && (
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {cardsSubheading}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cards.map((card, idx) => {
                const accent = card.accentColor || ACCENT_PALETTE[idx % ACCENT_PALETTE.length];
                return (
                  <div
                    key={idx}
                    className="relative bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-[#dcdaff]/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-1.5"
                      style={{ backgroundColor: accent }}
                    />
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 mt-1"
                      style={{
                        backgroundColor: `${accent}15`,
                        color: accent,
                        border: `1px solid ${accent}30`,
                      }}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clinical Details + Sidebar Quick Facts */}
        {detailSections.length > 0 && (
          <section className="py-8 sm:py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#dcdaff]/80 shadow-sm space-y-6">
                  {detailSections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-3">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                        {sec.heading}
                      </h2>
                      {sec.paragraphs?.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base text-gray-600 leading-relaxed">
                          {p}
                        </p>
                      ))}
                      {sec.bullets && (
                        <ul className="space-y-2 pt-1">
                          {sec.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5 text-sm text-gray-700">
                              <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <aside className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-[#dcdaff]/80 shadow-sm space-y-5">
                  <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#6c68dd]" />
                    <span>Clinic Quick Facts</span>
                  </h3>
                  <div className="space-y-3 divide-y divide-gray-100">
                    {quickFacts.map((fact, fIdx) => (
                      <div key={fIdx} className="pt-3 first:pt-0 flex flex-col gap-0.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          {fact.label}
                        </span>
                        <span className="text-sm font-semibold text-gray-800">
                          {fact.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={primaryCtaHref}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-sm hover:shadow-md transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{primaryCtaLabel}</span>
                  </Link>
                </aside>
              </div>
            </div>
          </section>
        )}

        {/* Bottom Call-to-Action Banner */}
        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#6c68dd] to-[#5550cc] text-white shadow-xl text-center space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                {ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
                {ctaDescription}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href={primaryCtaHref}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] shadow-md hover:shadow-lg transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{primaryCtaLabel}</span>
                </Link>
                <Link
                  href="/pages/Contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#6c68dd] bg-white hover:bg-gray-50 shadow-sm transition-all"
                >
                  <span>Contact Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
