import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import AgeWellNavbar from "../AgeWellNavbar";
import {
  AGEWELL_CATEGORIES,
  getAgeWellBySlug,
  getAgeWellSlugs,
} from "../ageWellData";
import AgeWellCarousel from "../AgeWellCarousel";
import AgeWellLiquidNav from "../AgeWellLiquidNav";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAgeWellSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getAgeWellBySlug(slug);

  if (!category) {
    return { title: "AgeWell 50+ | PhysioPhy Nagpur" };
  }

  return {
    title: `${category.title} | AgeWell 50+ | PhysioPhy Nagpur`,
    description: `${category.tagline} ${category.summary}`,
    alternates: {
      canonical: `https://www.physiophy.com/agewell-50/${slug}`,
    },
  };
}

export default async function AgeWellCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getAgeWellBySlug(slug);

  if (!category) {
    notFound();
  }

  const currentIdx = AGEWELL_CATEGORIES.findIndex((c) => c.slug === slug);
  const prevCategory =
    currentIdx > 0
      ? AGEWELL_CATEGORIES[currentIdx - 1]
      : AGEWELL_CATEGORIES[AGEWELL_CATEGORIES.length - 1];
  const nextCategory =
    currentIdx < AGEWELL_CATEGORIES.length - 1
      ? AGEWELL_CATEGORIES[currentIdx + 1]
      : AGEWELL_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#303D35] flex flex-col">
      <AgeWellNavbar />

      <main className="w-full flex-1 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm text-[#546458] mb-8 flex-wrap"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#294D3A] transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-4 h-4 text-[#9AA69B]" />
            <Link
              href="/agewell-50"
              className="hover:text-[#294D3A] transition-colors"
            >
              AgeWell 50+
            </Link>
            <ChevronRight className="w-4 h-4 text-[#9AA69B]" />
            <span className="text-[#294D3A] font-semibold">
              {category.shortTitle}
            </span>
          </nav>

          {/* Two-column Hero with InkBlotCarousel on the right */}
          <AgeWellCarousel category={category} />

          {/* Previous / All / Next with seamless warm liquid glass wave wipe */}
          <AgeWellLiquidNav prev={prevCategory} next={nextCategory} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
