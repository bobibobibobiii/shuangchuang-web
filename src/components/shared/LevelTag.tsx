import type { HonorLevel } from "@/lib/types";
import { levelLabels } from "@/lib/site";

const toneClass: Record<HonorLevel, string> = {
  international: "bg-accent-deep text-white",
  national: "bg-accent text-white",
  provincial: "bg-ink-soft/10 text-ink-soft",
  school: "bg-surface text-ink-faint",
};

export default function LevelTag({
  level,
  className = "",
}: {
  level: HonorLevel;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 font-mono text-xs tracking-wide ${toneClass[level]} ${className}`}
    >
      {levelLabels[level]}
    </span>
  );
}
