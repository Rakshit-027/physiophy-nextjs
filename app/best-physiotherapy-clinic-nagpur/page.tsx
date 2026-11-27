import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Best Physiotherapy Clinic in Nagpur | Top Rated PhysioPhy",
  description:
    "PhysioPhy is the best physiotherapy clinic in Nagpur with 4.9⭐ rating. Expert treatment for back pain, neck pain, sports injuries. Book appointment today!",
  keywords: [
    "best physiotherapy clinic in Nagpur",
    "best physiotherapy clinic near me",
    "top physiotherapy clinic Nagpur",
    "best physiotherapist Nagpur",
    "top rated physiotherapy clinic",
    "physiotherapy clinic near me Nagpur",
    "best physio clinic Nagpur",
    "number 1 physiotherapy clinic Nagpur",
  ],
  openGraph: {
    title: "Best Physiotherapy Clinic in Nagpur | PhysioPhy",
    description:
      "PhysioPhy - Nagpur's #1 rated physiotherapy clinic. Expert care, proven results, 4.9⭐ rating.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/best-physiotherapy-clinic-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Best Physiotherapy Clinic in Nagpur",
  description: "Discover why PhysioPhy is considered the best physiotherapy clinic in Nagpur",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Best Physiotherapy Clinic in Nagpur",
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

export default function BestPhysiotherapyClinicNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="1st in Central India · Robotic Physiotherapy"
        title="Best Physiotherapy Clinic"
        highlightText="in Nagpur"
        subtitle="Nagpur's premier clinical physiotherapy and robotic neuro-rehabilitation center with two accessible branches in Dhantoli and Kharbi."
        cardsHeading="Why PhysioPhy Leads Clinical Care in Nagpur"
        cards={[
          {
            title: "Robotic & VR Rehabilitation",
            description:
              "1st in Central India to integrate motorized robotic gait trainers, Virtual Reality, and AI motion tracking.",
          },
          {
            title: "Led by Dr. Tanvi Katariya",
            description:
              "Experienced specialist team delivering evidence-based neuro, ortho, spine, and pediatric protocols.",
          },
          {
            title: "Dedicated Clinical Verticals",
            description:
              "Specialized programs including HERR HEALTH for women's wellness and AGEWELL 50+ for senior care.",
          },
          {
            title: "1-on-1 Personalized Sessions",
            description:
              "Unrushed 45–60 minute sessions focused entirely on measurable functional recovery.",
          },
          {
            title: "Two Modern Nagpur Centers",
            description:
              "Visit us at Hyatt Medicare (Dhantoli) or Shrikrishna Nagar (Kharbi), or book a doorstep home visit.",
          },
          {
            title: "4.9/5 Patient Satisfaction",
            description:
              "Trusted by hundreds of recovering patients across Nagpur and Central India.",
          },
        ]}
        detailSections={[
          {
            heading: "Comprehensive Specialties Under One Roof",
            paragraphs: [
              "Whether you are recovering from stroke, joint replacement, sports injury, or chronic spinal pain, PhysioPhy combines hands-on manual expertise with next-generation technology.",
            ],
            bullets: [
              "Neurological & Stroke Rehabilitation (Hemiplegia, Parkinson's, Spinal Cord Injury)",
              "Orthopaedic & Post-Surgical Rehab (TKR, THR, ACL, Frozen Shoulder)",
              "Pediatric Physiotherapy (Cerebral Palsy, Developmental Delay, ASD)",
              "Spine Care, Dry Needling, Cupping Therapy, Hydrotherapy & IASTM",
            ],
          },
        ]}
      />
    </>
  );
}
