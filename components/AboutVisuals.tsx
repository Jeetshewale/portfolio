"use client";

import { useEffect, useRef, useState } from "react";

// The About me journey. When it scrolls into view, the line draws downward and each
// step appears in turn; the "Now" dot keeps pulsing.

const steps = [
  { year: "2021", title: "Started at VIT Chennai", body: "Integrated M.Tech in Computer Science, Business Analytics" },
  { year: "2023", title: "Led and collaborated", body: "Advisory board at Swarajya; social impact work at Enactus" },
  { year: "2026", title: "Graduated and taught", body: "Trained 30+ learners in Generative AI at NxtWave" },
  { year: "Now", title: "Building", body: "AI and data products, and looking for my next role" },
];

const STEP_DELAY = 450; // ms between steps
const LINE_MS = STEP_DELAY * steps.length;

export function JourneyTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // With "reduce motion" on, everything simply shows.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setStarted(true), 0);
      return () => clearTimeout(t);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect(); // play once
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex h-full flex-col justify-center rounded-xl border border-line bg-paper p-6 shadow-card sm:p-7">
      <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">My journey</p>

      <ol className="relative mt-5 space-y-5 pl-6">
        {/* Faint track, and the line that draws down over it */}
        <span className="absolute top-1 bottom-1 left-0 w-0.5 rounded bg-line" aria-hidden="true" />
        <span
          className="absolute top-1 bottom-1 left-0 w-0.5 origin-top rounded bg-mint transition-transform ease-out motion-reduce:transition-none"
          style={{ transform: started ? "scaleY(1)" : "scaleY(0)", transitionDuration: `${LINE_MS}ms` }}
          aria-hidden="true"
        />

        {steps.map((s, i) => {
          const last = i === steps.length - 1;
          const delay = `${i * STEP_DELAY + 150}ms`;
          return (
            <li
              key={s.year}
              className="relative transition-all duration-700 ease-out motion-reduce:transition-none"
              style={{
                opacity: started ? 1 : 0,
                transform: started ? "none" : "translateX(-12px)",
                transitionDelay: delay,
              }}
            >
              {/* The dot pops in as the line reaches it */}
              <span
                className="absolute top-1 -left-[31px] grid size-4 place-items-center transition-transform duration-500 motion-reduce:transition-none"
                style={{
                  transform: started ? "scale(1)" : "scale(0)",
                  transitionDelay: delay,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                aria-hidden="true"
              >
                {last && started && (
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                )}
                <span className={`relative size-4 rounded-full ring-4 ring-paper ${last ? "bg-accent" : "bg-mint"}`} />
              </span>
              <p className="text-sm font-bold text-accent">{s.year}</p>
              <p className="font-semibold text-ink">{s.title}</p>
              <p className="text-sm leading-snug text-muted">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
