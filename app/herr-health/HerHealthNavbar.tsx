"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Calendar, Menu, Phone, X } from "lucide-react";

const SUB_LINKS = [
  { label: "Services", href: "/herr-health#services" },
  { label: "Conditions", href: "/herr-health#conditions" },
  { label: "Why Us", href: "/herr-health#why-us" },
  { label: "Experts", href: "/herr-health#experts" },
  { label: "Stories", href: "/herr-health#stories" },
];

export default function HerHealthNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[2000] transition-all duration-300 ${
          scrolled
            ? "bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E4DDD0] shadow-[0_8px_24px_-18px_rgba(18,18,18,0.2)]"
            : "bg-[#F8F6F1]/88 backdrop-blur-sm border-b border-[#EBE4D7]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Herr Health Navigation"
            className="flex items-center justify-between gap-4 h-16 sm:h-[72px]"
          >
            {/* Brand Wordmark */}
            <Link
              href="/herr-health"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-block w-3 h-3 rounded-full bg-[#D24B3E] shrink-0"
              />
              <span className="flex flex-col leading-none">
                <span className="text-[17px] sm:text-[19px] font-extrabold tracking-[-0.03em] text-[#121212] uppercase">
                  Herr Health
                </span>
                <span className="text-[10.5px] font-medium tracking-[0.06em] text-[#4A4A48] mt-0.5">
                  by PhysioPhy
                </span>
              </span>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {SUB_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="px-4 py-2 rounded-full text-[14px] font-medium text-[#2B2B29] hover:text-[#D24B3E] hover:bg-[#EFEAE0] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <Link
                href="/"
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4A48] hover:text-[#D24B3E] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                PhysioPhy
              </Link>
              <Link
                href="/herr-health#book"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D24B3E] text-white text-[13.5px] font-semibold hover:bg-[#B93F33] transition-colors shadow-[0_8px_20px_-10px_rgba(210,75,62,0.55)]"
              >
                <Calendar className="w-3.5 h-3.5" />
                Book Consultation
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D8CFC0] text-[#121212]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-0 z-[1999] bg-[#F8F6F1] md:hidden flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <div className="space-y-1">
              {SUB_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-3.5 rounded-2xl text-xl font-bold text-[#121212] hover:bg-[#EFEAE0] hover:text-[#D24B3E]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-3.5 mt-2 border-t border-[#E4DDD0] text-sm font-medium text-[#4A4A48]"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to PhysioPhy
              </Link>
            </div>

            <div className="space-y-3">
              <Link
                href="/herr-health#book"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#D24B3E] text-white text-sm font-semibold"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation
              </Link>
              <a
                href="tel:+919970127614"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full border border-[#D8CFC0] text-[#121212] text-sm font-semibold"
              >
                <Phone className="w-4 h-4 text-[#D24B3E]" />
                +91 99701 27614
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
