import Link from "next/link";
import CertificateWall from "@/components/home/CertificateWall";
import GeoBackdrop from "@/components/shared/GeoBackdrop";
import Magnetic from "@/components/shared/Magnetic";
import Reveal from "@/components/shared/Reveal";
import SeasonGallery from "@/components/home/SeasonGallery";
import roboconGallery, { getCertificatePhotos } from "@/lib/photos";
import { getRoboticsHighlights, getSite } from "@/lib/site";

const featuredSlugs = [
  "robocon-2026-team",
  "robocon-volleyball-match",
  "robocon-quad-match",
  "robocon-robots-display",
  "robocon-prep-team",
  "robocon-prep-helmets",
  "robocon-audience",
  "rm-2026-series-leg-robot",
  "rm-2024-parallel-leg-robot",
];

export default function RoboticsStrip() {
  const site = getSite();
  const highlights = getRoboticsHighlights(site);
  const certificates = getCertificatePhotos();
  const gallery = roboconGallery.filter((g) =>
    featuredSlugs.some((s) => g.src.includes(`/${s}.`)),
  );

  return (
    <section className="bg-grad-light relative border-b border-line">
      <GeoBackdrop variant="light" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pt-14 md:pt-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                赛季即学期。
              </h2>
              <p className="mt-3 leading-7 text-ink-soft">
                实践，是我们的学习主线；一届届积累的项目、竞赛与荣誉,构成这个组织的档案。
              </p>
            </div>
            <Magnetic strength={0.12}>
              <Link
                href="/team"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 font-medium text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-deep active:scale-[0.98]"
              >
                查看团队页
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-6 md:mt-8">
        <SeasonGallery photos={gallery} />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-8 md:pb-24 md:pt-10">
        <Reveal>
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            ROBOCON · RoboMaster 战报
          </h3>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="mt-5 flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line bg-grad-card">
            {highlights.map((h) => (
              <article
                key={h.id}
                className="flex flex-col gap-1 px-5 py-3.5 md:flex-row md:items-baseline md:gap-6"
              >
                <span className="w-12 shrink-0 font-mono text-sm font-bold text-accent">
                  {h.year}
                </span>
                <h4 className="min-w-0 flex-1 font-display text-base font-bold leading-snug">
                  {h.title}
                </h4>
                <p
                  className={`text-sm font-medium leading-6 ${
                    /一等奖|冠军/.test(h.result)
                      ? "text-accent-deep"
                      : "text-ink-soft"
                  }`}
                >
                  {h.result}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 flex items-baseline justify-between gap-4 md:mt-14">
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              奖状墙
            </h3>
            {certificates.length > 0 && (
              <span className="font-mono text-xs text-ink-faint">
                {certificates.length} 张 · 点击放大
              </span>
            )}
          </div>
        </Reveal>
        <div className="mt-6">
          <CertificateWall photos={certificates} />
        </div>
      </div>
    </section>
  );
}
