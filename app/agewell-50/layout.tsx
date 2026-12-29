import React from "react";
import { DM_Sans, Lora } from "next/font/google";
import "./ageWellTheme.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-aw-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-aw-serif",
  display: "swap",
});

export default function AgeWellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${dmSans.variable} ${lora.variable} agewell-theme bg-[#FAF7F0] text-[#303D35]`}
    >
      {children}
    </div>
  );
}
