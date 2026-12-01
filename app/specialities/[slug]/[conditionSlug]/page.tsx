import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Phone,
  ShieldCheck,
  Stethoscope,
  ChevronRight,
  Home,
  Clock,
  Activity,
  HeartPulse,
  HelpCircle,
  MapPin,
  Star,
  Sparkles,
} from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import {
  getConditionBySlug,
  clinicalSpecialitiesData,
} from "@/app/components/SolutionsShowcase/careData";

interface PageProps {
  params: Promise<{ slug: string; conditionSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, conditionSlug } = await params;
  const match = getConditionBySlug(slug, conditionSlug);

  if (!match) {
    return { title: "Condition Not Found | PhysioPhy Nagpur" };
  }

  const { speciality, condition } = match;

  return {
    title: `${condition.name} Treatment in Nagpur | ${speciality.title} | PhysioPhy`,
    description: `Specialized physiotherapy treatment for ${condition.name} in Nagpur at PhysioPhy. Learn about symptoms, causes, recovery protocols, and schedule a consultation today.`,
    keywords: [
      `${condition.name} treatment Nagpur`,
      `${condition.name} physiotherapy`,
      `${speciality.title} Nagpur`,
      `best physiotherapist for ${condition.name}`,
      `rehabilitation clinic in Nagpur`,
    ],
    openGraph: {
      title: `${condition.name} Treatment in Nagpur | PhysioPhy`,
      description: condition.desc,
      type: "website",
    },
    alternates: {
      canonical: `https://www.physiophy.com/specialities/${slug}/${conditionSlug}`,
    },
  };
}

export async function generateStaticParams() {
  const params: { slug: string; conditionSlug: string }[] = [];
  clinicalSpecialitiesData.forEach((spec) => {
    spec.conditions.forEach((cond) => {
      params.push({ slug: spec.id, conditionSlug: cond.slug });
    });
  });
  return params;
}

