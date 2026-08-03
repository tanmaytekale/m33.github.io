"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** ms to wait, once in view, before this word starts decoding */
  delay?: number;
  /** ms between each character locking in */
  step?: number;
};

/**
 * A word that decodes out of scrambled characters into itself once it
 * scrolls into view — and again on hover. The site's "signal" motif (the
 * hero's orbiting nodes) rendered as text instead of an SVG.
 */
export default function ScrambleText({
  text,
  className,
  delay = 0,
  step = 45,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [display, setDisplay] = useState(text);
  const runToken = useRef(0);

  function decode() {
    const token = ++runToken.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }
    let revealed = 0;
    const timer = setInterval(() => {
      if (token !== runToken.current) {
        clearInterval(timer);
        return;
      }
      revealed += 1;
      setDisplay(
        text
          .split("")
          .map((ch, i) => (ch === " " ? " " : i < revealed ? ch : randomChar()))
          .join(""),
      );
      if (revealed >= text.length) clearInterval(timer);
    }, step);
  }

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(decode, delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={className} onMouseEnter={decode}>
      {display}
    </span>
  );
}
