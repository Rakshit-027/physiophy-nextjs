"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image"; // Use next/image for optimized images
import { useReducedMotion } from "framer-motion";
import "./InfiniteCardSlider.css";

// Define interface for card data
interface Card {
  id: number;
  image: string;
}

const sampleCards: Card[] = [
  { id: 1, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//DSC05364.JPG" },
  { id: 3, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//Photos%203.jpg" },
  { id: 4, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//Photos%209.jpg" },
  { id: 5, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%203.26.45%20PM%20(1).jpeg" },
  { id: 6, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%204.34.13%20PM%20(1).jpeg" },
  { id: 8, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%204.36.46%20PM.jpeg" },
  { id: 9, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-05-17%20at%205.23.50%20PM.jpeg" },
  { id: 10, image: "https://zlmsmdibvnnhxthvdhhf.supabase.co/storage/v1/object/public/ScrollSlider//WhatsApp%20Image%202024-06-06%20at%2012.16.48%20AM.jpeg" },
];

const InfiniteCardSlider = () => {
  const [translate, setTranslate] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const cardWidth = 220; // Card width + margin (200px + 20px)
  const totalWidth = cardWidth * sampleCards.length;
  const extendedCards = [...sampleCards, ...sampleCards];

  // Do not run the marquee while it is off-screen (or when motion is reduced).
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused || prefersReduced) return;

    const interval = window.setInterval(() => {
      setTranslate((prev) => (prev - cardWidth) % totalWidth);
    }, 1500);

    return () => window.clearInterval(interval);
  }, [cardWidth, isPaused, isVisible, prefersReduced, totalWidth]);

  return (
    <div
      ref={containerRef}
      className="infinite-slider-container"
      data-reveal="fade"
      aria-label="PhysioPhy clinic and recovery gallery"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="infinite-slider-track"
        style={{ transform: `translateX(${translate}px)` }}
      >
        {extendedCards.map((card, index) => (
          <div key={index} className="infinite-slider-card">
            <Image
              src={card.image}
              alt={`Slide ${index}`}
              width={200} // Adjust based on your design
              height={200} // Adjust based on your design
              className="infinite-slider-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteCardSlider;