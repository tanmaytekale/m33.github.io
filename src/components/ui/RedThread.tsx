"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * The red thread — a single thin red line that runs the height of the
 * viewport, filling with scroll progress. The one recurring identity
 * device meant to be felt more than noticed. Mounted once, globally.
 */
export default function RedThread() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-full w-px bg-ink/8"
    >
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top bg-red"
      />
    </div>
  );
}
