import Image from "next/image";
import Reveal from "@/components/shared/Reveal";

export type DecorativePhoto = { src: string; alt: string };

export default function DecorativePhotoStrip({
  photos,
  label,
}: {
  photos: DecorativePhoto[];
  label: string;
}) {
  return (
    <section className="border-b border-line bg-grad-light-alt" aria-label={label}>
      <div className="mx-auto w-full max-w-6xl px-6 py-10 md:py-14">
        <Reveal>
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {label}
            </span>
            <span className="font-mono text-xs text-ink-faint">现场记录</span>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {photos.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 0.04}>
              <figure className={`group overflow-hidden rounded-2xl border border-line bg-grad-card ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
                <div className={`relative aspect-[4/3] ${index === 0 ? "md:aspect-auto md:h-full md:min-h-72" : ""}`}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-3 py-2 text-xs leading-5 text-ink-faint">
                  {photo.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
