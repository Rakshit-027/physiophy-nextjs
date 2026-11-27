import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Back Pain Physiotherapy in Nagpur | Expert Treatment | PhysioPhy",
  description:
    "Effective back pain physiotherapy in Nagpur at PhysioPhy. Specialized treatment for lower back pain, sciatica, disc problems. 4.9⭐ rating. Book appointment!",
  keywords: [
    "back pain physiotherapy Nagpur",
    "lower back pain treatment Nagpur",
    "sciatica treatment Nagpur",
    "disc problem physiotherapy Nagpur",
    "back pain relief Nagpur",
    "spinal physiotherapy Nagpur",
  ],
  openGraph: {
    title: "Back Pain Physiotherapy in Nagpur | PhysioPhy",
    description:
      "Get relief from back pain with expert physiotherapy in Nagpur. Proven treatments for sciatica, disc issues, and chronic pain.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/back-pain-physiotherapy-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Back Pain Physiotherapy in Nagpur",
  description: "Specialized physiotherapy treatment for back pain in Nagpur",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Back Pain Physiotherapy in Nagpur",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "200",
      bestRating: "5",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
};

export default function BackPainPhysiotherapyNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Non-Surgical Spine Relief · Nagpur"
        title="Back Pain Physiotherapy"
        highlightText="in Nagpur"
        subtitle="Lasting, evidence-based relief for lower back pain, sciatica, lumbar spondylosis, and slip disc without painkillers or surgery."
        cardsHeading="Targeted Back Pain Solutions"
        cards={[
          {
            title: "Lower Back & Lumbar Care",
            description:
              "Decompression, manual mobilization, and core stability drills for acute or chronic low back pain.",
          },
          {
            title: "Sciatica Nerve Decompression",
            description:
              "Relieve shooting leg pain, numbness, and piriformis tension with targeted neural mobilization.",
          },
          {
            title: "Slip Disc & Herniation Rehab",
            description:
              "Controlled directional preference exercises and posture protection to heal disc bulges safely.",
          },
          {
            title: "Dry Needling & Cupping",
            description:
              "Release deep paraspinal muscle knots and improve local blood flow for rapid pain reduction.",
          },
          {
            title: "Post-Spine Surgery Rehab",
            description:
              "Gradual, safe mobility restoration and strengthening following discectomy or spinal fusion.",
          },
          {
            title: "Ergonomic & Core Prevention",
            description:
              "Workstation setup and daily movement habits to keep back pain from returning.",
          },
        ]}
      />
    </>
  );
}
