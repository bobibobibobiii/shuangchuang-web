import Photo from "@/components/shared/Photo";
import Reveal from "@/components/shared/Reveal";
import SectionHeader from "@/components/shared/SectionHeader";
import Tag from "@/components/shared/Tag";
import { getSite } from "@/lib/site";

export default function PracticesGrid() {
  const site = getSite();
  return (
    <section className="bg-grad-light">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeader
          eyebrow="Practice"
          title="各种实践"
          description="竞赛之外:小学期的产品实习、假期的集训营、走进科研机构与真实企业。"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {site.practices.map((practice, i) => (
            <Reveal key={practice.id} delay={Math.min(i * 0.06, 0.3)} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-grad-card transition-colors hover:border-accent">
                <div className="relative aspect-[16/9]">
                  <Photo
                    src={practice.cover}
                    alt={practice.name}
                    label={practice.type}
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-bold group-hover:text-accent">
                      {practice.name}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {practice.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag tone="accent">{practice.type}</Tag>
                    <span className="font-mono text-xs text-ink-faint">
                      {practice.location}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-ink-soft">
                    {practice.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
