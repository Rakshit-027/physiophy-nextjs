"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link"; // Use Next.js Link for navigation
import Image from "next/image"; // Use next/image for optimized images
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import "./Docinfo.css";

// Define interface for doctor data
interface Doctor {
  id: number;
  name: string;
  roleone: string;
  roletwo: string;
  rolethree: string;
  image: string;
  specialties: string[];
  slug: string;
}

const Docinfo = () => {
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxTranslate, setMaxTranslate] = useState(1860);
  const [sidePad, setSidePad] = useState(42);
  const { scrollYProgress } = useScroll({
    target: mobileScrollRef,
    offset: ["start start", "end end"],
  });
  const [activeMobileCard, setActiveMobileCard] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      if (trackRef.current && mobileScrollRef.current) {
        const vw = mobileScrollRef.current.clientWidth;
        const pad = Math.max((vw - 290) / 2, 16);
        setSidePad(pad);
        // Wait a frame for sidePad to apply or compute directly from card stride
        const stride = (doctors.length - 1) * (290 + 20);
        setMaxTranslate(Math.max(stride, 0));
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const revealDelay = (ms: number) =>
    ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

  const doctors: Doctor[] = [
    {
      id: 3,
      name: "DR. TANVI KATARIYA",
      roleone: "FOUNDER",
      roletwo: "SENIOR NEURO PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(1).png",
      specialties: ["Trichology", "Hair Transplant", "Dermatology"],
      slug: "DrTanvi",
    },
    {
      id: 4,
      name: "DR. URVASHI GAHUKAR",
      roleone: "SHRIKRISHNA NAGAR BRANCH HEAD",
      roletwo: "ORTHO CONSULTANT PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider/docs/cropped_image%20(2).png",
      specialties: ["Trichology", "Hair Transplant", "Dermatology"],
      slug: "DrUrvashi",
    },
    {
      id: 5,
      name: "DR. ANKIT TELANG",
      roleone: "CONSULTANT",
      roletwo: "PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "/DrAnkit.png",
      specialties: ["Physiotherapy", "Rehabilitation"],
      slug: "DrAnkit",
    },
    {
      id: 6,
      name: "DR. TEJAS RATHOD",
      roleone: "BPT",
      roletwo: "PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "/doctors/dr-tejas-rathod.png",
      specialties: ["Neuro Rehabilitation", "Stroke Rehab", "Orthopaedic Rehabilitation"],
      slug: "DrTejas",
    },
    {
      id: 7,
      name: "DR. APURVA TELTUMBADE",
      roleone: "BPT",
      roletwo: "PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "/doctors/dr-apurva-teltumbade.png",
      specialties: ["Customized Patient Care", "Rehabilitation", "Home Physiotherapy"],
      slug: "DrApurva",
    },
    {
      id: 8,
      name: "DR. SWEJAL WANKHADE",
      roleone: "BPT",
      roletwo: "PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "/doctors/dr-swejal-wankhade.png",
      specialties: ["Kinesio Taping", "Cupping Therapy", "IASTM", "Paediatric & Neuro Rehab"],
      slug: "DrSwejal",
    },
    {
      id: 9,
      name: "DR. HARSHADA BAWANTHADE",
      roleone: "BPT",
      roletwo: "PHYSIOTHERAPIST",
      rolethree: "PHYSIOPHY",
      image: "/doctors/dr-harshada-bawanthade.png",
      specialties: ["Dry Needling", "NDT/Bobath", "Cupping Therapy", "IASTM"],
      slug: "DrHarshada",
    },
  ];

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.round(latest * (doctors.length - 1));
    setActiveMobileCard(idx);
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  return (
    <>
      <div className="docinfo-container">
        <div className="docinfo-header hidden md:block">
          <span className="docinfo-subtitle-accent">Our Team</span>
          <h2 className="docinfo-title">MEET OUR EXPERTS</h2>
          <div className="docinfo-decorative-line">
            <span className="docinfo-line-left"></span>
            <span className="docinfo-diamond"></span>
            <span className="docinfo-line-right"></span>
          </div>
        </div>

        {/* Desktop Grid (unchanged) */}
        <div className="docinfo-cards-container hidden md:flex">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="docinfo-card card"
              data-reveal="up"
              style={revealDelay(Math.min(index, 5) * 70)}
            >
              <div className="blob" />
              <div className="bg" />
              <div className="card-content">
                <div className="docinfo-image-wrapper">
                  <div className="docinfo-image-container">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      width={300}
                      height={300}
                      className="docinfo-image"
                    />
                    <div className="docinfo-image-overlay"></div>
                  </div>
                </div>
                <div className="docinfo-content">
                  <h4 className="docinfo-doctor-name">{doctor.name}</h4>
                  <p className="docinfo-doctor-role-1">{doctor.roleone}</p>
                  <p className="docinfo-doctor-role-2">{doctor.roletwo}</p>
                  <p className="docinfo-doctor-role">{doctor.rolethree}</p>
                  <Link href={`/Doctors/${doctor.slug}`} className="docinfo-view-more">
                    <span>VIEW MORE</span>
                    <svg className="docinfo-arrow" viewBox="0 0 24 24">
                      <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Only: Vertical-Scroll-Driven Horizontal Carousel */}
        <section ref={mobileScrollRef} className="md:hidden relative h-[230vh]">
          <div className="sticky top-16 h-[calc(100svh-4rem)] flex flex-col justify-evenly overflow-hidden py-2">
            {/* Mobile Sticky Header */}
            <div className="text-center px-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6c68dd] block mb-1">
                Our Team
              </span>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                MEET OUR EXPERTS
              </h2>
            </div>

            <motion.div
              ref={trackRef}
              style={{ x, paddingLeft: sidePad, paddingRight: sidePad }}
              className="flex w-max items-center gap-5 will-change-transform"
            >
              {doctors.map((doctor, index) => {
                const isActive = activeMobileCard === index;
                return (
                  <div
                    key={doctor.id}
                    className={`relative shrink-0 w-[290px] rounded-3xl bg-white/95 backdrop-blur-md border transition-all duration-300 overflow-hidden ${
                      isActive
                        ? "border-[#6c68dd]/60 scale-100 opacity-100 shadow-[0_20px_45px_-12px_rgba(108,104,221,0.32)]"
                        : "border-[#dcdaff]/70 scale-[0.94] opacity-75 shadow-md"
                    }`}
                  >
                    {/* Top brand gradient accent */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#6c68dd] via-[#8b5cf6] to-[#22c55e]" />

                    {/* Editorial Number Watermark */}
                    <span className="absolute top-3 right-4 text-4xl font-black text-[#6c68dd]/12 select-none pointer-events-none">
                      0{index + 1}
                    </span>

                    <div className="p-6 pt-7 flex flex-col items-center text-center">
                      {/* Portrait with brand ring */}
                      <div className="relative w-36 h-36 rounded-full p-1 bg-gradient-to-br from-[#6c68dd] to-[#22c55e] shadow-md mb-4">
                        <div className="w-full h-full rounded-full overflow-hidden bg-white">
                          <Image
                            src={doctor.image}
                            alt={doctor.name}
                            width={300}
                            height={300}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <h4 className="text-lg font-extrabold text-gray-900 tracking-tight mb-1">
                        {doctor.name}
                      </h4>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-[#f0f0ff] text-[#6c68dd] border border-[#dcdaff] mb-2">
                        {doctor.roleone}
                      </span>
                      <p className="text-xs font-semibold text-gray-600 mb-0.5">
                        {doctor.roletwo}
                      </p>
                      <p className="text-[11px] font-bold tracking-widest text-emerald-600 uppercase mb-5">
                        {doctor.rolethree}
                      </p>

                      <Link
                        href={`/Doctors/${doctor.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#6c68dd] to-[#5550cc] shadow-sm active:scale-95 transition-transform"
                      >
                        <span>View Profile</span>
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Progress Indicator Pill */}
            <div className="flex items-center justify-center">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#dcdaff] shadow-xs">
                <span className="text-[11px] font-black text-[#6c68dd] tabular-nums">
                  0{activeMobileCard + 1} / 0{doctors.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {doctors.map((d, i) => (
                    <span
                      key={d.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeMobileCard === i
                          ? "w-5 bg-[#6c68dd]"
                          : "w-1.5 bg-[#dcdaff]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};




export default Docinfo;