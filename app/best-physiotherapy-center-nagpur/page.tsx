import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Best Physiotherapy Center in Nagpur | Top Rated PhysioPhy",
  description:
    "PhysioPhy is the best physiotherapy center in Nagpur with 4.9⭐ rating. Expert treatment for back pain, neck pain, sports injuries. Book appointment today!",
  keywords: [
    "best physiotherapy center in Nagpur",
    "best physiotherapy center near me",
    "top physiotherapy center Nagpur",
    "best physiotherapist center Nagpur",
    "top rated physiotherapy center",
    "physiotherapy center near me Nagpur",
    "best physio center Nagpur",
    "number 1 physiotherapy center Nagpur",
  ],
  openGraph: {
    title: "Best Physiotherapy Center in Nagpur | PhysioPhy",
    description:
      "PhysioPhy - Nagpur's #1 rated physiotherapy center. Expert care, proven results, 4.9⭐ rating.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/best-physiotherapy-center-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Best Physiotherapy Center in Nagpur",
  description: "Discover why PhysioPhy is considered the best physiotherapy center in Nagpur",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Best Physiotherapy Center in Nagpur",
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

export default function BestPhysiotherapyCenterNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Dhantoli & Kharbi · Nagpur"
        title="Best Physiotherapy Center"
        highlightText="in Nagpur"
        subtitle="Advanced rehabilitation center offering Robotic Gait Training, Virtual Reality neuro-immersion, sports rehab, and personalized manual physiotherapy."
        cardsHeading="What Sets Our Rehabilitation Center Apart"
        cards={[
          {
            title: "Central India's 1st Robotic Setup",
            description:
              "Motorized gait trainers and gravity-balanced support systems for safer, faster neurological recovery.",
          },
          {
            title: "Virtual Reality & AI Precision",
            description:
              "Real-time 3D biofeedback and millimeter-level joint angle tracking to measure daily gains.",
          },
          {
            title: "Certified Senior Therapists",
            description:
              "Specialists trained in NDT/Bobath, Mulligan mobilization, dry needling, and sports biomechanics.",
          },
          {
            title: "In-Clinic, Home & Tele-Rehab",
            description:
              "Seamless continuity across clinic visits, doorstep home care, and live video consultations.",
          },
          {
            title: "Hygienic, Calm Environment",
            description:
              "Spacious therapy suites designed for comfortable recovery for children, adults, and seniors.",
          },
          {
            title: "Transparent Recovery Roadmaps",
            description:
              "Clear session goals and milestone tracking from day one of your evaluation.",
          },
        ]}
      />
    </>
  );
}
