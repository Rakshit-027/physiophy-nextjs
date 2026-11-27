import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Home Visit Physiotherapy in Nagpur | At-Home Treatment | PhysioPhy",
  description:
    "Convenient home visit physiotherapy in Nagpur. Expert physiotherapy treatment at your doorstep. Book home physio sessions today!",
  keywords: [
    "home visit physiotherapy Nagpur",
    "at home physiotherapy Nagpur",
    "doorstep physiotherapy Nagpur",
    "home physio services Nagpur",
    "mobile physiotherapy Nagpur",
    "physiotherapy at home Nagpur",
  ],
  openGraph: {
    title: "Home Visit Physiotherapy in Nagpur | PhysioPhy",
    description:
      "Get professional physiotherapy treatment at home in Nagpur. Convenient, expert care at your doorstep.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/home-visit-physiotherapy-nagpur",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Home Visit Physiotherapy in Nagpur",
  description: "Convenient home visit physiotherapy services in Nagpur",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Home Visit Physiotherapy in Nagpur",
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

export default function HomeVisitPhysiotherapyNagpur() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Doorstep Care · All Nagpur Localities"
        title="Home Visit Physiotherapy"
        highlightText="in Nagpur"
        subtitle="Certified male and female physiotherapists arrive at your doorstep with portable clinical equipment for 1-on-1 recovery in the comfort of home."
        primaryCtaLabel="Book Home Visit"
        cardsHeading="Why Choose Home Visit Physiotherapy?"
        cards={[
          {
            title: "Comfort & Privacy of Home",
            description:
              "Ideal for post-surgical, stroke, and elderly patients who recover best in familiar surroundings.",
          },
          {
            title: "Zero Travel & Traffic Stress",
            description:
              "Avoid painful commutes across Nagpur when dealing with acute back pain or limited mobility.",
          },
          {
            title: "Portable Clinical Equipment",
            description:
              "Our therapists bring electrotherapy, IFT, TENS, resistance bands, and mobilization tools to you.",
          },
          {
            title: "Flexible Time Slots",
            description:
              "Morning, afternoon, and evening home visit slots available across Dhantoli, Dharampeth, Manish Nagar, and more.",
          },
          {
            title: "Family Caregiver Training",
            description:
              "We guide family members on safe transfers, posture support, and daily home exercises.",
          },
          {
            title: "Tracked via PhysioPhy App",
            description:
              "Monitor recovery milestones, pain scores, and upcoming home sessions right from your phone.",
          },
        ]}
        detailSections={[
          {
            heading: "Nagpur Localities Covered for Home Visits",
            paragraphs: [
              "Our home physiotherapy network covers Central, South, East, West, and North Nagpur with verified senior therapists.",
            ],
            bullets: [
              "Dhantoli, Ramdaspeth, Dharampeth, Civil Lines & Shankar Nagar",
              "Manish Nagar, Besa, Pipla, Wardha Road, Ajni & MIHAN",
              "Pratap Nagar, Trimurti Nagar, Bajaj Nagar, Laxmi Nagar & Hingna Road",
              "Kharbi, Nandanvan, Manewada, Sakkardara, Sadar & Koradi Road",
            ],
          },
        ]}
      />
    </>
  );
}
