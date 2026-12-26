export default function PageHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-6 py-16 md:py-24">
        {eyebrow && <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent">{eyebrow}</span>}
        <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-7xl">{title}</h1>
        {description && <p className="max-w-2xl text-base leading-8 text-ink-soft md:text-lg">{description}</p>}
      </div>
    </header>
  );
}
