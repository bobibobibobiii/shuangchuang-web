export default function Tag({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "accent";
}) {
  return (
    <span
      className={`inline-flex items-center border border-current/10 px-2 py-0.5 font-mono text-xs tracking-wide ${
        tone === "accent"
          ? "bg-accent/10 text-accent-deep"
          : "bg-surface text-ink-soft"
      }`}
    >
      {children}
    </span>
  );
}