export default async function ConditionDetailPage({ params }: PageProps) {
  const { slug, conditionSlug } = await params;
  const match = getConditionBySlug(slug, conditionSlug);

  if (!match) {
    notFound();
  }

  const { speciality, condition } = match;
  const relatedConditions = speciality.conditions.filter((c) => c.slug !== conditionSlug);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.physiophy.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Specialities",
        item: "https://www.physiophy.com/specialities",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: speciality.title,
        item: `https://www.physiophy.com/specialities/${slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: condition.name,
        item: `https://www.physiophy.com/specialities/${slug}/${conditionSlug}`,
      },
    ],
  };

  const faqEntries = [
    {
      question: `How does physiotherapy help with ${condition.name} in Nagpur?`,
      answer: condition.overview || condition.desc,
    },
    ...(condition.treatments && condition.treatments.length > 0
      ? [
          {
            question: `What physiotherapy treatments are used for ${condition.name} at PhysioPhy?`,
            answer: `At PhysioPhy Nagpur, our specialists use ${condition.treatments.join(", ")}.`,
          },
        ]
      : []),
    ...(condition.recoveryTimeline
      ? [
          {
            question: `What is the typical recovery timeline for ${condition.name}?`,
            answer: condition.recoveryTimeline,
          },
        ]
      : []),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-gray-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="w-full flex-1">
        {/* ====================================================================
            1. HERO SECTION — Clean PhysioPhy Brand Look
            ==================================================================== */}
        <section className="relative pt-28 sm:pt-32 pb-14 overflow-hidden bg-gradient-to-b from-[#f0fbf4] via-[#f8faf9] to-[#fafbfc] border-b border-gray-100">
          {/* Subtle Ambient Glow */}
          <div
            className="absolute -top-24 -right-16 w-96 h-96 rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ backgroundColor: speciality.accentColor || "#22c55e" }}
          />
          <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full blur-3xl opacity-10 bg-[#22c55e] pointer-events-none" />

          {/* Dot Grid Background */}
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #15803d 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Trail */}
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 mb-8 flex-wrap">
              <Link href="/" className="hover:text-[#22c55e] flex items-center gap-1 transition-colors font-medium text-gray-600">
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <Link href="/specialities" className="hover:text-[#22c55e] transition-colors font-medium text-gray-600">
                Specialities
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <Link href={`/specialities/${speciality.id}`} className="hover:text-[#22c55e] transition-colors font-medium text-gray-600">
                {speciality.title}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60">
                {condition.name}
              </span>
            </nav>

            {/* Hero Content */}
            <div className="max-w-4xl space-y-5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 shadow-2xs text-emerald-800">
                  {speciality.title}
                </span>
                <span className="text-xs font-semibold text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200/80 shadow-2xs">
                  Clinical Evidence Protocol
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.12]">
                {condition.name}
                <span className="block text-2xl sm:text-3xl md:text-4xl font-extrabold mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#15803d]">
                  Treatment &amp; Rehabilitation in Nagpur
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl font-normal">
                {condition.desc}
              </p>

              {/* Quick Info Badges */}
              <div className="flex flex-wrap gap-3 pt-1">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200/70 text-xs font-bold text-gray-800 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#22c55e]" />
                  <span>1-on-1 Specialist Care</span>
                </div>
                {condition.recoveryTimeline && (
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200/70 text-xs font-bold text-gray-800 shadow-2xs">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    <span>{condition.recoveryTimeline}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200/70 text-xs font-bold text-gray-800 shadow-2xs">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Dhantoli &amp; Kharbi Clinics + Home Visits</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href="/pages/Bookappoitment"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-md hover:shadow-emerald-500/25 transition-all duration-200"
                >
                  <Calendar className="w-4 h-4" />
                  Book Consultation for {condition.name}
                </Link>
                <a
                  href="tel:+919970127614"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-2xs transition-all duration-200"
                >
                  <Phone className="w-4 h-4 text-[#22c55e]" />
                  <span>Call: +91 99701 27614</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. MAIN CONTENT — Two column layout
            ==================================================================== */}
        <section className="py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              
              {/* ---- Left Content Column (8 cols) ---- */}
              <div className="lg:col-span-8 space-y-8">

                {/* Overview Card */}
                <div className="bg-white rounded-2xl p-7 sm:p-9 border border-gray-200/80 shadow-xs">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-emerald-700" />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900">
                      Understanding {condition.name}
                    </h2>
                  </div>
                  <p className="text-base text-gray-700 leading-relaxed font-normal">
                    {condition.overview || condition.desc}
                  </p>
                  {condition.whoItAffects && (
                    <div className="mt-5 p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/60">
                      <div className="flex items-start gap-2.5 text-sm text-gray-700">
                        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-gray-900 font-bold">Who it commonly affects: </strong>
                          {condition.whoItAffects}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Symptoms Card */}
                {condition.symptoms && condition.symptoms.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-9 border border-gray-200/80 shadow-xs">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center">
                        <HeartPulse className="w-5 h-5 text-rose-600" />
                      </div>
                      <h2 className="text-2xl font-black text-gray-900">
                        Common Symptoms &amp; Warning Signs
                      </h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">
                      Patients presenting with {condition.name} commonly report one or more of the following:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {condition.symptoms.map((symptom, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50/40 border border-rose-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-gray-800 leading-snug font-medium">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Causes Card */}
                {condition.causes && condition.causes.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-9 border border-gray-200/80 shadow-xs">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                        <HelpCircle className="w-5 h-5 text-amber-600" />
                      </div>
                      <h2 className="text-2xl font-black text-gray-900">
                        Underlying Causes &amp; Risk Factors
                      </h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">
                      Targeting root causes ensures long-term recovery without symptom recurrence:
                    </p>
                    <div className="space-y-3">
                      {condition.causes.map((cause, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3.5 p-3.5 rounded-xl bg-amber-50/40 border border-amber-100"
                        >
                          <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">{cause}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Treatment Protocols Card */}
                {condition.treatments && condition.treatments.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-9 border border-gray-200/80 shadow-xs">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                        <Stethoscope className="w-5 h-5 text-[#22c55e]" />
                      </div>
                      <h2 className="text-2xl font-black text-gray-900">
                        How PhysioPhy Treats {condition.name}
                      </h2>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">
                      Our personalized recovery plan integrates manual techniques, targeted exercises, and modern therapeutic equipment:
                    </p>
                    <div className="space-y-3">
                      {condition.treatments.map((treatment, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-start gap-3.5"
                        >
                          <div className="w-6 h-6 rounded-lg bg-[#22c55e] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 shadow-2xs">
                            {idx + 1}
                          </div>
                          <span className="text-xs sm:text-sm text-gray-800 font-medium leading-relaxed">
                            {treatment}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recovery Timeline Banner */}
                {condition.recoveryTimeline && (
                  <div className="rounded-2xl p-6 sm:p-7 bg-white border border-emerald-200 shadow-xs relative overflow-hidden">
                    <div className="flex items-start gap-4 relative">
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-emerald-700" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                          Expected Recovery Timeline
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                          {condition.recoveryTimeline}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* ---- Right Sidebar (4 cols) ---- */}
              <div className="lg:col-span-4 space-y-6">

                {/* Sticky Appointment Booking Box */}
                <div
                  id="book-consultation"
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-md sticky top-28 space-y-5"
                >
                  {/* Header */}
                  <div className="text-center pb-4 border-b border-gray-100">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-3">
                      <Calendar className="w-6 h-6 text-emerald-700" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 block mb-0.5">
                      Consultation Booking
                    </span>
                    <h3 className="text-xl font-black text-gray-900">
                      Schedule Your Session
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      In-Clinic (Dhantoli &amp; Kharbi) or Doorstep Home Visits
                    </p>
                  </div>

                  {/* Benefits checklist */}
                  <div className="space-y-2.5">
                    {[
                      "Evaluation by Senior Physiotherapists",
                      "Personalized Recovery Plan",
                      "2 Nagpur Clinics: Dhantoli & Kharbi",
                      "Home Visit Service Across Nagpur",
                    ].map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2.5 text-xs text-gray-700">
                        <div className="w-4 h-4 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e]" />
                        </div>
                        <span className="font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-2.5 pt-1">
                    <Link
                      href="/pages/Bookappoitment"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-md hover:shadow-emerald-500/25 transition-all duration-200"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Appointment Online
                    </Link>
                    <a
                      href="tel:+919970127614"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-gray-800 bg-[#f8faf9] hover:bg-gray-100 border border-gray-200 transition-all duration-200"
                    >
                      <Phone className="w-4 h-4 text-[#22c55e]" />
                      Call: +91 99701 27614
                    </a>
                  </div>

                  {/* Trust note */}
                  <div className="text-center pt-1">
                    <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400 font-medium">
                      <ShieldCheck className="w-3 h-3 text-[#22c55e]" />
                      Trusted by 2000+ patients in Nagpur
                    </div>
                  </div>
                </div>

                {/* Related Conditions */}
                {relatedConditions.length > 0 && (
                  <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                      Other {speciality.title} Conditions
                    </h4>
                    <div className="space-y-1.5">
                      {relatedConditions.slice(0, 6).map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/specialities/${speciality.id}/${rel.slug}`}
                          className="flex items-center justify-between p-2.5 rounded-xl hover:bg-emerald-50 text-xs font-semibold text-gray-700 hover:text-emerald-700 transition-colors border border-transparent hover:border-emerald-200 group"
                        >
                          <span className="line-clamp-1">{rel.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-emerald-600" />
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/specialities/${speciality.id}`}
                      className="mt-4 w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 pt-3 border-t border-gray-100"
                    >
                      View All {speciality.conditions.length} Conditions
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
