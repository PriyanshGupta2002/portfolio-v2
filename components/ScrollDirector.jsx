"use client";

import { useEffect } from "react";

const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/**
 * One shared frame loop drives every scroll stage on the page.
 * Styles are written directly to DOM nodes so scrolling never triggers
 * React state updates.
 */
export default function ScrollDirector() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const stages = Array.from(document.querySelectorAll("[data-scroll-stage]"));
    if (!stages.length) return undefined;

    let raf = 0;
    let lastPageProgress = -1;

    const update = () => {
      const vh = window.innerHeight;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      );
      const pageProgress = clamp(window.scrollY / maxScroll);
      const roundedPage = Number(pageProgress.toFixed(3));
      if (roundedPage !== lastPageProgress) {
        lastPageProgress = roundedPage;
        document.documentElement.style.setProperty(
          "--page-progress",
          pageProgress.toFixed(4)
        );
      }

      for (const stage of stages) {
        const rect = stage.getBoundingClientRect();
        const mode = stage.dataset.scrollStage;
        const isPinned = mode === "pin" || mode === "reel";
        const progress = isPinned
          ? clamp(-rect.top / Math.max(1, rect.height - vh))
          : clamp(-rect.top / Math.max(1, rect.height));

        const rounded = progress.toFixed(3);
        if (stage.dataset.progress !== rounded) {
          stage.dataset.progress = rounded;
          stage.style.setProperty("--scroll-progress", progress.toFixed(4));
        }

        if (mode === "reel") {
          const track = stage.querySelector("[data-reel-track]");
          if (track && vh > 0) {
            const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
            track.style.transform = `translate3d(${(-progress * maxX).toFixed(1)}px, 0, 0)`;
          }
        }

        const steps = stage.querySelectorAll("[data-scroll-step]");
        if (steps.length) {
          const active = Math.min(
            steps.length - 1,
            Math.floor(progress * steps.length)
          );
          if (stage.dataset.activeStep !== String(active)) {
            stage.dataset.activeStep = String(active);
            steps.forEach((step, index) => {
              step.classList.toggle("is-active", index === active);
              step.classList.toggle("is-past", index < active);
            });
          }
        }
      }

      raf = window.requestAnimationFrame(update);
    };

    raf = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return null;
}
