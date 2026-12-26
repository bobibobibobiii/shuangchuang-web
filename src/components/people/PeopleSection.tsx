import Link from "next/link";
import Reveal from "@/components/shared/Reveal";
import Tag from "@/components/shared/Tag";
import { getPersonSummary, personSlug, type CohortGroup } from "@/lib/site";

function PersonCardItem({
  name,
  roles,
  awards,
  topResult,
  topAward,
  summary,
}: {
  name: string;
  roles: string[];
  awards: number;
  topResult: string | null;
  topAward: string | null;
  summary: string;
}) {
  return (
    <Link
      href={`/people/${personSlug(name)}`}
      aria-label={`查看 ${name} 的个人主页`}
      className="group flex min-h-64 flex-col gap-4 border border-line bg-paper p-5 transition-colors hover:border-accent md:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-end border border-ink bg-ink p-1.5 font-display text-xl font-bold leading-none text-paper" aria-hidden="true">{name.charAt(0)}</span>
        {awards > 0 && (
          <span className="font-mono text-xs text-ink-faint">{awards} 条记录</span>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-2xl font-bold tracking-[-0.04em] group-hover:text-accent">
          {name}
        </h3>
        <div className="flex flex-wrap gap-1">
          {roles.map((r) => (
            <Tag key={r}>{r}</Tag>
          ))}
        </div>
      </div>
      {topResult && topAward && (
        <p className="mt-auto border-t border-line pt-3 text-xs leading-5 text-ink-faint">
          {topResult} · {topAward}
        </p>
      )}
      <p className="text-xs leading-5 text-ink-soft">{summary}</p>
    </Link>
  );
}

export default function PeopleSection({ group }: { group: CohortGroup }) {
  const { cohort, cards, honorRecords, nationalOrAboveRecords } = group;

  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">COHORT ARCHIVE / {cohort.year}</p>
              <div className="flex items-baseline gap-4">
                <h2 className="font-display text-4xl font-extrabold tracking-[-0.06em] md:text-6xl">
                  {cohort.label}
                </h2>
              </div>
              {cohort.note && (
                <p className="max-w-2xl text-sm leading-6 text-ink-soft">
                  {cohort.note}
                </p>
              )}
            </div>
            <span className="font-mono text-xs text-ink-faint">
              {cards.length > 0
                ? `已录入 ${cards.length} / 约 ${cohort.expectedSize} 人`
                : `名单导入后展示 · 约 ${cohort.expectedSize} 人`}
            </span>
          </div>
        </Reveal>

        <dl className="mt-8 grid grid-cols-2 border-y border-line py-5 sm:grid-cols-4">
          <div><dt className="font-mono text-xs text-ink-faint">资料提及人数</dt><dd className="mt-2 font-mono text-2xl font-bold text-accent">{cohort.expectedSize}</dd></div>
          <div className="border-l border-line pl-4"><dt className="font-mono text-xs text-ink-faint">成员</dt><dd className="mt-2 font-mono text-2xl font-bold text-accent">{cards.length}</dd></div>
          <div className="mt-5 border-l border-line pl-4 sm:mt-0"><dt className="font-mono text-xs text-ink-faint">累计获奖人次</dt><dd className="mt-2 font-mono text-2xl font-bold text-accent">{cohort.reportedAwardCount ?? honorRecords}</dd></div>
          <div className="mt-5 border-l border-line pl-4 sm:mt-0"><dt className="font-mono text-xs text-ink-faint">国家级及以上</dt><dd className="mt-2 font-mono text-2xl font-bold text-accent">{nationalOrAboveRecords}</dd></div>
        </dl>

        {cohort.achievements && cohort.achievements.length > 0 && (
          <section className="mt-10 border-l-2 border-accent pl-5" aria-labelledby={`cohort-${cohort.year}-summary`}>
            <p className="font-mono text-xs font-bold tracking-[0.1em] text-accent">COHORT HIGHLIGHTS</p>
            <h3 id={`cohort-${cohort.year}-summary`} className="mt-2 font-display text-2xl font-bold tracking-[-0.04em]">届别成果</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-ink-soft">
              {cohort.achievements.map((achievement) => <li key={achievement} className="relative pl-4 before:absolute before:left-0 before:top-3 before:h-1 before:w-1 before:bg-accent">{achievement}</li>)}
            </ul>
          </section>
        )}

        {cards.length > 0 ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cards.map((card, i) => (
              <Reveal key={card.person.name} delay={Math.min(i * 0.02, 0.24)}>
                <PersonCardItem
                  name={card.person.name}
                  roles={card.roles}
                  awards={card.awards}
                  topResult={card.topResult}
                  topAward={card.topAward}
                  summary={getPersonSummary(
                    card.person,
                    card.topAward && card.topResult
                      ? [
                          {
                            name: card.person.name,
                            award: card.topAward,
                            result: card.topResult,
                            level: "school",
                            year: group.cohort.year,
                          },
                        ]
                      : [],
                  )}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex items-center justify-center border border-dashed border-line bg-surface px-6 py-12">
            <p className="text-sm text-ink-faint">
              这一届的名单正在收集中,可通过后台表单提交与导入。
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
