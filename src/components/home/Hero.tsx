import Link from "next/link";
import GeoBackdrop from "@/components/shared/GeoBackdrop";
import Magnetic from "@/components/shared/Magnetic";
import Reveal from "@/components/shared/Reveal";
import HeroArt from "@/components/home/HeroArt";
import HeroHeadline from "@/components/home/HeroHeadline";
import { getSite } from "@/lib/site";

export default function Hero() {
  const site = getSite();
  const { info } = site;

  return (
    <section className="bg-grad-light relative border-b border-line">
      <GeoBackdrop variant="light" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.05fr_1fr] md:items-center md:pb-28 md:pt-24">
        <div className="flex flex-col gap-7">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {info.name} · SINCE {info.foundedYear}
            </span>
          </Reveal>
          <HeroHeadline />
          <Reveal delay={0.3}>
            <p className="max-w-md text-lg leading-8 text-ink-soft">
              {info.description}
            </p>
          </Reveal>
          <Reveal delay={0.42}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <Link
                  href="/practice"
                  className="flex h-13 items-center justify-center rounded-full bg-accent px-8 font-medium text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-deep active:scale-[0.98]"
                >
                  看培养实践
                </Link>
              </Magnetic>
              <Magnetic strength={0.12}>
                <Link
                  href="/people"
                  className="flex h-13 items-center justify-center rounded-full border border-ink/15 bg-grad-card px-8 font-medium transition-colors hover:border-accent hover:text-accent active:scale-[0.98]"
                >
                  认识所有人
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <HeroArt />
      </div>
    </section>
  );
}
