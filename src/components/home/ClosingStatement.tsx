import GeoBackdrop from "@/components/shared/GeoBackdrop";
import Reveal from "@/components/shared/Reveal";

export default function ClosingStatement() {
  return (
    <section className="bg-grad-dark relative text-paper">
      <GeoBackdrop variant="dark" />
      <div className="relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              自主卓越,
              <br />
              <span className="text-accent">自驱有为</span>。
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-paper/70">
              每一届的积累，都成为团队的底气。
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
