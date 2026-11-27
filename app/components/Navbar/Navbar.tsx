"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Activity,
  Stethoscope,
  Smartphone,
  Phone,
  HelpCircle,
  Image as LucideImage,
  Calendar,
  ArrowRight,
  ChevronDown,
  Brain,
  Trophy,
  Bone,
  Baby,
  Cpu,
  Glasses,
  HeartPulse,
  Building2,
  Video,
  HomeIcon,
} from "lucide-react";
import "./Navbar.css";
import physiophyLogo from "./Logo.png";

interface MegaItem {
  title: string;
  desc: string;
  href: string;
  accent: string;
  icon: React.ComponentType<{ size?: number }>;
}

const SPECIALITIES_MENU: MegaItem[] = [
  {
    title: "Neuro Rehabilitation",
    desc: "Stroke, paralysis & brain-spine recovery",
    href: "/specialities/neuro-rehab",
    accent: "#6c68dd",
    icon: Brain,
  },
  {
    title: "Pediatric Rehabilitation",
    desc: "Developmental delays & child milestones",
    href: "/specialities/pediatric-rehab",
    accent: "#d97706",
    icon: Baby,
  },
  {
    title: "Orthopaedic Rehab",
    desc: "Joint pain, arthritis & post-op care",
    href: "/specialities/orthopaedic-rehab",
    accent: "#0284c7",
    icon: Bone,
  },
  {
    title: "Spine Rehabilitation",
    desc: "Sciatica, slip disc & postural alignment",
    href: "/specialities/spine-rehab",
    accent: "#22c55e",
    icon: Activity,
  },
  {
    title: "Women's Health",
    desc: "Antenatal, postnatal & pelvic wellness",
    href: "/specialities/womens-health",
    accent: "#e11d48",
    icon: HeartPulse,
  },
  {
    title: "Sports Injury Rehab",
    desc: "ACL, ligament & return-to-sport care",
    href: "/specialities/sports-injury",
    accent: "#0284c7",
    icon: Trophy,
  },
];

const SERVICES_MENU: MegaItem[] = [
  {
    title: "Robotic Gait Therapy",
    desc: "1st in Central India motorized gait training",
    href: "/#core-services",
    accent: "#6c68dd",
    icon: Cpu,
  },
  {
    title: "Virtual Reality Therapy",
    desc: "Gamified 3D neuroplasticity biofeedback",
    href: "/#core-services",
    accent: "#0284c7",
    icon: Glasses,
  },
  {
    title: "In-Clinic Physiotherapy",
    desc: "Advanced modalities at our Nagpur clinics",
    href: "/#core-services",
    accent: "#22c55e",
    icon: Building2,
  },
  {
    title: "Home Visit Physio",
    desc: "Certified physiotherapists at your doorstep",
    href: "/#home-visit",
    accent: "#d97706",
    icon: HomeIcon,
  },
  {
    title: "Online Tele-Consult",
    desc: "Live 1-on-1 video assessment & exercise",
    href: "/physiophy-app",
    accent: "#6c68dd",
    icon: Video,
  },
  {
    title: "PhysioPhy Mobile App",
    desc: "Book visits & track daily recovery",
    href: "/physiophy-app",
    accent: "#22c55e",
    icon: Smartphone,
  },
];

type NavKey =
  | "home"
  | "specialities"
  | "services"
  | "app"
  | "contact"
  | "faqs"
  | "media";

