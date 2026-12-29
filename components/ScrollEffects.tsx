"use client";

import { useEffect } from "react";

const NAV_HEIGHT = 72; // matches the sticky header (h-18)

/**
 * 1. Fades and slides elements marked data-reveal into view as they scroll in.
 * 2. On laptops and desktops, each wheel or trackpad scroll glides to the next
 *    section marked data-snap. A section taller than the screen scrolls normally
 *    until its end, then the next scroll moves on.
 * Nothing happens with "reduce motion" switched on, and without JavaScript the
 * page simply scrolls and shows everything.
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // --- Scroll-in animations ---
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.dataset.reveal) el.style.transitionDelay = `${el.dataset.reveal}ms`;
      observer.observe(el);
    });

    // --- One section per scroll (mouse or trackpad on a large screen) ---
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const sections = () => [...document.querySelectorAll<HTMLElement>("[data-snap]")];
    const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    const usable = () => window.innerHeight - NAV_HEIGHT;

    let busyUntil = 0;
    let lastWheel = 0;

    const onWheel = (e: WheelEvent) => {
      if (!desktop.matches || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      // While gliding, and while a trackpad's momentum is still arriving, swallow the scroll.
      if (now < busyUntil || (busyUntil && gap < 120)) {
        e.preventDefault();
        return;
      }

      const list = sections();
      const y = window.scrollY;
      let i = 0;
      list.forEach((s, idx) => {
        if (topOf(s) <= y + 4) i = idx;
      });
      const current = list[i];
      const top = topOf(current);
      const bottom = top + current.offsetHeight;
      const down = e.deltaY > 0;

      let target: number | null = null;
      if (down) {
        if (bottom - (y + usable()) > 4) return; // more of this section below: scroll normally
        if (i + 1 < list.length) target = topOf(list[i + 1]);
      } else {
        if (y - top > 4) return; // inside a tall section: scroll normally back to its top
        if (i > 0) {
          const prev = list[i - 1];
          const prevTop = topOf(prev);
          // Going back into a tall section lands on its end, not its start.
          target = prev.offsetHeight > usable() ? prevTop + prev.offsetHeight - usable() : prevTop;
        }
      }
      if (target === null) return;

      e.preventDefault();
      busyUntil = now + 850;
      window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
    };

    const enable = () => root.classList.toggle("section-scroll", desktop.matches);
    enable();
    desktop.addEventListener("change", enable);
    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", enable);
      window.removeEventListener("wheel", onWheel);
      root.classList.remove("section-scroll");
    };
  }, []);

  return null;
}
