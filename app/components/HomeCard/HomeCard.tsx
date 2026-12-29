"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import Image from "next/image";
import "./HomeCard.css";

// Define interface for images array
interface SlideImage {
  src: string;
  alt: string;
}

const HomeCard = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const controls = useAnimation();
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const updateWidth = () => {
      if (trackRef.current) {
        setTrackWidth(trackRef.current.scrollWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Only animate the marquee while it is actually on screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const animateSlider = async () => {
      if (!trackWidth || !trackRef.current) return;

      if (!isPaused && isInView && !prefersReduced) {
        await controls.start({
          x: [0, -trackWidth / 2],
          transition: {
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          },
        });
      } else {
        controls.stop();
      }
    };

    animateSlider();
  }, [controls, isPaused, isInView, prefersReduced, trackWidth]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    controls.stop();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
  };

  const images: SlideImage[] = [
    { src: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/media/celeb/with-dr-ali-irani-1.jpg", alt: "Slide 1" },
    { src: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/media/celeb/with-paresh-rawal-1.jpg", alt: "Slide 2" },
    { src: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/media/celeb/dr-tanu-jain-1.jpg", alt: "Slide 3" },
    { src: "https://pub-a7f45f6876d940e886d6fcc8881a4610.r2.dev/supabase/media/celeb/with-dr-velumani-sir-1.jpg", alt: "Slide 4" },
  ];

  return (
    <div className="home-card-slider-container" ref={containerRef}>
      <motion.div
        ref={trackRef}
        className={`home-card-slider-track ${isPaused ? "home-card-paused" : ""}`}
        animate={controls}
        onMouseEnter={() => !isMobile && setIsPaused(true)}
        onMouseLeave={() => !isMobile && setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        drag={isMobile ? "x" : false}
        dragConstraints={{
          left: -(trackWidth / 2) || -500,
          right: 0,
        }}
        dragElastic={0.2}
        dragMomentum={false}
        style={{
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
          msUserSelect: "none",
        }}
      >
        {[...images, ...images].map((image, index) => (
          <motion.div
            key={index}
            className="home-card-item"
            whileHover={isMobile ? {} : { scale: 1.05, zIndex: 10 }}
            initial={{ scale: 1 }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={300} // Adjust based on your design
              height={300} // Adjust based on your design
              className="home-card-image"
              draggable="false"
              onDragStart={(e) => e.preventDefault()}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default HomeCard;