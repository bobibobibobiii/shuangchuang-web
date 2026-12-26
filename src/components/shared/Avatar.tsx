import Image from "next/image";

export default function Avatar({
  src,
  name,
  className = "h-14 w-14 text-lg",
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  if (src) {
    return (
      <span
        className={`relative inline-block shrink-0 overflow-hidden rounded-full border border-line ${className}`}
      >
        <Image src={src} alt={name} fill sizes="96px" className="object-cover" />
      </span>
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-paper ${className}`}
      aria-hidden="true"
    >
      {name.charAt(0)}
    </span>
  );
}
