const palettes = [
  ["#e8eefb", "#c6d6f4", "#175ddc"],
  ["#e3f0f8", "#c2dcee", "#1c6ea8"],
  ["#e9ecf5", "#ccd3e6", "#4356a0"],
  ["#e4f2ef", "#c2ded8", "#1e7a6d"],
  ["#eef0f6", "#d3d7e4", "#5a6488"],
  ["#e6eef0", "#c5d8dd", "#2a7387"],
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export default function CoverPlaceholder({
  label,
  seed,
  className = "",
}: {
  label: string;
  seed: string;
  className?: string;
}) {
  const h = hashString(seed);
  const [c1, c2, c3] = palettes[h % palettes.length];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 60%, ${c1} 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(${c3}22 1px, transparent 1px), linear-gradient(90deg, ${c3}22 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-30"
        style={{ background: c3 }}
      />
      <span className="absolute bottom-2 left-3 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        {label}
      </span>
    </div>
  );
}
