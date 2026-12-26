import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import PeopleSection from "@/components/people/PeopleSection";
import { getCohortGroups, getSite } from "@/lib/site";

type Params = { params: Promise<{ year: string }> };

export function generateStaticParams() {
  return getSite().cohorts.map((cohort) => ({ year: String(cohort.year) }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { year } = await params;
  const cohort = getSite().cohorts.find((item) => String(item.year) === year);
  return { title: cohort ? `${cohort.label}成员` : "成员" };
}

export default async function CohortPage({ params }: Params) {
  const { year } = await params;
  const group = getCohortGroups(getSite()).find(
    (item) => String(item.cohort.year) === year,
  );
  if (!group) notFound();

  return (
    <main className="flex flex-1 flex-col">
      <PageHeader
        eyebrow={`Cohort ${group.cohort.year}`}
        title={`${group.cohort.label}成员`}
        description="这一届同学的共同经历、成长方向、荣誉记录与完整成员名单，都在这里慢慢展开。"
      />
      <div className="mx-auto flex w-full max-w-6xl px-6 pt-8">
        <Link
          href="/people"
          className="font-mono text-xs uppercase tracking-widest text-ink-faint transition-colors hover:text-accent"
        >
          ← 返回届别总览
        </Link>
      </div>
      <PeopleSection group={group} />
    </main>
  );
}
