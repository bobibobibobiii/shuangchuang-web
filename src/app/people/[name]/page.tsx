import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LevelTag from "@/components/shared/LevelTag";
import Tag from "@/components/shared/Tag";
import {
  getPersonBySlug,
  getPersonSummary,
  getSite,
  levelLabels,
  personSlug,
  rolesForHonors,
} from "@/lib/site";

type Params = { params: Promise<{ name: string }> };

// 静态导出:构建时为每位成员生成一个页面(slug 为姓名拼音)
export function generateStaticParams() {
  const site = getSite();
  return [...new Set(site.people.map((p) => personSlug(p.name)))].map(
    (slug) => ({ name: slug }),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { name } = await params;
  const site = getSite();
  const person = getPersonBySlug(site, name);
  return { title: person?.name ?? name };
}

export default async function PersonPage({ params }: Params) {
  const { name } = await params;
  const site = getSite();
  const person = getPersonBySlug(site, name);
  if (!person) notFound();

  const cohort = site.cohorts.find((c) => c.year === person.cohort);
  const honors = site.individualHonors.filter((h) => h.name === person.name);
  const achievements = person.achievements ?? [];
  const roles =
    person.tags && person.tags.length > 0
      ? person.tags
      : rolesForHonors(honors);
  const grouped = [...honors]
    .sort((a, b) => b.year - a.year)
    .reduce<{ year: number; items: typeof honors }[]>((acc, h) => {
      const last = acc[acc.length - 1];
      if (last && last.year === h.year) last.items.push(h);
      else acc.push({ year: h.year, items: [h] });
      return acc;
    }, []);
  const nationalCount = honors.filter(
    (h) => h.level === "national" || h.level === "international",
  ).length;

  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-line bg-surface">
        <div className="mx-auto w-full max-w-[1240px] px-6 pb-12 pt-8 md:pb-20 md:pt-12">
          <Link
            href="/people"
            className="inline-flex min-h-11 items-center font-mono text-xs font-semibold tracking-[0.08em] text-ink-faint transition-colors hover:text-accent"
          >
            ← 返回人物档案
          </Link>

          <div className="mt-10 grid gap-10 border-t border-line pt-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-14 md:pt-9">
            <div className="flex h-32 w-32 items-end border border-ink bg-ink p-4 font-display text-6xl font-bold leading-none text-paper" aria-hidden="true">
              {person.name.charAt(0)}
            </div>
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">PERSON ARCHIVE / {person.cohort}</p>
              <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.07em] text-ink md:text-8xl">{person.name}</h1>
              <div className="mt-6 flex flex-wrap gap-x-2 gap-y-2">
                <Tag tone="accent">{cohort?.label ?? `${person.cohort} 级`}</Tag>
                {roles.map((role) => <Tag key={role}>{role}</Tag>)}
                {person.major && <Tag>{person.major}</Tag>}
              </div>
              <p className="mt-7 max-w-3xl font-display text-lg leading-9 text-ink-soft md:text-xl">
                {person.note ?? getPersonSummary(person, honors)}
              </p>
              {person.focus && person.focus.length > 0 && (
                <p className="mt-5 font-mono text-xs leading-6 text-ink-faint">
                  FOCUS / {person.focus.join(" · ")}
                </p>
              )}
            </div>
          </div>

          <aside className="mt-10 max-w-3xl border-l-2 border-accent pl-4 text-sm leading-7 text-ink-soft" aria-label="人物档案说明">
            这是一份持续生长的人物档案：记录投入的方向、走过的赛场和每一次把问题做成现实的尝试。
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-px px-6 md:grid-cols-4">
          <div className="py-7 md:py-9"><span className="font-mono text-3xl font-bold text-accent">{person.cohort}</span><p className="mt-1 text-sm text-ink-soft">入班届别</p></div>
          <div className="border-l border-line py-7 pl-5 md:py-9"><span className="font-mono text-3xl font-bold text-accent">{honors.length}</span><p className="mt-1 text-sm text-ink-soft">已整理记录</p></div>
          <div className="border-l border-line py-7 pl-5 md:py-9"><span className="font-mono text-3xl font-bold text-accent">{nationalCount}</span><p className="mt-1 text-sm text-ink-soft">国家级及以上记录</p></div>
          <div className="border-l border-line py-7 pl-5 md:py-9"><span className="font-mono text-3xl font-bold text-accent">{roles.length}</span><p className="mt-1 text-sm text-ink-soft">探索方向</p></div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-16 md:py-24">
          <div className="grid gap-8 border-b border-line pb-8 md:grid-cols-[0.72fr_1.28fr] md:items-end">
            <div><p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">RECORDS</p><h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.06em] md:text-6xl">成果记录</h2></div>
            <p className="max-w-2xl text-sm leading-7 text-ink-soft">按年份归档，记录一段段从想法、训练到成果的真实轨迹。</p>
          </div>

          {achievements.length > 0 && (
            <section className="border-b border-line py-10 md:py-12" aria-labelledby="research-title">
              <div className="grid gap-6 md:grid-cols-[0.72fr_1.28fr] md:items-start">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">RESEARCH &amp; INVENTION</p>
                  <h2 id="research-title" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.06em] md:text-4xl">论文与专利进展</h2>
                </div>
                <div className="border-t border-line">
                  {achievements.map((achievement) => (
                    <article key={`${achievement.title}-${achievement.year ?? ""}`} className="grid gap-3 border-b border-line py-5 md:grid-cols-[5rem_minmax(0,1fr)_auto] md:items-start md:gap-6">
                      <span className="font-mono text-sm font-bold text-accent">{achievement.year ?? "—"}</span>
                      <div>
                        <h3 className="font-display text-lg font-bold leading-7 text-ink">{achievement.title}</h3>
                        {achievement.detail && <p className="mt-2 text-sm leading-7 text-ink-soft">{achievement.detail}</p>}
                      </div>
                      {achievement.status && <span className="w-fit border border-line px-2 py-1 font-mono text-[0.65rem] font-bold tracking-wide text-ink-faint">{achievement.status}</span>}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {honors.length === 0 ? (
            <p className="border-b border-dashed border-line py-12 text-sm leading-7 text-ink-faint">当前仅录入基本人物资料，尚未附加成果记录。</p>
          ) : (
            <div className="mt-3">
              {grouped.map(({ year, items }) => (
                <section key={year} className="grid border-b border-line py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:py-11">
                  <h3 className="font-mono text-xl font-bold tracking-[-0.04em] text-accent">{year}</h3>
                  <div>
                    {items.map((honor, index) => (
                      <article key={`${honor.award}-${honor.result}-${index}`} className="grid gap-3 border-t border-line py-5 first:border-t-0 md:grid-cols-[minmax(0,1fr)_11rem_5rem] md:items-start md:gap-8">
                        <p className="text-sm leading-7 text-ink-soft">{honor.award}</p>
                        <h4 className="font-display text-lg font-bold leading-7 text-ink">{honor.result}</h4>
                        <LevelTag level={honor.level} className="w-fit" />
                      </article>
                    ))}
                  </div>
                </section>
              ))}
              <p className="mt-7 font-mono text-xs leading-6 text-ink-faint">级别标注：{Object.values(levelLabels).join(" / ")}。</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
