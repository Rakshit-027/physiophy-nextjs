import React from "react";
import { Archivo, Figtree } from "next/font/google";
import "./herHealthTheme.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-brusha-display",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-brusha-sans",
  display: "swap",
});

export default function HerHealthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${archivo.variable} ${figtree.variable} hh-brusha-theme bg-[#F8F6F1] text-[#121212]`}
    >
      {children}
    </div>
  );
}
