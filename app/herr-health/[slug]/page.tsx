import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import Footer from "@/app/components/Footer/Footer";
import HerHealthNavbar from "../HerHealthNavbar";
import {
  HER_HEALTH_CATEGORIES,
  getHerHealthBySlug,
  getHerHealthSlugs,
} from "../herHealthData";
import CategoryInkCarousel from "../CategoryInkCarousel";
import HerHealthLiquidNav from "../HerHealthLiquidNav";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getHerHealthSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getHerHealthBySlug(slug);

  if (!category) {
    return { title: "Herr Health | PhysioPhy Nagpur" };
  }

  return {
    title: `${category.title} | Herr Health | PhysioPhy Nagpur`,
    description: category.summary,
    alternates: {
      canonical: `https://www.physiophy.com/herr-health/${slug}`,
    },
  };
}

export default async function HerHealthCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getHerHealthBySlug(slug);

  if (!category) {
    notFound();
  }

  const currentIdx = HER_HEALTH_CATEGORIES.findIndex((c) => c.slug === slug);
  const prevCategory =
    currentIdx > 0
      ? HER_HEALTH_CATEGORIES[currentIdx - 1]
      : HER_HEALTH_CATEGORIES[HER_HEALTH_CATEGORIES.length - 1];
  const nextCategory =
    currentIdx < HER_HEALTH_CATEGORIES.length - 1
      ? HER_HEALTH_CATEGORIES[currentIdx + 1]
      : HER_HEALTH_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#121212] flex flex-col">
      <HerHealthNavbar />

      <main className="w-full flex-1 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4A4A48] mb-8 flex-wrap"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#D24B3E] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9C968A]" />
            <Link
              href="/herr-health"
              className="hover:text-[#D24B3E] transition-colors"
            >
              Herr Health
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#9C968A]" />
            <span className="text-[#121212] font-semibold">
              {category.shortTitle}
            </span>
          </nav>

          {/* Two-column Hero with InkBlotCarousel on the right */}
          <CategoryInkCarousel category={category} />

          {/* Previous / All / Next with seamless exact-page liquid glass wave wipe */}
          <HerHealthLiquidNav prev={prevCategory} next={nextCategory} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
