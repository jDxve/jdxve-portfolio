"use client";

import { useEffect, useState } from "react";

const PHRASES: [string, string][] = [
  ["Ships", "Fast!!!"],
  ["Clean", "Code!!!"],
  ["Built", "To Scale!!!"],
];

/**
 * Clean, zero-jump handwritten typing animation:
 * - Left-aligned fixed box so typed characters never shift horizontally
 * - Fixed 2-line height so lines never bounce vertically
 * - Solid thin ink caret while typing, smooth blink while resting
 */
export default function ScriptTypewriter() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(
    PHRASES[0][0].length + PHRASES[0][1].length
  );
  const [deleting, setDeleting] = useState(false);

  const [l1, l2] = PHRASES[phraseIdx];
  const totalLen = l1.length + l2.length;

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let delay = deleting ? 30 : 68;
    if (!deleting && charIdx === totalLen) delay = 2400;
    else if (deleting && charIdx === 0) delay = 260;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIdx < totalLen) {
          setCharIdx((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (charIdx > 0) {
          setCharIdx((c) => c - 1);
        } else {
          setDeleting(false);
          setPhraseIdx((i) => (i + 1) % PHRASES.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phraseIdx, charIdx, deleting, totalLen]);

  const typed1 = l1.slice(0, Math.min(charIdx, l1.length));
  const typed2 = charIdx > l1.length ? l2.slice(0, charIdx - l1.length) : "";
  const onSecondLine = charIdx > l1.length;
  const isResting = !deleting && charIdx === totalLen;

  const caret = (
    <span
      aria-hidden="true"
      className={`inline-block w-[1.5px] h-[0.76em] ml-[6px] align-baseline bg-ink/75 ${
        isResting ? "animate-pulse" : ""
      }`}
    />
  );

  return (
    <div
      className="w-[155px] text-left text-3xl sm:text-4xl leading-[0.92] text-ink"
      style={{ fontFamily: "var(--font-script)" }}
    >
      <span className="block h-[0.96em] whitespace-nowrap">
        {typed1}
        {!onSecondLine && caret}
      </span>
      <span className="block h-[0.96em] whitespace-nowrap">
        {typed2}
        {onSecondLine && caret}
      </span>
    </div>
  );
}
