import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Back & Neck Pain Physiotherapy in Nagpur | PhysioPhy Clinic",
  description:
    "Expert back and neck pain physiotherapy treatment in Nagpur. PhysioPhy offers specialized care for chronic pain, disc problems, and posture correction.",
  keywords: [
    "back pain physiotherapy Nagpur",
    "neck pain treatment Nagpur",
    "cervical pain physiotherapy",
    "lumbar pain treatment",
    "disc problem physiotherapy Nagpur",
    "posture correction Nagpur",
    "physiotherapy clinic Dharampeth",
    "chronic back pain treatment",
  ],
  openGraph: {
    title: "Back & Neck Pain Physiotherapy in Nagpur | PhysioPhy",
    description:
      "Professional back and neck pain treatment with proven physiotherapy techniques at PhysioPhy Nagpur.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/services/back-neck-pain-physiotherapy-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "PhysioPhy - Back & Neck Pain Physiotherapy",
  description: "Expert back and neck pain physiotherapy treatment in Nagpur",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nagpur",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  medicalSpecialty: [
    "Back Pain Treatment",
    "Neck Pain Physiotherapy",
    "Spine Rehabilitation",
    "Posture Correction",
  ],
  priceRange: "$$",
};

export default function BackNeckPainService() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Spine & Posture Care · Nagpur"
        title="Back & Neck Pain Physiotherapy"
        highlightText="in Nagpur"
        subtitle="Targeted, non-surgical physiotherapy for chronic lower back pain, cervical spondylosis, sciatica, slip disc, and posture-related stiffness."
        cardsHeading="Conditions & Spine Modalities"
        cards={[
          {
            title: "Chronic Lower Back Pain",
            description:
              "Root-cause biomechanical assessment and core stabilization to relieve persistent lumbar stiffness.",
          },
          {
            title: "Cervical Spondylosis & Neck Pain",
            description:
              "Gentle manual cervical mobilization and ergonomic retraining for desk-related neck strain.",
          },
          {
            title: "Slipped Disc & Herniation",
            description:
              "Evidence-based spinal decompression and McKenzie extension protocols without surgery.",
          },
          {
            title: "Sciatica & Nerve Relief",
            description:
              "Neural gliding and targeted decompression to relieve radiating leg pain and tingling.",
          },
          {
            title: "Muscle Spasms & Trigger Points",
            description:
              "Dry needling, cupping, and myofascial release for acute and chronic spinal tension.",
          },
          {
            title: "Posture & Ergonomic Rehab",
            description:
              "Long-term spinal alignment programs tailored for professionals, students, and seniors.",
          },
        ]}
        detailSections={[
          {
            heading: "Our 4-Step Spine Recovery Approach",
            paragraphs: [
              "At PhysioPhy, Dr. Tanvi Katariya and our spine rehabilitation specialists target the root cause of your back and neck pain rather than masking symptoms temporarily.",
            ],
            bullets: [
              "Comprehensive Movement & Postural Assessment to pinpoint exact pain generators",
              "Hands-on Manual Therapy, spinal mobilization, and targeted soft-tissue release",
              "Progressive Core & Deep Neck Flexor Strengthening for lasting spinal stability",
              "Personalized Ergonomic & Home Exercise Guidance via the PhysioPhy App",
            ],
          },
        ]}
        quickFacts={[
          { label: "Treatment Duration", value: "4–8 Weeks Average" },
          { label: "Session Length", value: "45–60 Minutes" },
          { label: "Clinics", value: "Dhantoli & Kharbi, Nagpur" },
          { label: "Home Visits", value: "Available Across Nagpur" },
        ]}
      />
    </>
  );
}
