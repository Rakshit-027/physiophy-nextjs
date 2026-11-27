import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Dr. Tanvi Shah - Best Physiotherapist in Nagpur | PhysioPhy",
  description:
    "Dr. Tanvi Shah is the best physiotherapist in Nagpur at PhysioPhy. Expert treatment for back pain, neck pain, sports injuries with 4.9⭐ rating. Book appointment today!",
  keywords: [
    "Dr Tanvi Shah best physiotherapist Nagpur",
    "best physiotherapist in Nagpur",
    "top physiotherapist Nagpur",
    "Dr Tanvi Shah physiotherapy",
    "female physiotherapist Nagpur",
    "expert physiotherapist Nagpur",
    "best physio doctor Nagpur",
  ],
  openGraph: {
    title: "Dr. Tanvi Shah - Best Physiotherapist in Nagpur | PhysioPhy",
    description:
      "Dr. Tanvi Shah - Nagpur's top rated physiotherapist. Expert care, proven results, 4.9⭐ rating.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/tanvi-shah-best-physiotherapist-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Dr. Tanvi Shah - Best Physiotherapist in Nagpur",
  description: "Meet Dr. Tanvi Shah, Nagpur's best physiotherapist at PhysioPhy",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "Dr. Tanvi Shah - Best Physiotherapist in Nagpur",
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

export default function TanviShahBestPhysiotherapistNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Founder & Senior Neuro Physiotherapist · Nagpur"
        title="Dr. Tanvi Katariya (Shah) —"
        highlightText="Leading Physiotherapist in Nagpur"
        subtitle="Founder of PhysioPhy and pioneer of Central India's first Robotic & Virtual Reality physiotherapy setup, specializing in neurological, spine, and women's health recovery."
        cardsHeading="Clinical Expertise & Leadership"
        cards={[
          {
            title: "Neuro Rehabilitation Specialist",
            description:
              "Intensive neuroplasticity protocols for stroke, hemiplegia, spinal cord injuries, and Parkinson's.",
          },
          {
            title: "Robotic & VR Pioneer",
            description:
              "Brought Central India's 1st integrated robotic gait and virtual reality rehabilitation to Nagpur.",
          },
          {
            title: "Spine & Postural Care",
            description:
              "Evidence-based non-surgical recovery for chronic back pain, sciatica, and cervical disc issues.",
          },
          {
            title: "HERR HEALTH Women's Care",
            description:
              "Dedicated antenatal, postnatal, and pelvic floor conditioning in a supportive clinical space.",
          },
          {
            title: "Patient-First Approach",
            description:
              "Personalized 1-on-1 evaluation and clear, measurable recovery goals for every patient.",
          },
          {
            title: "4.9/5 Patient Trust",
            description:
              "Consistently praised by patients across Nagpur for compassionate care and lasting results.",
          },
        ]}
      />
    </>
  );
}
