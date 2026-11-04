"use client";

import { useEffect } from "react";

/**
 * Single, page-wide IntersectionObserver for scroll reveals.
 *
 * Content is visible by default (SSR / no-JS / crawlers). On mount we mark
 * everything already in the viewport as revealed, *then* arm the reveal CSS,
 * so nothing above the fold ever flickers. Below-the-fold elements with
 * `data-reveal` fade in once as they enter. Users who prefer reduced motion
 * never see hidden states (the CSS is gated by a media query).
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!nodes.length || !("IntersectionObserver" in window)) return;

    const viewportH = window.innerHeight;
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH && rect.bottom > 0) {
        el.setAttribute("data-revealed", "");
      }
    });

    root.classList.add("lp-reveal-armed");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes
      .filter((el) => !el.hasAttribute("data-revealed"))
      .forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("lp-reveal-armed");
    };
  }, []);

  return null;
}
