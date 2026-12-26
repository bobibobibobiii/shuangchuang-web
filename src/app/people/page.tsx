import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import { getCohortGroups, getHonorStats, getSite } from "@/lib/site";

export const metadata: Metadata = { title: "人物与成长", description: "李泽湘双创特色班成员与成长档案。" };

export default function PeoplePage() {
  const site = getSite();
  const groups = getCohortGroups(site);
  const stats = getHonorStats(site);

  return (
    <main className="flex flex-1 flex-col">
      <PageHeader eyebrow="People and growth" title="人物与成长" description="四届成员名单、届别资料与成果记录均在这里保留。成长路径不止一种，但每一次主动探索都值得被看见。" />
      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-px px-6 md:grid-cols-4">
          <div className="py-8"><span className="font-mono text-3xl font-bold text-accent">{stats.cohorts}</span><p className="mt-1 text-sm text-ink-soft">已归档届别</p></div>
          <div className="border-l border-line py-8 pl-5"><span className="font-mono text-3xl font-bold text-accent">{site.people.length}</span><p className="mt-1 text-sm text-ink-soft">成员</p></div>
          <div className="border-l border-line py-8 pl-5"><span className="font-mono text-3xl font-bold text-accent">{stats.documentedAwardTotal}</span><p className="mt-1 text-sm text-ink-soft">届别汇总获奖人次</p></div>
          <div className="border-l border-line py-8 pl-5"><span className="font-mono text-3xl font-bold text-accent">{stats.topAwardCount}</span><p className="mt-1 text-sm text-ink-soft">国家级及以上记录</p></div>
        </div>
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-8 text-xs leading-6 text-ink-faint">2023 至 2025 级汇总获奖人次为 452。进入每一届，可查看完整名单、届别概况与成长记录。</div>
      </section>
      <section className="bg-surface">
        <div className="mx-auto grid w-full max-w-[1240px] gap-5 px-6 py-16 md:grid-cols-2 md:py-24">
          {groups.map(({ cohort, cards, honorRecords, nationalOrAboveRecords }) => (
            <Link key={cohort.year} href={`/people/cohort/${cohort.year}`} className="group border border-line bg-paper p-7 transition-colors hover:border-accent md:p-9">
              <div className="flex items-start justify-between gap-5">
                <div><p className="font-mono text-xs font-bold tracking-[0.09em] text-accent">COHORT {cohort.year}</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight group-hover:text-accent">{cohort.label}</h2></div>
                <span className="font-mono text-xs text-ink-faint">名单 {cards.length} / {cohort.expectedSize}</span>
              </div>
              <p className="mt-7 max-w-xl text-sm leading-7 text-ink-soft">{cohort.note ?? "成员资料与成长记录持续整理中。"}</p>
              <dl className="mt-7 grid grid-cols-3 border-y border-line py-4 font-mono text-xs text-ink-faint"><div><dt>成员</dt><dd className="mt-1 text-base font-bold text-ink">{cards.length}</dd></div><div className="border-l border-line pl-4"><dt>记录</dt><dd className="mt-1 text-base font-bold text-ink">{honorRecords}</dd></div><div className="border-l border-line pl-4"><dt>国家级+</dt><dd className="mt-1 text-base font-bold text-ink">{nationalOrAboveRecords}</dd></div></dl>
              <span className="mt-7 inline-flex font-mono text-xs font-bold tracking-wide text-accent">查看届别概况、原始摘要与完整名单 →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
