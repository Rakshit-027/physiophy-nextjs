"use client";

import React, { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "cta" | "card" | "hidden";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let pressed = false;
    let mode: CursorMode = "default";
    let cardLabel = "";
    let rafId = 0;

    const applyVisuals = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      const label = labelRef.current;
      if (!dot || !ring || !label) return;

      const opacity = !visible || mode === "hidden" ? "0" : "1";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      if (mode === "cta") {
        ring.style.width = "42px";
        ring.style.height = "42px";
        ring.style.borderColor = "rgba(34, 197, 94, 0.75)";
        ring.style.backgroundColor = "rgba(34, 197, 94, 0.12)";
        dot.style.backgroundColor = "#22c55e";
      } else if (mode === "card") {
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.borderColor = "rgba(108, 104, 221, 0.75)";
        ring.style.backgroundColor = "rgba(108, 104, 221, 0.14)";
        dot.style.backgroundColor = "#6c68dd";
      } else if (mode === "link") {
        ring.style.width = "40px";
        ring.style.height = "40px";
        ring.style.borderColor = "rgba(108, 104, 221, 0.7)";
        ring.style.backgroundColor = "rgba(108, 104, 221, 0.1)";
        dot.style.backgroundColor = "#6c68dd";
      } else {
        ring.style.width = "28px";
        ring.style.height = "28px";
        ring.style.borderColor = "rgba(108, 104, 221, 0.38)";
        ring.style.backgroundColor = "rgba(108, 104, 221, 0.06)";
        dot.style.backgroundColor = "#6c68dd";
      }

      if (mode === "card" && cardLabel) {
        label.textContent = cardLabel;
        label.style.opacity = "1";
      } else {
        label.textContent = "";
        label.style.opacity = "0";
      }
    };

    const detectTargetMode = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        mode = "default";
        cardLabel = "";
        applyVisuals();
        return;
      }

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        mode = "hidden";
        cardLabel = "";
        applyVisuals();
        return;
      }

      const cardEl = target.closest(".docinfo-card, [data-cursor]");
      if (cardEl) {
        mode = "card";
        cardLabel = cardEl.getAttribute("data-cursor") || "View";
        applyVisuals();
        return;
      }

      const interactiveEl = target.closest("a, button, [role='button']");
      if (interactiveEl) {
        const cls = interactiveEl.className?.toString() || "";
        const href = interactiveEl.getAttribute("href") || "";
        const isGreenCta =
          cls.includes("nav-cta") ||
          cls.includes("22c55e") ||
          cls.includes("emerald") ||
          href.includes("appointment") ||
          href.includes("Bookappoitment") ||
          href.includes("whatsapp");

        mode = isGreenCta ? "cta" : "link";
        cardLabel = "";
        applyVisuals();
        return;
      }

      mode = "default";
      cardLabel = "";
      applyVisuals();
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        applyVisuals();
      }
    };

    const onMouseOver = (e: MouseEvent) => detectTargetMode(e.target);
    const onMouseLeave = () => {
      visible = false;
      applyVisuals();
    };
    const onMouseDown = () => {
      pressed = true;
    };
    const onMouseUp = () => {
      pressed = false;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      const scale = pressed ? 0.84 : 1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Trailing outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border-[1.5px] flex items-center justify-center transition-[width,height,border-color,background-color,opacity] duration-200 ease-out will-change-transform"
        style={{
          width: "28px",
          height: "28px",
          opacity: 0,
          borderColor: "rgba(108, 104, 221, 0.38)",
          backgroundColor: "rgba(108, 104, 221, 0.06)",
        }}
      >
        <span
          ref={labelRef}
          className="text-[10px] font-extrabold uppercase tracking-wider text-[#5550cc] transition-opacity duration-150"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Precision inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full transition-opacity duration-150 will-change-transform"
        style={{
          opacity: 0,
          backgroundColor: "#6c68dd",
        }}
      />
    </div>
  );
}
