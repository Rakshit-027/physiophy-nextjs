import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  MapPin,
  Clock,
  Star,
  Sparkles,
  Building2,
  Activity,
  Award,
  Users,
} from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import {
  getSpecialityBySlug,
  clinicalSpecialitiesData,
} from "@/app/components/SolutionsShowcase/careData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const speciality = getSpecialityBySlug(slug);

  if (!speciality) {
    return { title: "Speciality Not Found | PhysioPhy Nagpur" };
  }

  return {
    title: `${speciality.title} in Nagpur | Conditions & Treatments | PhysioPhy`,
    description: `Comprehensive ${speciality.title} in Nagpur at PhysioPhy. Specialized 1-on-1 therapies, advanced rehabilitation protocols, and in-clinic or home visits.`,
    keywords: [
      `${speciality.title} Nagpur`,
      `${speciality.category}`,
      `best physiotherapist in Nagpur`,
      `neuro physiotherapy Nagpur`,
      `pediatric physiotherapy Nagpur`,
      `spine rehabilitation Nagpur`,
      `physiotherapy clinic Dhantoli Kharbi`,
    ],
    openGraph: {
      title: `${speciality.title} in Nagpur | PhysioPhy`,
      description: speciality.description,
      type: "website",
    },
    alternates: {
      canonical: `https://www.physiophy.com/specialities/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return clinicalSpecialitiesData.map((s) => ({ slug: s.id }));
}

export default async function SpecialityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const speciality = getSpecialityBySlug(slug);

  if (!speciality) {
    notFound();
  }

  const Icon = speciality.icon;
  const otherSpecialities = clinicalSpecialitiesData.filter((s) => s.id !== slug);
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
    ],
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-gray-900 flex flex-col selection:bg-emerald-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="w-full flex-1">
        {/* ====================================================================
            1. HERO SECTION — Elegant PhysioPhy Theme (Green & Light Gray)
            ==================================================================== */}
        <section className="relative pt-28 sm:pt-32 pb-16 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#f0fbf4] via-[#f8faf9] to-[#fafbfc] border-b border-gray-100">
          {/* Subtle Ambient Decorative Glows */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: speciality.accentColor || "#22c55e" }}
          />
          <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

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
              <Link
                href="/"
                className="hover:text-[#22c55e] flex items-center gap-1 transition-colors font-medium text-gray-600"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <Link
                href="/specialities"
                className="hover:text-[#22c55e] transition-colors font-medium text-gray-600"
              >
                Specialities
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200/60">
                {speciality.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Heading & Info */}
              <div className="lg:col-span-7 space-y-6">
                {/* Category Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white border border-emerald-200 shadow-xs text-emerald-800">
                  <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                  {speciality.category}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.12]">
                  {speciality.title}{" "}
                  <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#15803d]">
                    in Nagpur
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl font-normal">
                  {speciality.longDescription || speciality.description}
                </p>

                {/* Key Clinic Stats Badges */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-white border border-gray-200/70 shadow-xs text-left">
                    <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                      <Stethoscope className="w-4 h-4" />
                      <span className="text-base sm:text-lg font-black text-gray-900">
                        {speciality.conditions.length}+
                      </span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-gray-500 font-medium leading-tight block">
                      Conditions Treated
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-gray-200/70 shadow-xs text-left">
                    <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-base sm:text-lg font-black text-gray-900">
                        1-on-1
                      </span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-gray-500 font-medium leading-tight block">
                      Doctor-Led Care
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white border border-gray-200/70 shadow-xs text-left">
                    <div className="flex items-center gap-1.5 text-emerald-600 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-base sm:text-lg font-black text-gray-900">
                        2 Clinics
                      </span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-gray-500 font-medium leading-tight block">
                      Dhantoli & Kharbi
                    </span>
                  </div>
                </div>

                {/* CTA Action Buttons */}
                <div className="flex flex-wrap gap-3.5 pt-2">
                  <Link
                    href="/pages/Bookappoitment"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] shadow-md hover:shadow-emerald-500/25 transition-all duration-200 active:scale-[0.98]"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Consultation
                  </Link>

                  <a
                    href="tel:+919970127614"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-xs transition-all duration-200 active:scale-[0.98]"
                  >
                    <Phone className="w-4 h-4 text-[#22c55e]" />
                    <span>+91 99701 27614</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative h-80 sm:h-[420px] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-gray-100 group">
                  <Image
                    src={
                      speciality.heroImage ||
                      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
                    }
                    alt={`${speciality.title} at PhysioPhy Nagpur`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                  {/* Subtle Gradient Shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/20 to-transparent" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white backdrop-blur-md bg-black/40 border border-white/20">
                      <Sparkles className="w-3.5 h-3.5 text-[#4ade80]" />
                      {speciality.badge || "Clinical Excellence"}
                    </span>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Verified Clinical Team
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-100 leading-snug">
                      Personalized 1-on-1 rehabilitation guided by senior neuro & orthopedic physiotherapists.
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between text-xs text-gray-300">
                      <span>Dhantoli & Kharbi Clinics</span>
                      <span className="text-[#4ade80] font-semibold">Home Visits Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. CLINICAL ADVANTAGES / WHY PHYSIOPHY
            ==================================================================== */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#f8faf9] border border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Activity className="w-6 h-6 text-[#16a34a]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">
                    Advanced Rehabilitation Modalities
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Electrotherapy, dry needling, cupping therapy, robotic gait training, and personalized exercises.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#f8faf9] border border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Award className="w-6 h-6 text-[#16a34a]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">
                    Evidence-Based Recovery Protocols
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Clinically tested milestone-driven rehabilitation tailored to your specific biomechanical needs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#f8faf9] border border-gray-100 hover:border-emerald-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <Building2 className="w-6 h-6 text-[#16a34a]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-1">
                    Clinic & Doorstep Home Care
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Receive expert treatment at our Nagpur centers or in the comfort of your own home.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. ALL CONDITIONS GRID (Clean Cards Matching Website Aesthetic)
            ==================================================================== */}
        <section className="py-16 sm:py-20 bg-[#fafbfc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-4 py-1.5 rounded-full inline-block mb-3 shadow-2xs">
                Clinical Conditions Treated
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Conditions Treated Under{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#16a34a] to-[#22c55e]">
                  {speciality.title}
                </span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-[#22c55e] to-[#4ade80] rounded-full mx-auto my-4" />
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Explore in-depth causes, symptoms, and PhysioPhy&apos;s specialized recovery protocols for each condition below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {speciality.conditions.map((condition) => (
                <div
                  key={condition.slug}
                  className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Top Color Accent Stripe */}
                  <div
                    className="h-1 w-full bg-gradient-to-r from-[#22c55e] to-[#4ade80]"
                  />

                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Top Badge & Verified Check */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/60">
                          {speciality.badge || "Rehabilitation"}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-[#22c55e]" />
                      </div>

                      <h3 className="text-xl font-extrabold text-gray-900 mb-2.5 group-hover:text-emerald-600 transition-colors duration-200 leading-snug">
                        {condition.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5 font-normal">
                        {condition.desc}
                      </p>

                      {/* Symptoms Preview */}
                      {condition.symptoms && condition.symptoms.length > 0 && (
                        <div className="pt-4 border-t border-gray-100 mb-5">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
                            Common Symptoms Treated:
                          </span>
                          <div className="space-y-1.5">
                            {condition.symptoms.slice(0, 3).map((sym, i) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{sym}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/specialities/${speciality.id}/${condition.slug}`}
                      className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50/80 hover:bg-[#22c55e] hover:text-white border border-emerald-200/60 transition-all duration-200 group/btn"
                    >
                      <span>Explore Treatment & Protocol</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. CARE MODES: CLINIC VS HOME VISITS
            ==================================================================== */}
        <section className="py-14 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full inline-block mb-2">
                Flexible Care Delivery
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Choose Where You Receive Care
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="p-6 rounded-2xl bg-[#fafbfc] border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-4">
                    <Building2 className="w-6 h-6 text-[#16a34a]" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    In-Clinic Rehabilitation
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    Fully equipped recovery suites at Dhantoli & Kharbi with modern robotic modalities, electrotherapy, and specialized therapy spaces.
                  </p>
                </div>
                <Link
                  href="/pages/Bookappoitment"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                >
                  <span>Book Clinic Visit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-[#fafbfc] border border-gray-200/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-4">
                    <Home className="w-6 h-6 text-[#16a34a]" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    Doorstep Home Visits
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    Senior physiotherapists bring professional therapy equipment directly to your home across Nagpur for elderly and post-op care.
                  </p>
                </div>
                <Link
                  href="/home-visit-physiotherapy-nagpur"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                >
                  <span>Explore Home Visits</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. EXPLORE OTHER SPECIALITIES
            ==================================================================== */}
        <section className="py-14 bg-[#fafbfc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                Explore Other Clinical Specialities
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Comprehensive physical rehabilitation across all musculoskeletal and neurological domains.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {otherSpecialities.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <Link
                    key={other.id}
                    href={`/specialities/${other.id}`}
                    className="p-5 rounded-2xl bg-white hover:bg-emerald-50/50 border border-gray-200/80 hover:border-emerald-300 transition-all duration-200 text-center group hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div
                      className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-3 border border-emerald-100 group-hover:scale-110 group-hover:bg-[#22c55e] transition-all duration-200"
                    >
                      <OtherIcon className="w-5 h-5 text-emerald-700 group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-xs font-bold text-gray-800 group-hover:text-emerald-700 block leading-snug">
                      {other.title}
                    </span>
                    <span className="text-[10px] text-gray-400 mt-1 block font-medium">
                      {other.conditions.length} conditions treated
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. BOOKING BANNER (Signature PhysioPhy Dark/Green Theme)
            ==================================================================== */}
        <section id="book-appointment" className="py-16 sm:py-20 relative overflow-hidden bg-gradient-to-r from-[#0f172a] via-[#111827] to-[#0f172a] text-white">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-4xl mx-auto px-4 text-center space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#22c55e] bg-emerald-950/60 px-4 py-1.5 rounded-full inline-block border border-emerald-500/30">
              Immediate Consultations Available
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-snug">
              Begin Your Recovery Journey
              <br />
              <span className="text-[#4ade80]">with PhysioPhy {speciality.title}</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed font-normal">
              Whether you need advanced robotic in-clinic therapy at Dhantoli & Kharbi or doorstep home visits, our senior therapists are ready to help you recover.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5 pt-2">
              <Link
                href="/pages/Bookappoitment"
                className="px-7 py-3.5 rounded-xl text-sm font-bold bg-[#22c55e] hover:bg-[#16a34a] text-white shadow-lg hover:shadow-emerald-500/25 transition-all duration-200 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation Online
              </Link>
              <a
                href="tel:+919970127614"
                className="px-7 py-3.5 rounded-xl text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 flex items-center gap-2 backdrop-blur-xs"
              >
                <Phone className="w-4 h-4 text-[#4ade80]" />
                Call Clinic Directly
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
