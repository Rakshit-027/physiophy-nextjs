import type { Metadata } from "next";
import SeoLandingTemplate from "@/app/components/SeoLandingTemplate/SeoLandingTemplate";

export const metadata: Metadata = {
  title: "Physiotherapy Clinic Near Me | PhysioPhy Nagpur - Open Now",
  description:
    "Looking for physiotherapy clinic near me? PhysioPhy is the closest & best physiotherapy center in Nagpur. Book appointment online or call now!",
  keywords: [
    "physiotherapy clinic near me",
    "physio clinic near me",
    "physiotherapy center near me",
    "best physiotherapy clinic near me",
    "rehabilitation center near me",
    "physiotherapy clinic near me Nagpur",
    "physiotherapy near me open now",
    "closest physiotherapy clinic",
  ],
  openGraph: {
    title: "Physiotherapy Clinic Near Me | PhysioPhy Nagpur",
    description:
      "Find the best physiotherapy clinic near you. PhysioPhy - conveniently located in Nagpur with expert care.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/physiotherapy-clinic-near-me",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Physiotherapy Clinic Near Me",
  description: "Find the best physiotherapy clinic near your location in Nagpur",
  mainEntity: {
    "@type": "PhysicalTherapy",
    name: "PhysioPhy - Physiotherapy Clinic Near Me",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nagpur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.1458,
      longitude: 79.0882,
    },
    openingHours: "Mo-Sa 09:00-18:00",
  },
};

export default function PhysiotherapyClinicNearMe() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SeoLandingTemplate
        badge="Dhantoli · Kharbi · Doorstep Home Visits"
        title="Physiotherapy Clinic"
        highlightText="Near You in Nagpur"
        subtitle="Conveniently located at Hyatt Medicare (Dhantoli) and Shrikrishna Nagar (Kharbi), plus same-day doorstep home visit physiotherapists across Nagpur."
        cardsHeading="Accessible Care Across Nagpur"
        cards={[
          {
            title: "Dhantoli Central Clinic",
            description:
              "Ground Floor, Hyatt Medicare, Dhantoli, Nagpur – 440012. Equipped with Robotic & VR rehab.",
          },
          {
            title: "Kharbi East Clinic",
            description:
              "Pl 83, Shrikrishna Nagar, Kharbi, Nagpur – 440024. Full orthopaedic and neuro rehab suite.",
          },
          {
            title: "Home Visits Across All Areas",
            description:
              "Dharampeth, Civil Lines, Manish Nagar, Pratap Nagar, Sadar, Besa, and Wardha Road.",
          },
          {
            title: "Online Tele-Rehabilitation",
            description:
              "Connect face-to-face with PhysioPhy specialists from anywhere via the PhysioPhy App.",
          },
          {
            title: "Same-Day Slot Availability",
            description:
              "Quick appointment booking online or via +91 99701 27614 with minimal wait time.",
          },
          {
            title: "All-Ages Rehabilitation",
            description:
              "Dedicated pediatric, adult spine/ortho, sports, women's health, and senior mobility care.",
          },
        ]}
      />
    </>
  );
}
