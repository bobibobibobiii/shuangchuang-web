import Link from "next/link";
import Reveal from "@/components/shared/Reveal";
import Tag from "@/components/shared/Tag";
import TiltCard from "@/components/shared/TiltCard";
import { getLatestTeamHonors, getSite, levelLabels } from "@/lib/site";
import type { TeamHonor } from "@/lib/types";

export default function OutputHighlights() {
  const site = getSite();
  const latest = getLatestTeamHonors(site, 4);
  const [featured, ...rest] = latest;
  if (!featured) return null;

  return (
    <section className="bg-grad-light-alt border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
              团队荣誉
            </h2>
            <p className="mt-4 leading-8 text-ink-soft">
              团队荣誉节选,完整奖项与实践全部在团队页。
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <TiltCard className="h-full">
              <Link
                href="/team"
                className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-grad-card p-8 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-5xl font-bold text-accent/25 transition-colors group-hover:text-accent/60">
                    {featured.year}
                  </span>
                  <div className="flex gap-2">
                    <Tag tone="accent">{levelLabels[featured.level]}</Tag>
                    <Tag>团队</Tag>
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold leading-snug transition-colors group-hover:text-accent">
                  {featured.title}
                </h3>
                <p className="text-sm leading-6 text-ink-soft">
                  {featured.result}
                  {featured.note ? ` · ${featured.note}` : ""}
                </p>
                <span className="mt-auto pt-2 font-mono text-xs text-ink-faint">
                  {featured.year}
                </span>
              </Link>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col divide-y divide-line rounded-2xl border border-line bg-grad-card">
              {rest.map((a: TeamHonor) => (
                <Link
                  key={a.id}
                  href="/team"
                  className="group flex flex-1 items-center gap-5 px-7 py-5 transition-colors hover:bg-surface/70"
                >
                  <span className="w-10 shrink-0 font-mono text-sm text-ink-faint">
                    {a.year}
                  </span>
                  <h3 className="min-w-0 flex-1 truncate font-display text-base font-bold transition-colors group-hover:text-accent">
                    {a.title}
                  </h3>
                  <Tag tone={a.level === "national" || a.level === "international" ? "accent" : "default"}>
                    {levelLabels[a.level]}
                  </Tag>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
