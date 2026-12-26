import Photo from "@/components/shared/Photo";
import Reveal from "@/components/shared/Reveal";
import SectionHeader from "@/components/shared/SectionHeader";
import Tag from "@/components/shared/Tag";
import { getSite } from "@/lib/site";

export default function ProjectsGrid() {
  const site = getSite();
  return (
    <section className="bg-grad-light border-b border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeader
          eyebrow="Projects"
          title="我们做了什么"
          description="以真实赛事为载体的整机项目:从需求分析、方案设计到加工调试、上场对抗,全部自己来。"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {site.projects.map((project, i) => (
            <Reveal key={project.id} delay={Math.min(i * 0.06, 0.3)} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-grad-card transition-colors hover:border-accent">
                <div className="relative aspect-[16/10]">
                  <Photo
                    src={project.cover}
                    alt={project.name}
                    label={project.tagline}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-bold group-hover:text-accent">
                      {project.name}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {project.year}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-accent">{project.tagline}</p>
                  <p className="text-sm leading-6 text-ink-soft">
                    {project.description}
                  </p>
                  {project.result && (
                    <p className="mt-auto rounded-lg bg-accent/10 px-3 py-2 text-xs font-medium leading-5 text-accent-deep">
                      {project.result}
                    </p>
                  )}
                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
