import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "10 Common Signs You Need Physiotherapy Treatment in Nagpur | PhysioPhy",
  description:
    "Discover the 10 warning signs that indicate you need professional physiotherapy care in Nagpur. Learn when to seek treatment at PhysioPhy clinic.",
  keywords: [
    "signs need physiotherapy Nagpur",
    "when to see physiotherapist",
    "back pain symptoms Nagpur",
    "neck pain treatment",
    "joint pain physiotherapy",
    "PhysioPhy Nagpur",
    "physiotherapy clinic near me",
  ],
  openGraph: {
    title: "10 Common Signs You Need Physiotherapy Treatment in Nagpur",
    description:
      "Expert guide on recognizing when you need professional physiotherapy care in Nagpur.",
    type: "article",
  },
  alternates: {
    canonical: "https://www.physiophy.com/blog/10-signs-you-need-physiotherapy-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "10 Common Signs You Need Physiotherapy Treatment in Nagpur",
  description:
    "Discover the 10 warning signs that indicate you need professional physiotherapy care in Nagpur.",
  author: {
    "@type": "Person",
    name: "Dr. Tanvi Katariya",
    description: "Certified Physiotherapist at PhysioPhy Nagpur",
  },
  publisher: {
    "@type": "Organization",
    name: "PhysioPhy",
    logo: {
      "@type": "ImageObject",
      url: "https://www.physiophy.com/logo-final.jpeg",
    },
  },
  datePublished: "2024-01-15",
  dateModified: "2024-01-15",
};

export default function BlogPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Patient Education · By Dr. Tanvi Katariya"
        title="10 Signs You Need"
        highlightText="Physiotherapy in Nagpur"
        subtitle="Recognizing early warning signs can prevent acute aches from turning into chronic mobility issues. Here is when to consult a specialist at PhysioPhy."
        ratingText="5 min read · Clinical Guide by PhysioPhy"
        cardsHeading="Key Warning Signs to Watch For"
        cards={[
          {
            title: "1. Persistent Back or Neck Pain",
            description:
              "Pain lasting more than 5–7 days or returning after sitting, driving, or desk work.",
          },
          {
            title: "2. Numbness or Sciatica",
            description:
              "Tingling, pins-and-needles, or shooting pain radiating down the arm or leg.",
          },
          {
            title: "3. Reduced Joint Range",
            description:
              "Difficulty lifting your arm (frozen shoulder), bending knees, or turning your neck.",
          },
          {
            title: "4. Balance & Dizziness Issues",
            description:
              "Unsteadiness while walking, frequent near-falls, or vertigo episodes.",
          },
          {
            title: "5. Post-Surgery or Fracture Stiffness",
            description:
              "Rebuilding strength and safe mobility after knee, hip, ligament, or spine surgery.",
          },
          {
            title: "6. Recurring Sports Aches",
            description:
              "Lingering ankle, knee, hamstring, or shoulder pain that flares up during exercise.",
          },
        ]}
        detailSections={[
          {
            heading: "All 10 Indicators You Shouldn't Ignore",
            paragraphs: [
              "Early physiotherapy intervention speeds up tissue healing, reduces reliance on painkillers, and prevents compensatory joint wear.",
            ],
            bullets: [
              "1. Back or neck pain lasting longer than a week",
              "2. Sharp shooting pain, numbness, or tingling in limbs",
              "3. Morning joint stiffness that takes 30+ minutes to ease",
              "4. Painful clicking, locking, or instability in knees or shoulders",
              "5. Frequent tension headaches starting from neck tightness",
              "6. Loss of balance, coordination, or confidence while walking",
              "7. Slow recovery after orthopaedic surgery or fracture cast removal",
              "8. Post-pregnancy pelvic pain, diastasis recti, or core weakness",
              "9. Delayed gross motor milestones or walking posture issues in children",
              "10. Needing daily painkillers just to get through normal work",
            ],
          },
        ]}
      />
    </>
  );
}
