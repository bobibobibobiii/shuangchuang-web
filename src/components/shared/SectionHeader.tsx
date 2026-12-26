import Link from "next/link";
import Reveal from "@/components/shared/Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <Reveal>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          {eyebrow && (
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="max-w-2xl leading-7 text-ink-soft">{description}</p>
          )}
        </div>
        {action && (
          <Link
            href={action.href}
            className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent"
          >
            {action.label}
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        )}
      </div>
    </Reveal>
  );
}
