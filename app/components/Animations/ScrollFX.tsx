"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __physiophyAnimFallback?: number;
  }
}

const REVEAL_SELECTOR = "[data-reveal]";
const PARALLAX_SELECTOR = "[data-parallax]";
const DESKTOP_PARALLAX_MIN_WIDTH = 1024;

/**
 * One lightweight scroll runtime for the whole site.
 *
 * - A single IntersectionObserver reveals every `[data-reveal]` element once.
 *   Elements stay revealed, so scrolling up and down never re-triggers or
 *   flickers an animation.
 * - A MutationObserver picks up content mounted later (route changes, tabs,
 *   filtered lists) without needing to re-render large trees.
 * - A single rAF-throttled scroll listener drives the optional, desktop-only
 *   `[data-parallax]` elements. Mobile and reduced-motion users get none.
 *
 * All visual work is done with opacity/transform CSS. Nothing here reads or
 * writes layout on every frame except the small, viewport-culled parallax
 * batch.
 */
export default function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;

    // The inline head script adds this class only when JS + IntersectionObserver
    // are available. Removing it always restores fully visible content.
    const showEverything = () => {
      root.classList.remove("anim-prime");
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => el.classList.add("is-revealed"));
      document.querySelectorAll<HTMLElement>(PARALLAX_SELECTOR).forEach((el) => {
        el.style.removeProperty("--parallax");
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      showEverything();
      return;
    }

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceQuery.matches) {
      showEverything();
      return;
    }

    root.classList.add("anim-prime");

    const seen = new WeakSet<Element>();
    /** Reveal elements that are registered but not yet visible. */
    const pendingReveal = new Set<Element>();
    const parallaxElements = new Set<HTMLElement>();
    let observer: IntersectionObserver | null = null;

    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-revealed");
            observer?.unobserve(entry.target);
            pendingReveal.delete(entry.target);
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -4% 0px" }
      );
    } catch {
      showEverything();
      return;
    }

    const reveal = (el: Element) => {
      el.classList.add("is-revealed");
      observer?.unobserve(el);
      pendingReveal.delete(el);
    };

    const register = (el: Element) => {
      if (el.hasAttribute("data-reveal") && !seen.has(el)) {
        seen.add(el);
        pendingReveal.add(el);
        observer?.observe(el);
      }
      if (el instanceof HTMLElement && el.hasAttribute("data-parallax")) {
        parallaxElements.add(el);
      }
    };

    /** Collects the reveal elements inside a freshly mounted subtree. */
    const scan = (node: ParentNode) => {
      if (node instanceof Element) register(node);
      node.querySelectorAll?.(`${REVEAL_SELECTOR}, ${PARALLAX_SELECTOR}`).forEach(register);
    };

    /**
     * Reveal anything already at or above the viewport. This covers visitors
     * who scrolled before hydration finished, so no section can ever be left
     * stranded in its hidden state. Reads are batched into one layout pass.
     */
    const revealAlreadyPassed = (candidates: Set<Element>) => {
      if (candidates.size === 0) return;
      const viewportBottom = window.innerHeight;
      const passed: Element[] = [];
      candidates.forEach((el) => {
        if (!el.isConnected) {
          pendingReveal.delete(el);
          return;
        }
        if (el.getBoundingClientRect().top < viewportBottom) passed.push(el);
      });
      passed.forEach(reveal);
    };

    scan(document);
    revealAlreadyPassed(pendingReveal);

    const mutationObserver = new MutationObserver((mutations) => {
      const added = new Set<Element>();
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node as Element);
        });
      }
      // Newly mounted reveal elements that are already on screen do not need
      // to wait for the observer callback.
      pendingReveal.forEach((el) => {
        if (el.isConnected) added.add(el);
      });
      revealAlreadyPassed(added);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    let raf = 0;
    let parallaxEnabled = window.innerWidth >= DESKTOP_PARALLAX_MIN_WIDTH;

    const updateParallax = () => {
      raf = 0;
      if (!parallaxEnabled) return;

      const viewportHeight = window.innerHeight;
      parallaxElements.forEach((el) => {
        if (!el.isConnected) {
          parallaxElements.delete(el);
          return;
        }
        // Skip anything outside the viewport band (plus a small buffer).
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -viewportHeight * 0.15 || rect.top > viewportHeight * 1.15) return;

        const speed = Number.parseFloat(el.dataset.parallax || "0.035");
        const elementCenter = rect.top + rect.height / 2;
        const offset = Math.max(
          -56,
          Math.min(56, (elementCenter - viewportHeight / 2) * speed)
        );
        el.style.setProperty("--parallax", `${offset.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateParallax);
    };

    const onResize = () => {
      parallaxEnabled = window.innerWidth >= DESKTOP_PARALLAX_MIN_WIDTH;
      if (!parallaxEnabled) {
        parallaxElements.forEach((el) => el.style.removeProperty("--parallax"));
      }
      onScroll();
    };

    // A single passive listener (rAF-throttled) serves every parallax element,
    // including ones mounted later by client-side navigation.
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    onScroll();

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        showEverything();
        parallaxEnabled = false;
      }
    };
    reduceQuery.addEventListener?.("change", onReducedMotionChange);

    // The inline fallback timeout is no longer needed once we are observing.
    if (window.__physiophyAnimFallback) {
      window.clearTimeout(window.__physiophyAnimFallback);
      window.__physiophyAnimFallback = undefined;
    }

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduceQuery.removeEventListener?.("change", onReducedMotionChange);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
