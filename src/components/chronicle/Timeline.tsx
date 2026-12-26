import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import Tag from "@/components/shared/Tag";
import type { TimelineEntry } from "@/lib/types";
import { getSite } from "@/lib/site";

const kindLabels: Record<TimelineEntry["kind"], string> = {
  founding: "成立",
  cohort: "加入",
  award: "荣誉",
  milestone: "节点",
};

const kindTone: Record<TimelineEntry["kind"], string> = {
  founding: "bg-accent text-white",
  cohort: "bg-ink-soft/10 text-ink-soft",
  award: "bg-accent-deep text-white",
  milestone: "bg-ink-soft/10 text-ink-soft",
};

function Entry({ entry }: { entry: TimelineEntry }) {
  return (
    <div className="relative pl-8 md:pl-14">
      <span className="absolute left-[-5px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-paper" />
      <Reveal>
        <article className="flex flex-col gap-4 rounded-2xl border border-line bg-grad-card p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-2xl font-bold tracking-tight text-accent">
              {entry.year}
            </span>
            {entry.date && (
              <span className="font-mono text-xs text-ink-faint">
                {entry.date}
              </span>
            )}
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs ${kindTone[entry.kind]}`}
            >
              {kindLabels[entry.kind]}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold leading-snug md:text-2xl">
            {entry.title}
          </h3>

          {entry.summary && (
            <p className="max-w-3xl leading-7 text-ink-soft">{entry.summary}</p>
          )}

          {entry.details && entry.details.length > 0 && (
            <div className="grid gap-3 md:grid-cols-3">
              {entry.details.map((d) => (
                <div
                  key={d.label}
                  className="rounded-xl border border-line bg-surface p-4"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    {d.label}
                  </span>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {entry.photo && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line md:aspect-[21/9]">
              <Image
                src={entry.photo}
                alt={entry.title}
                fill
                sizes="(min-width: 768px) 80vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          {entry.tags && entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map((t) => (
                <Tag key={t} tone="accent">
                  {t}
                </Tag>
              ))}
            </div>
          )}
        </article>
      </Reveal>
    </div>
  );
}

export default function Timeline() {
  const site = getSite();
  const entries = [...site.timeline].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return (a.date ?? "").localeCompare(b.date ?? "");
  });

  return (
    <div className="relative flex flex-col gap-8">
      <span
        className="absolute left-[7px] top-2 bottom-2 w-px bg-line md:left-[11px]"
        aria-hidden="true"
      />
      {entries.map((entry) => (
        <Entry key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
