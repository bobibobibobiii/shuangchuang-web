"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-8 bottom-0 h-0.5 origin-left rounded-full bg-accent/80"
      style={{ scaleX }}
    />
  );
}
