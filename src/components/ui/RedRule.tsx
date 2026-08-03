"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * The red thread, horizontal — the same identity line as RedThread,
 * used here as an underline / divider / connector. Grows in from the
 * left on scroll, like it's being drawn.
 */
export default function RedRule({
  className,
  width = "w-24",
}: {
  className?: string;
  width?: string;
}) {
  return (
    <motion.div
      className={cn("h-[3px] origin-left rounded-full bg-red", width, className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
