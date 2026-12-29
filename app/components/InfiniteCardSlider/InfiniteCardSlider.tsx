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
  { id: 1, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/dsc05364.jpg" },
  { id: 3, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/photos-3.jpg" },
  { id: 4, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/photos-9.jpg" },
  { id: 5, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/whatsapp-image-2024-05-17-at-3-26-45-pm-1.jpeg" },
  { id: 6, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/whatsapp-image-2024-05-17-at-4-34-13-pm-1.jpeg" },
  { id: 8, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/whatsapp-image-2024-05-17-at-4-36-46-pm.jpeg" },
  { id: 9, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/whatsapp-image-2024-05-17-at-5-23-50-pm.jpeg" },
  { id: 10, image: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/scrollslider/whatsapp-image-2024-06-06-at-12-16-48-am.jpeg" },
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