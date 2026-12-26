"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import Reveal from "@/components/shared/Reveal";

const steps = [
  {
    step: "01",
    title: "课程",
    desc: "工程基础、嵌入式、机器人系统、产品设计与用户研究,全部以做出实物为准。",
  },
  {
    step: "02",
    title: "项目",
    desc: "课程作业长成项目,车队与创业项目吸收课程产出,滚动迭代。",
  },
  {
    step: "03",
    title: "竞赛与实践",
    desc: "ROBOCON、RoboMaster 等竞赛是顶岗实战;零一学院研学与小学期实习对接真实科研与产业。",
  },
  {
    step: "04",
    title: "真实成果",
    desc: "奖项、专利、论文、公司。成果进档案,一年一年积累。",
  },
];

export default function PathTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <ol ref={ref} className="relative flex flex-col gap-12 md:gap-14">
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line"
      />
      {!reduce && (
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent"
        />
      )}
      {steps.map((s, i) => (
        <li key={s.step} className="relative pl-10">
          <span
            aria-hidden="true"
            className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-paper"
          />
          <Reveal delay={i * 0.05}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-sm font-bold text-accent">
                {s.step}
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                {s.title}
              </h3>
            </div>
            <p className="mt-2 max-w-xl leading-7 text-ink-soft">{s.desc}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
