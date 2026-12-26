import Reveal from "@/components/shared/Reveal";
import SectionHeader from "@/components/shared/SectionHeader";
import LevelTag from "@/components/shared/LevelTag";
import { getSite } from "@/lib/site";

export default function HonorsList() {
  const site = getSite();
  // 排球与四足是班队标志性战绩,固定置顶展示
  const isFeatured = (title: string) => /排球|沙排|足式|四足/.test(title);
  const featured = site.teamHonors
    .filter((h) => isFeatured(h.title))
    .sort((a, b) => b.year - a.year);
  const grouped = [...site.teamHonors]
    .filter((h) => !isFeatured(h.title))
    .sort((a, b) => b.year - a.year)
    .reduce<{ year: number; items: typeof site.teamHonors }[]>((acc, honor) => {
      const last = acc[acc.length - 1];
      if (last && last.year === honor.year) last.items.push(honor);
      else acc.push({ year: honor.year, items: [honor] });
      return acc;
    }, []);

  return (
    <section className="bg-grad-light-alt border-b border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeader
          eyebrow="Awards"
          title="团队奖项"
          description="双创班成员在比赛中获得了突出贡献。"
        />
        {featured.length > 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-display text-xl font-bold tracking-tight text-accent">
              重点战绩
            </h3>
            <div className="flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-grad-card">
              {featured.map((honor) => (
                <article
                  key={honor.id}
                  className="flex flex-col gap-2 p-5 md:flex-row md:items-baseline md:gap-6"
                >
                  <div className="md:w-72 md:shrink-0">
                    <h4 className="font-display font-bold leading-snug">
                      {honor.title}
                    </h4>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5">
                    <p className="text-sm font-medium leading-6">
                      {honor.result}
                    </p>
                    {honor.note && (
                      <p className="text-xs leading-5 text-ink-faint">
                        {honor.note}
                      </p>
                    )}
                  </div>
                  <LevelTag level={honor.level} className="shrink-0 self-start md:self-center" />
                </article>
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-col gap-10">
          {grouped.map(({ year, items }) => (
            <Reveal key={year}>
              <div className="flex flex-col gap-4">
                <h3 className="font-display text-xl font-bold tracking-tight text-accent">
                  {year}
                </h3>
                <div className="flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-grad-card">
                  {items.map((honor) => (
                    <article
                      key={honor.id}
                      className="flex flex-col gap-2 p-5 md:flex-row md:items-baseline md:gap-6"
                    >
                      <div className="md:w-72 md:shrink-0">
                        <h4 className="font-display font-bold leading-snug">
                          {honor.title}
                        </h4>
                      </div>
                      <div className="flex flex-1 flex-col gap-1.5">
                        <p className="text-sm font-medium leading-6">
                          {honor.result}
                        </p>
                        {honor.note && (
                          <p className="text-xs leading-5 text-ink-faint">
                            {honor.note}
                          </p>
                        )}
                      </div>
                      <LevelTag level={honor.level} className="shrink-0 self-start md:self-center" />
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
