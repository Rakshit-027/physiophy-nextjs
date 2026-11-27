import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Top Physiotherapist in Nagpur | Best Physio Experts | PhysioPhy",
  description:
    "Find the top physiotherapist in Nagpur at PhysioPhy. Expert treatment for back pain, neck pain, sports injuries with 4.9⭐ rating. Book appointment today!",
  keywords: [
    "top physiotherapist in Nagpur",
    "best physiotherapist Nagpur",
    "top rated physiotherapist Nagpur",
    "expert physiotherapist Nagpur",
    "leading physiotherapist Nagpur",
    "number 1 physiotherapist Nagpur",
  ],
  openGraph: {
    title: "Top Physiotherapist in Nagpur | PhysioPhy",
    description:
      "PhysioPhy - Home to Nagpur's top rated physiotherapists. Expert care, proven results, 4.9⭐ rating.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/top-physiotherapist-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Top Physiotherapist in Nagpur",
  description: "Meet Nagpur's top physiotherapists at PhysioPhy",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Top Physiotherapist in Nagpur",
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

export default function TopPhysiotherapistNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Certified Specialist Team · Nagpur"
        title="Top Physiotherapists"
        highlightText="in Nagpur"
        subtitle="Work 1-on-1 with PhysioPhy's team of certified neuro, orthopaedic, pediatric, and sports physiotherapists across Dhantoli, Kharbi, and home visits."
        cardsHeading="Meet Our Clinical Specialists"
        cards={[
          {
            title: "Dr. Tanvi Katariya",
            description:
              "Founder & Senior Neuro Physiotherapist specializing in robotic, VR, and neurological recovery.",
          },
          {
            title: "Dr. Urvashi Gahukar",
            description:
              "Shrikrishna Nagar Branch Head & Ortho Consultant Physiotherapist for joint and spine care.",
          },
          {
            title: "Dr. Ankit Telang",
            description:
              "Consultant Physiotherapist focused on orthopaedic, sports, and functional rehabilitation.",
          },
          {
            title: "Dr. Harshada Bawanthade",
            description:
              "Consultant Physiotherapist certified in Dry Needling, NDT/Bobath, Cupping Therapy, and IASTM.",
          },
          {
            title: "Dr. Apurva Teltumbade",
            description:
              "Consultant Physiotherapist specializing in customized patient care and home physiotherapy.",
          },
          {
            title: "Dr. Tejas Rathod & Dr. Swejal Wankhade",
            description:
              "Specialists in stroke rehab, paediatric neuro care, Kinesio taping, and musculoskeletal recovery.",
          },
        ]}
      />
    </>
  );
}
