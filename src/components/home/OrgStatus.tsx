import Reveal from "@/components/shared/Reveal";
import StatCounter from "@/components/shared/StatCounter";
import GeoBackdrop from "@/components/shared/GeoBackdrop";
import type { OrgStatView } from "@/lib/site";

export default function OrgStatus({ stats }: { stats: OrgStatView[] }) {
  return (
    <section className="bg-grad-dark relative border-b border-line text-paper">
      <GeoBackdrop variant="dark" />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-px px-6 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.06}>
            <div className="group flex cursor-default flex-col gap-1 py-10">
              <span className="font-mono text-4xl font-bold tracking-tight transition-colors duration-300 group-hover:text-accent md:text-5xl">
                <StatCounter value={s.value} suffix={s.suffix} />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-paper/60 transition-colors duration-300 group-hover:text-paper/85">
                {s.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
