"use client";

import { motion, useReducedMotion } from "motion/react";

const lines = [
  <span key="l1">自主卓越,</span>,
  <span key="l2">
    <span className="text-accent">自驱有为</span>。
  </span>,
];

export default function HeroHeadline() {
  const reduce = useReducedMotion();

  return (
    <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "112%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: 0.12 + i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
