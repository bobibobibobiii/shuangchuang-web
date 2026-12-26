import Link from "next/link";
import Magnetic from "@/components/shared/Magnetic";
import PathTimeline from "@/components/home/PathTimeline";
import Reveal from "@/components/shared/Reveal";

export default function WhoWeAre() {
  return (
    <section className="bg-grad-wash-yellow-blue border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              小组织,高输出密度。
            </h2>
            <p className="mt-5 leading-8 text-ink-soft">
              我们从不自己说“优秀”,只提供数字、项目、人和时间线,证据自己会说话。
            </p>
          </div>
        </Reveal>

        <div className="mt-14 md:mt-20">
          <PathTimeline />
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14">
            <Magnetic strength={0.12}>
              <Link
                href="/practice"
                className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-8 font-medium transition-colors hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                查看培养实践
              </Link>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
