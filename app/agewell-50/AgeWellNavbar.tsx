"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Calendar, Leaf, Menu, Phone, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const LANDING_NAV: NavItem[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Programs", href: "#programs", id: "programs" },
  { label: "Mobility & Care", href: "#care-focus", id: "care-focus" },
  { label: "Experts", href: "#experts", id: "experts" },
  { label: "Stories", href: "#stories", id: "stories" },
];

export default function AgeWellNavbar() {
  const pathname = usePathname();
  const isLanding = pathname === "/agewell-50";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("about");

  const links = isLanding
    ? LANDING_NAV
    : LANDING_NAV.map((item) => ({
        ...item,
        href: `/agewell-50${item.href}`,
      }));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (isLanding) {
        const order = ["book", "stories", "experts", "care-focus", "programs", "about"];
        for (const id of order) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 160) {
            setActiveId(id);
            break;
          }
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLanding]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[2000] transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#DFD8C6] shadow-[0_10px_30px_-20px_rgba(41,77,58,0.22)]"
            : "bg-[#FAF7F0]/88 backdrop-blur-sm border-b border-[#EAE3D2]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="AgeWell 50+ Navigation"
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? "h-[68px]" : "h-[78px]"
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              href="/agewell-50"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 shrink-0 group rounded-full"
            >
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#294D3A] text-[#FAF7F0] flex items-center justify-center shadow-xs group-hover:bg-[#35634B] transition-colors"
              >
                <Leaf className="w-5 h-5 text-[#D6AE70]" />
              </span>
              <div className="leading-none">
                <span className="font-lora text-[20px] sm:text-[22px] font-semibold tracking-[-0.01em] text-[#294D3A] block">
                  AgeWell <span className="text-[#718B72]">50+</span>
                </span>
                <span className="text-[11px] font-medium tracking-[0.14em] text-[#6B7A6E] uppercase block mt-0.5">
                  by PhysioPhy
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-1.5">
              {links.map((item) => {
                const isActive = isLanding && activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className={`px-4 py-2 rounded-full text-[15px] font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-[#E6EFE6] text-[#294D3A] font-semibold"
                          : "text-[#303D35] hover:text-[#294D3A] hover:bg-[#F0EBDD]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA Group */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <Link
                href="/"
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium text-[#546458] hover:text-[#294D3A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                PhysioPhy
              </Link>
              <Link
                href={isLanding ? "#book" : "/agewell-50#book"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#294D3A] text-[#FAF7F0] text-[14.5px] font-semibold hover:bg-[#1F3C2C] transition-all duration-200 shadow-[0_8px_20px_-10px_rgba(41,77,58,0.5)]"
              >
                <Calendar className="w-4 h-4 text-[#D6AE70]" />
                Book an Appointment
              </Link>
            </div>

            {/* Mobile Toggle (large accessible 48px touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F0EBDD] text-[#294D3A] hover:bg-[#E6EFE6] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Menu (warm cream, large readable touch targets) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[1999] bg-[#FAF7F0] md:hidden flex flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto"
          >
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718B72] mb-4 px-2">
                Explore AgeWell 50+
              </p>
              {links.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-4 rounded-2xl text-xl font-lora font-medium transition-colors ${
                    isLanding && activeId === item.id
                      ? "bg-[#E6EFE6] text-[#294D3A] font-semibold"
                      : "text-[#303D35] hover:bg-[#F0EBDD]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="w-2 h-2 rounded-full bg-[#D6AE70]" />
                </Link>
              ))}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-4 py-4 mt-2 border-t border-[#E6DFCE] text-base font-medium text-[#546458] hover:text-[#294D3A]"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to PhysioPhy Main Site
              </Link>
            </div>

            <div className="space-y-3 pt-6">
              <Link
                href={isLanding ? "#book" : "/agewell-50#book"}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-[#294D3A] text-[#FAF7F0] text-base font-semibold hover:bg-[#1F3C2C] transition-colors"
              >
                <Calendar className="w-5 h-5 text-[#D6AE70]" />
                Book an Appointment
              </Link>
              <a
                href="tel:+919970127614"
                className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full border-2 border-[#294D3A]/20 bg-white text-[#294D3A] text-base font-semibold"
              >
                <Phone className="w-5 h-5 text-[#718B72]" />
                +91 99701 27614
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
