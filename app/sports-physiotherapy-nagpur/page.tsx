import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Sports Physiotherapy in Nagpur | Sports Injury Treatment | PhysioPhy",
  description:
    "Expert sports physiotherapy in Nagpur at PhysioPhy. Specialized treatment for sports injuries, rehabilitation & performance enhancement. Book appointment today!",
  keywords: [
    "sports physiotherapy Nagpur",
    "sports injury treatment Nagpur",
    "sports physiotherapist Nagpur",
    "athletic rehabilitation Nagpur",
    "sports injury recovery Nagpur",
    "performance enhancement Nagpur",
  ],
  openGraph: {
    title: "Sports Physiotherapy in Nagpur | PhysioPhy",
    description:
      "Expert sports physiotherapy services in Nagpur. Get back to your game faster with professional rehabilitation.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/sports-physiotherapy-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Sports Physiotherapy in Nagpur",
  description:
    "Professional sports physiotherapy services in Nagpur for injury treatment and performance enhancement",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Sports Physiotherapy in Nagpur",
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

export default function SportsPhysiotherapyNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Athletic Rehab & Return-to-Sport · Nagpur"
        title="Sports Physiotherapy"
        highlightText="in Nagpur"
        subtitle="Specialized sports injury rehabilitation, biomechanical screening, Kinesio taping, and strength conditioning to get athletes back to peak performance."
        cardsHeading="Sports Injuries & Performance Modalities"
        cards={[
          {
            title: "ACL & Knee Ligament Rehab",
            description:
              "Structured pre-hab and post-surgical return-to-sport protocols for runners and athletes.",
          },
          {
            title: "Ankle Sprains & Shin Splints",
            description:
              "Proprioceptive balance retraining, gait correction, and progressive load management.",
          },
          {
            title: "Shoulder & Tennis Elbow",
            description:
              "Rotator cuff stabilization and tendon loading for badminton, cricket, and tennis players.",
          },
          {
            title: "Muscle Strains & Tears",
            description:
              "IASTM, dry needling, and eccentric strengthening for hamstring, calf, and quad recovery.",
          },
          {
            title: "Kinesio Taping & Recovery",
            description:
              "Dynamic joint support, cupping decompression, and rapid post-match recovery.",
          },
          {
            title: "AI Biomechanical Analysis",
            description:
              "Identify movement asymmetries early to prevent recurring sports injuries.",
          },
        ]}
      />
    </>
  );
}
