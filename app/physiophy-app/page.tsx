import React from "react";
import type { Metadata } from "next";
import Footer from "@/app/components/Footer/Footer";
import PhysioPhyAppClient from "./PhysioPhyAppClient";

export const metadata: Metadata = {
  title: "PhysioPhy App | How It Works, Home Visits & Patient Experience",
  description:
    "Learn all about the official PhysioPhy App. Experience seamless 4-step recovery, interactive in-app patient dashboard, doorstep home visit booking, and online video consultations in Nagpur.",
  keywords: [
    "PhysioPhy app",
    "how PhysioPhy app works",
    "home visit physiotherapy app Nagpur",
    "physiotherapy app India",
    "tele-rehab video physiotherapy",
    "robotic physiotherapy clinic Nagpur",
  ],
  openGraph: {
    title: "PhysioPhy App | Effortless Patient Care & Recovery",
    description:
      "Explore the official PhysioPhy mobile application. Discover verified physiotherapists, book doorstep home visits, and track daily rehabilitation.",
    type: "website",
  },
  alternates: {
    canonical: "https://www.physiophy.com/physiophy-app",
  },
};

export default function PhysioPhyAppPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-gray-900 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      <main className="w-full flex-1">
        <PhysioPhyAppClient />
      </main>

      <Footer />
    </div>
  );
}
