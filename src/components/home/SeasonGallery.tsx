"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PhotoItem } from "@/lib/photos";

gsap.registerPlugin(ScrollTrigger);

export default function SeasonGallery({ photos }: { photos: PhotoItem[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !wrap.current || !track.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track.current, { clearProps: "x" });
      };
    });
    return () => mm.revert();
  }, [reduce]);

  return (
    <div
      ref={wrap}
      className="relative overflow-x-auto md:h-[100dvh] md:overflow-x-visible"
    >
      <div
        ref={track}
        className="flex w-max snap-x snap-mandatory items-center gap-5 px-6 py-4 md:h-full md:snap-none md:py-0 md:pl-10"
      >
        {photos.map((p, i) => (
          <figure
            key={p.src}
            className="group w-72 shrink-0 snap-center md:w-[44rem]"
          >
            <div className="relative h-52 overflow-hidden rounded-2xl border border-line shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-accent/15 md:h-[64vh]">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 704px, 288px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ink/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                {p.alt}
              </span>
            </div>
            <figcaption className="mt-3 font-mono text-xs text-ink-faint transition-colors group-hover:text-accent">
              {String(i + 1).padStart(2, "0")} · {p.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
