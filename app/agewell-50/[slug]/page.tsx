import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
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
    <div className="min-h-screen bg-transparent text-[#18221e] flex flex-col">
      <main className="w-full flex-1 pt-24 sm:pt-28 pb-16 sm:pb-20">
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4f5954] mb-8 flex-wrap"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#144a35] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8c9490]" />
            <Link
              href="/agewell-50"
              className="hover:text-[#144a35] transition-colors"
            >
              AgeWell 50+
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8c9490]" />
            <span className="text-[#144a35] font-medium">
              {category.shortTitle}
            </span>
          </nav>

          {/* Two-column Hero with InkBlotCarousel on the right */}
          <AgeWellCarousel category={category} />

          {/* Previous / All / Next with seamless liquid glass wave wipe */}
          <AgeWellLiquidNav prev={prevCategory} next={nextCategory} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
