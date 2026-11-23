"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Central Framer Motion configuration.
 *
 * `reducedMotion="user"` makes every motion component respect the operating
 * system's "Reduce motion" preference automatically. Opacity transitions keep
 * working while transform / layout animations are skipped.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
