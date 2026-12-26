"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function HeroArt() {
  const reduce = useReducedMotion();

  return (
    <div>
      <motion.div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-2xl shadow-ink/10"
        initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12% round 16px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
        transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="relative h-full w-full"
          initial={reduce ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="/photos/hero-group.jpg"
            alt="李泽湘教授与 2023、2024 级双创班在 XbotPark 科创基地合照"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          XbotPark 科创基地 · 与李泽湘教授合照
        </p>
        <p className="font-mono text-xs font-medium text-accent">
          ROBOCON 排球冠军 · 四足国一
        </p>
      </div>
    </div>
  );
}
