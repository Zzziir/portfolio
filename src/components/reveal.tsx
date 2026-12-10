"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Flips true after the first hydration. A Reveal that mounts later belongs to
 * a page reached by client navigation, where the page transition already
 * carries the entrance: replaying every scroll reveal (and hiding a morphing
 * project image behind opacity 0) would make the return trip feel slow.
 */
let hydrated = false;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** delay in seconds */
  delay?: number;
  /** starting vertical offset in px */
  y?: number;
  as?: "div" | "section" | "li" | "span";
};

/**
 * Fade + rise a block into view once, on the first page load. Collapses to a
 * plain fade (no travel) when the user prefers reduced motion, and renders
 * in place when mounted after a client navigation.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const [settled] = useState(() => hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={settled ? false : { opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
    >
      {children}
    </MotionTag>
  );
}
