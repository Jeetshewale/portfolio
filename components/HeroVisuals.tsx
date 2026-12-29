"use client";

import { useEffect, useState } from "react";

// The hero's code window. The code types itself out, then "runs" and prints its result.

const K = "text-accent"; // keywords
const S = "text-emerald-400"; // strings
const F = "text-sky-400"; // names
const C = "text-muted"; // prompt

type Segment = [text: string, className?: string];

const CODE: Segment[][] = [
  [["class", K], [" "], ["Vishwajeet", F], [":"]],
  [["    role = "], ['"AI & Data Analytics"', S]],
  [["    degree = "], ['"M.Tech CS, Business Analytics"', S]],
  [["    based_in = "], ['"India"', S]],
  [],
  [["    focus = ["]],
  [["        "], ['"Generative AI"', S], [","]],
  [["        "], ['"AI agents"', S], [","]],
  [["        "], ['"Data analytics"', S], [","]],
  [["    ]"]],
  [],
  [["    "], ["def", K], [" "], ["currently", F], ["(self):"]],
  [["        "], ["return", K], [" "], ['"Building, learning, shipping"', S]],
  [],
  [[">>> Vishwajeet().currently()", C]],
];
const OUTPUT: Segment = ["'Building, learning, shipping'", S];

const lineLength = (line: Segment[]) => line.reduce((n, [t]) => n + t.length, 0) + 1; // +1 for the line break
const TOTAL = CODE.reduce((n, l) => n + lineLength(l), 0);

/** Draws the first `count` characters of the code, keeping each part's colour. */
function renderTyped(count: number) {
  let left = count;
  return CODE.map((line, i) => {
    if (left <= 0) return null;
    const parts = line.map(([text, cls], j) => {
      if (left <= 0) return null;
      const shown = text.slice(0, left);
      left -= text.length;
      return (
        <span key={j} className={cls}>
          {shown}
        </span>
      );
    });
    left -= 1;
    return (
      <span key={i}>
        {parts}
        {left >= 0 ? "\n" : null}
      </span>
    );
  });
}

function renderFull() {
  return [...CODE, [OUTPUT]].map((line, i) => (
    <span key={i}>
      {line.map(([text, cls], j) => (
        <span key={j} className={cls}>
          {text}
        </span>
      ))}
      {"\n"}
    </span>
  ));
}

const PRE =
  "p-5 font-mono text-[12.5px] leading-6 sm:p-6 sm:text-[14px] sm:leading-6 lg:py-[clamp(0.75rem,2.4svh,1.5rem)] lg:text-[clamp(12px,1.85svh,14px)] lg:leading-[clamp(1.05rem,3svh,1.5rem)]";

export function CodeWindowVisual() {
  const [typed, setTyped] = useState(0);
  const [showOutput, setShowOutput] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // People who prefer less motion see the finished code straight away.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => {
        setTyped(TOTAL);
        setShowOutput(true);
      }, 0);
      return () => clearTimeout(timer);
    }
    let count = 0;
    const step = () => {
      count += 1;
      setTyped(count);
      if (count < TOTAL) {
        timer = setTimeout(step, 22 + Math.random() * 30); // a little uneven, like real typing
      } else {
        timer = setTimeout(() => setShowOutput(true), 500); // the "run" pause
      }
    };
    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, []);

  const done = typed >= TOTAL;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-card">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 font-mono text-sm text-muted">about_me.py</span>
      </div>
      <pre className={`relative flex-1 overflow-x-auto text-body ${PRE}`}>
        {/* Screen readers get the whole code at once. */}
        <span className="sr-only">
          {CODE.map((l) => l.map(([t]) => t).join("")).join("\n")}
          {"\n"}
          {OUTPUT[0]}
        </span>
        {/* The finished code, invisible, keeps the window's size steady while typing. */}
        <code className="invisible block" aria-hidden="true">
          {renderFull()}
        </code>
        {/* The typed layer on top, with a blinking cursor. */}
        <code className={`absolute inset-0 block ${PRE}`} aria-hidden="true">
          {renderTyped(typed)}
          {showOutput && <span className={OUTPUT[1]}>{OUTPUT[0]}</span>}
          <span
            className={`ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent ${done ? "animate-pulse" : ""}`}
          />
        </code>
      </pre>
    </div>
  );
}