export default function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Scroll state: scrolled (>40px), hidden (scroll down), progress (0..1)
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastScrollY = useRef(0);

  // Active section (scroll-spy on homepage, route match on subpages)
  const [activeKey, setActiveKey] = useState<NavKey>("home");
  const [hoveredKey, setHoveredKey] = useState<NavKey | null>(null);

  // Mega menus & mobile drawer
  const [openMega, setOpenMega] = useState<"specialities" | "services" | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<"specialities" | "services" | null>(null);

  // Sliding magic pill geometry
  const navListRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ x: number; width: number; visible: boolean }>({
    x: 0,
    width: 0,
    visible: false,
  });

  // Magnetic Book Now offset
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  // Update activeKey on route change
  useEffect(() => {
    if (pathname === "/physiophy-app") setActiveKey("app");
    else if (pathname.startsWith("/specialities")) setActiveKey("specialities");
    else if (pathname === "/pages/Contact") setActiveKey("contact");
    else if (pathname === "/pages/FAQ") setActiveKey("faqs");
    else if (pathname === "/media") setActiveKey("media");
    else setActiveKey("home");
  }, [pathname]);

  // Scroll listener: opacity/shrink at 40px, hide on down / show on up, progress bar, scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      setScrollProgress(progress);
      setScrolled(y > 40);

      // Hide on scroll down (after 90px), show on scroll up
      if (!mobileOpen && !openMega) {
        if (y > 90 && y > lastScrollY.current + 6) {
          setNavHidden(true);
        } else if (y < lastScrollY.current - 6 || y <= 90) {
          setNavHidden(false);
        }
      }
      lastScrollY.current = y;

      // Scroll-spy for homepage sections (ordered bottom-to-top, using getBoundingClientRect)
      if (isHomePage) {
        const sections: { id: string; key: NavKey }[] = [
          { id: "contact", key: "contact" },
          { id: "specialities", key: "specialities" },
          { id: "core-services", key: "services" },
          { id: "home", key: "home" },
        ];
        let matched: NavKey = "home";
        for (const sec of sections) {
          const el = document.getElementById(sec.id);
          if (el && el.getBoundingClientRect().top <= 180) {
            matched = sec.key;
            break;
          }
        }
        setActiveKey(matched);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage, mobileOpen, openMega]);

  // Position sliding magic pill behind hovered or active link
  const updateMagicPill = useCallback((targetKey: NavKey | null) => {
    const key = targetKey ?? activeKey;
    const listEl = navListRef.current;
    const itemEl = itemRefs.current[key];
    if (!listEl || !itemEl) {
      setPillStyle((prev) => ({ ...prev, visible: false }));
      return;
    }
    const listRect = listEl.getBoundingClientRect();
    const itemRect = itemEl.getBoundingClientRect();
    setPillStyle({
      x: itemRect.left - listRect.left,
      width: itemRect.width,
      visible: true,
    });
  }, [activeKey]);

  useEffect(() => {
    updateMagicPill(hoveredKey);
  }, [hoveredKey, activeKey, scrolled, updateMagicPill]);

  useEffect(() => {
    const onResize = () => updateMagicPill(hoveredKey);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [hoveredKey, updateMagicPill]);

  // Body scroll lock & Escape handler for mobile menu + dropdowns
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMega(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Mega menu hover helpers with short close delay
  const handleMegaEnter = (menu: "specialities" | "services") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMega(menu);
  };

  const handleMegaLeave = () => {
    closeTimer.current = setTimeout(() => setOpenMega(null), 130);
  };

  // Magnetic Book Now hover
  const handleCtaMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setCtaOffset({ x: dx, y: dy });
  };

  const resetCta = () => setCtaOffset({ x: 0, y: 0 });

  const closeAll = () => {
    setOpenMega(null);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`navbar-wrapper ${scrolled ? "scrolled" : ""} ${navHidden ? "nav-hidden" : ""}`}
      >
        <nav className="navbar" aria-label="Main navigation">
          <div className="nav-container">
            {/* Left: Logo with light backing */}
            <Link href="/" className="logo" onClick={closeAll}>
              <span className="logo-pill">
                <Image
                  src={physiophyLogo}
                  alt="PhysioPhy Logo"
                  className="logo-image"
                  width={150}
                  height={35}
                  priority
                />
              </span>
            </Link>

            {/* Center: Glass Pill Links + Sliding Magic Pill */}
            <div className="nav-center" onMouseLeave={() => setHoveredKey(null)}>
              <ul className="nav-links" ref={navListRef}>
                <span
                  aria-hidden="true"
                  className={`magic-pill ${pillStyle.visible ? "visible" : ""}`}
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translate3d(${pillStyle.x}px, 0, 0)`,
                  }}
                />

                {/* Home */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.home = el; }}
                  onMouseEnter={() => setHoveredKey("home")}
                >
                  {isHomePage ? (
                    <a
                      href="#home"
                      className={`nav-link ${activeKey === "home" ? "active" : ""}`}
                      onClick={closeAll}
                    >
                      <Home className="nav-icon icon-home" size={15} />
                      <span>Home</span>
                    </a>
                  ) : (
                    <Link
                      href="/"
                      className={`nav-link ${activeKey === "home" ? "active" : ""}`}
                      onClick={closeAll}
                    >
                      <Home className="nav-icon icon-home" size={15} />
                      <span>Home</span>
                    </Link>
                  )}
                </li>

                {/* Specialities (Mega Menu) */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.specialities = el; }}
                  onMouseEnter={() => {
                    setHoveredKey("specialities");
                    handleMegaEnter("specialities");
                  }}
                  onMouseLeave={handleMegaLeave}
                >
                  <button
                    type="button"
                    className={`nav-link ${activeKey === "specialities" ? "active" : ""}`}
                    aria-expanded={openMega === "specialities"}
                    aria-controls="mega-specialities"
                    onClick={() =>
                      setOpenMega((prev) => (prev === "specialities" ? null : "specialities"))
                    }
                  >
                    <Activity className="nav-icon icon-pulse nav-icon-pulse" size={15} />
                    <span>Specialities</span>
                    <ChevronDown
                      size={13}
                      className={`chevron-icon ${openMega === "specialities" ? "open" : ""}`}
                    />
                  </button>

                  <div
                    id="mega-specialities"
                    className={`mega-menu ${openMega === "specialities" ? "open" : ""}`}
                    role="region"
                    aria-label="Specialities menu"
                  >
                    <div className="mega-menu-header">
                      <span className="mega-menu-eyebrow">Clinical Specialities</span>
                      <Link href="/specialities" className="mega-menu-viewall" onClick={closeAll}>
                        <span>View all</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                    <div className="mega-grid">
                      {SPECIALITIES_MENU.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="mega-item"
                            style={
                              {
                                "--item-delay": `${idx * 40}ms`,
                                "--item-accent": item.accent,
                              } as React.CSSProperties
                            }
                            onClick={closeAll}
                          >
                            <span className="mega-icon-box">
                              <Icon size={18} />
                            </span>
                            <span>
                              <span className="mega-title block">{item.title}</span>
                              <span className="mega-desc block">{item.desc}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </li>

                {/* Services (Mega Menu) */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.services = el; }}
                  onMouseEnter={() => {
                    setHoveredKey("services");
                    handleMegaEnter("services");
                  }}
                  onMouseLeave={handleMegaLeave}
                >
                  <button
                    type="button"
                    className={`nav-link ${activeKey === "services" ? "active" : ""}`}
                    aria-expanded={openMega === "services"}
                    aria-controls="mega-services"
                    onClick={() =>
                      setOpenMega((prev) => (prev === "services" ? null : "services"))
                    }
                  >
                    <Stethoscope className="nav-icon icon-services" size={15} />
                    <span>Services</span>
                    <ChevronDown
                      size={13}
                      className={`chevron-icon ${openMega === "services" ? "open" : ""}`}
                    />
                  </button>

                  <div
                    id="mega-services"
                    className={`mega-menu ${openMega === "services" ? "open" : ""}`}
                    role="region"
                    aria-label="Services menu"
                  >
                    <div className="mega-menu-header">
                      <span className="mega-menu-eyebrow">PhysioPhy Care Modes</span>
                      <Link href="/#core-services" className="mega-menu-viewall" onClick={closeAll}>
                        <span>Explore care</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                    <div className="mega-grid">
                      {SERVICES_MENU.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="mega-item"
                            style={
                              {
                                "--item-delay": `${idx * 40}ms`,
                                "--item-accent": item.accent,
                              } as React.CSSProperties
                            }
                            onClick={closeAll}
                          >
                            <span className="mega-icon-box">
                              <Icon size={18} />
                            </span>
                            <span>
                              <span className="mega-title block">{item.title}</span>
                              <span className="mega-desc block">{item.desc}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </li>

                {/* App (Moved inside the pill) */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.app = el; }}
                  onMouseEnter={() => setHoveredKey("app")}
                >
                  <Link
                    href="/physiophy-app"
                    className={`nav-link ${activeKey === "app" ? "active" : ""}`}
                    onClick={closeAll}
                  >
                    <Smartphone className="nav-icon icon-app" size={15} />
                    <span>App</span>
                  </Link>
                </li>

                {/* Contact */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.contact = el; }}
                  onMouseEnter={() => setHoveredKey("contact")}
                >
                  {isHomePage ? (
                    <a
                      href="#contact"
                      className={`nav-link ${activeKey === "contact" ? "active" : ""}`}
                      onClick={closeAll}
                    >
                      <Phone className="nav-icon icon-phone" size={15} />
                      <span>Contact</span>
                    </a>
                  ) : (
                    <Link
                      href="/pages/Contact"
                      className={`nav-link ${activeKey === "contact" ? "active" : ""}`}
                      onClick={closeAll}
                    >
                      <Phone className="nav-icon icon-phone" size={15} />
                      <span>Contact</span>
                    </Link>
                  )}
                </li>

                {/* FAQs */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.faqs = el; }}
                  onMouseEnter={() => setHoveredKey("faqs")}
                >
                  <Link
                    href="/pages/FAQ"
                    className={`nav-link ${activeKey === "faqs" ? "active" : ""}`}
                    onClick={closeAll}
                  >
                    <HelpCircle className="nav-icon icon-faq" size={15} />
                    <span>FAQs</span>
                  </Link>
                </li>

                {/* Media */}
                <li
                  className="nav-item"
                  ref={(el) => { itemRefs.current.media = el; }}
                  onMouseEnter={() => setHoveredKey("media")}
                >
                  <Link
                    href="/media"
                    className={`nav-link ${activeKey === "media" ? "active" : ""}`}
                    onClick={closeAll}
                  >
                    <LucideImage className="nav-icon icon-media" size={15} />
                    <span>Media</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right: Call Now Tooltip Button + Magnetic Book Now CTA */}
            <div className="nav-actions">
              <div className="call-btn-wrap">
                <a
                  href="tel:+919970127614"
                  className="call-icon-btn"
                  aria-label="Call PhysioPhy at +91 99701 27614"
                >
                  <Phone size={15} />
                </a>
                <span className="call-tooltip" role="tooltip">
                  Call +91 99701 27614
                </span>
              </div>

              <div className="nav-cta-wrap">
                {isHomePage ? (
                  <a
                    href="#bookappoitment"
                    className="nav-cta"
                    onClick={closeAll}
                    onMouseMove={handleCtaMove}
                    onMouseLeave={resetCta}
                    style={{
                      transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                    }}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="nav-cta-arrow" size={15} />
                  </a>
                ) : (
                  <Link
                    href="/pages/appointment"
                    className="nav-cta"
                    onClick={closeAll}
                    onMouseMove={handleCtaMove}
                    onMouseLeave={resetCta}
                    style={{
                      transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                    }}
                  >
                    <span>Book Now</span>
                    <ArrowRight className="nav-cta-arrow" size={15} />
                  </Link>
                )}
              </div>
            </div>

            {/* Mobile Compact Controls */}
            <div className="mobile-controls">
              {isHomePage ? (
                <a
                  href="#bookappoitment"
                  className="mobile-book-icon"
                  aria-label="Book Appointment"
                  onClick={closeAll}
                >
                  <Calendar size={17} />
                </a>
              ) : (
                <Link
                  href="/pages/appointment"
                  className="mobile-book-icon"
                  aria-label="Book Appointment"
                  onClick={closeAll}
                >
                  <Calendar size={17} />
                </Link>
              )}

              <button
                type="button"
                className={`hamburger ${mobileOpen ? "active" : ""}`}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-overlay"
              >
                <span className="ham-line" />
                <span className="ham-line" />
                <span className="ham-line" />
              </button>
            </div>
          </div>

          {/* Bottom Scroll Progress Bar */}
          <div className="scroll-progress-track" aria-hidden="true">
            <div
              className="scroll-progress-bar"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Glass Overlay */}
      <div
        id="mobile-nav-overlay"
        className={`mobile-overlay ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-nav-list">
          <li className="mobile-nav-item" style={{ "--stagger": "0ms" } as React.CSSProperties}>
            <Link href="/" className="mobile-link" onClick={closeAll}>
              <span className="mobile-link-left">
                <Home size={18} className="text-[#6c68dd]" />
                <span>Home</span>
              </span>
            </Link>
          </li>

          {/* Specialities Accordion */}
          <li className="mobile-nav-item" style={{ "--stagger": "60ms" } as React.CSSProperties}>
            <button
              type="button"
              className="mobile-accordion-btn"
              aria-expanded={mobileAccordion === "specialities"}
              onClick={() =>
                setMobileAccordion((prev) => (prev === "specialities" ? null : "specialities"))
              }
            >
              <span className="mobile-link-left">
                <Activity size={18} className="text-[#6c68dd]" />
                <span>Specialities</span>
              </span>
              <ChevronDown
                size={18}
                className={`chevron-icon ${mobileAccordion === "specialities" ? "open" : ""}`}
              />
            </button>
            {mobileAccordion === "specialities" && (
              <div className="mobile-accordion-panel">
                {SPECIALITIES_MENU.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="mobile-sub-link"
                      onClick={closeAll}
                    >
                      <Icon size={16} />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </li>

          {/* Services Accordion */}
          <li className="mobile-nav-item" style={{ "--stagger": "120ms" } as React.CSSProperties}>
            <button
              type="button"
              className="mobile-accordion-btn"
              aria-expanded={mobileAccordion === "services"}
              onClick={() =>
                setMobileAccordion((prev) => (prev === "services" ? null : "services"))
              }
            >
              <span className="mobile-link-left">
                <Stethoscope size={18} className="text-[#6c68dd]" />
                <span>Services</span>
              </span>
              <ChevronDown
                size={18}
                className={`chevron-icon ${mobileAccordion === "services" ? "open" : ""}`}
              />
            </button>
            {mobileAccordion === "services" && (
              <div className="mobile-accordion-panel">
                {SERVICES_MENU.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="mobile-sub-link"
                      onClick={closeAll}
                    >
                      <Icon size={16} />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </li>

          <li className="mobile-nav-item" style={{ "--stagger": "180ms" } as React.CSSProperties}>
            <Link href="/physiophy-app" className="mobile-link" onClick={closeAll}>
              <span className="mobile-link-left">
                <Smartphone size={18} className="text-[#6c68dd]" />
                <span>PhysioPhy App</span>
              </span>
            </Link>
          </li>

          <li className="mobile-nav-item" style={{ "--stagger": "240ms" } as React.CSSProperties}>
            <Link href="/pages/Contact" className="mobile-link" onClick={closeAll}>
              <span className="mobile-link-left">
                <Phone size={18} className="text-[#6c68dd]" />
                <span>Contact</span>
              </span>
            </Link>
          </li>

          <li className="mobile-nav-item" style={{ "--stagger": "300ms" } as React.CSSProperties}>
            <Link href="/pages/FAQ" className="mobile-link" onClick={closeAll}>
              <span className="mobile-link-left">
                <HelpCircle size={18} className="text-[#6c68dd]" />
                <span>FAQs</span>
              </span>
            </Link>
          </li>

          <li className="mobile-nav-item" style={{ "--stagger": "360ms" } as React.CSSProperties}>
            <Link href="/media" className="mobile-link" onClick={closeAll}>
              <span className="mobile-link-left">
                <LucideImage size={18} className="text-[#6c68dd]" />
                <span>Media</span>
              </span>
            </Link>
          </li>
        </ul>

        {/* Sticky Bottom Book Now CTA */}
        <div className="mobile-sticky-footer">
          {isHomePage ? (
            <a href="#bookappoitment" className="mobile-sticky-cta" onClick={closeAll}>
              <Calendar size={18} />
              <span>Book Now</span>
              <ArrowRight size={17} />
            </a>
          ) : (
            <Link href="/pages/appointment" className="mobile-sticky-cta" onClick={closeAll}>
              <Calendar size={18} />
              <span>Book Now</span>
              <ArrowRight size={17} />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
