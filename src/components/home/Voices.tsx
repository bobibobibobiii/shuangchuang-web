import Avatar from "@/components/shared/Avatar";
import Photo from "@/components/shared/Photo";
import Reveal from "@/components/shared/Reveal";
import SectionHeader from "@/components/shared/SectionHeader";
import Tag from "@/components/shared/Tag";
import { getSite } from "@/lib/site";
import type { FeaturedStudent, Professor } from "@/lib/types";

function PlaceholderBadge() {
  return (
    <span
      title="示例文案:正式评价确定后,可在 site.json 中替换"
      className="inline-flex items-center rounded-md border border-dashed border-ink-faint/60 px-1.5 py-0.5 font-mono text-[10px] text-ink-faint"
    >
      示例文案
    </span>
  );
}

function ProfessorCard({ prof }: { prof: Professor }) {
  return (
    <Reveal className="h-full">
      <figure className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-grad-card p-6">
        <div className="flex items-center gap-4">
          <Avatar src={prof.avatar} name={prof.name} className="h-14 w-14 text-lg" />
          <div className="flex flex-col gap-0.5">
            <figcaption className="flex items-center gap-2 font-display text-lg font-bold">
              {prof.name}
              {prof.placeholder && <PlaceholderBadge />}
            </figcaption>
            <span className="text-xs leading-5 text-ink-faint">{prof.title}</span>
          </div>
        </div>
        <blockquote className="text-base leading-7 text-ink-soft">
          “{prof.quote}”
        </blockquote>
      </figure>
    </Reveal>
  );
}

function StudentSpotlight({ student }: { student: FeaturedStudent }) {
  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-grad-card transition-colors hover:border-accent">
        <div className="relative aspect-[4/3]">
          <Photo
            src={student.photo}
            alt={student.name}
            label={student.name}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-bold group-hover:text-accent">
              {student.name}
            </h3>
            <Tag tone="accent">{student.cohort}</Tag>
          </div>
          <p className="text-sm font-medium leading-6 text-accent-deep">
            {student.title}
          </p>
          {student.story && (
            <p className="text-sm leading-6 text-ink-soft">{student.story}</p>
          )}
          {student.quote && (
            <blockquote className="mt-auto border-l-2 border-accent/40 pl-3 text-sm leading-6 text-ink-soft">
              “{student.quote}”
            </blockquote>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function ProfessorVoices() {
  const site = getSite();
  if (site.professors.length === 0) return null;
  return (
    <section id="professors" className="bg-grad-light border-b border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeader
          eyebrow="Professors"
          title="教授评价"
          description="发起者与指导者们眼中的双创班。"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {site.professors.map((prof) => (
            <ProfessorCard key={prof.id} prof={prof} />
          ))}
        </div>
      </div>
    </section>
  );
}

// 优秀学生:单拎出来作为宣传的明星学子
export function FeaturedStudents() {
  const site = getSite();
  const list = site.featuredStudents;
  if (list.length === 0) return null;
  const placeholderCount = Math.max(0, Math.min(2, 3 - list.length));

  return (
    <section id="featured" className="bg-grad-light-alt border-b border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-20">
        <SectionHeader
          eyebrow="Featured Students"
          title="优秀学生"
          description="从双创班走出去的人,正在做的事。"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((student) => (
            <StudentSpotlight key={student.id} student={student} />
          ))}
          {Array.from({ length: placeholderCount }).map((_, i) => (
            <Reveal key={`spotlight-ph-${i}`} delay={0.15 + i * 0.06}>
              <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line bg-grad-card px-6 py-10 text-center">
                <span className="font-display text-lg font-bold text-ink-faint">
                  虚位以待
                </span>
                <p className="text-xs leading-5 text-ink-faint">
                  更多优秀学生持续收录中,可在数据后台添加。
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
