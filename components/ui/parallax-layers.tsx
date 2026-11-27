"use client";

import React, { createContext, useContext, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxContextValue {
  scrollYProgress: MotionValue<number>;
  reducedMotion: boolean;
}

const ParallaxContext = createContext<ParallaxContextValue | null>(null);

interface ParallaxLayersProps {
  children: React.ReactNode;
  className?: string;
  /** "hero" tracks from top-of-viewport exit; "section" tracks full viewport traversal */
  mode?: "hero" | "section";
}

export function ParallaxLayers({
  children,
  className,
  mode = "section",
}: ParallaxLayersProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: mode === "hero" ? ["start start", "end start"] : ["start end", "end start"],
  });

  return (
    <ParallaxContext.Provider value={{ scrollYProgress, reducedMotion }}>
      <div ref={containerRef} className={cn("relative", className)}>
        {children}
      </div>
    </ParallaxContext.Provider>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in pixels from start to end of scroll range */
  offset?: [number, number];
}

export function ParallaxLayer({
  children,
  className,
  offset = [-20, 20],
}: ParallaxLayerProps) {
  const ctx = useContext(ParallaxContext);
  const fallbackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = ctx?.reducedMotion ?? false;

  const { scrollYProgress: localProgress } = useScroll({
    target: fallbackRef,
    offset: ["start end", "end start"],
  });

  const progress = ctx?.scrollYProgress ?? localProgress;
  const y = useTransform(progress, [0, 1], reducedMotion ? [0, 0] : offset);

  return (
    <motion.div
      ref={fallbackRef}
      style={{ y }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
