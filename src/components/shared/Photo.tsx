import Image from "next/image";
import CoverPlaceholder from "./CoverPlaceholder";

export default function Photo({
  src,
  alt,
  sizes = "(min-width: 768px) 50vw, 100vw",
  label,
  className = "",
}: {
  src?: string;
  alt: string;
  sizes?: string;
  label?: string;
  className?: string;
}) {
  if (!src) {
    return (
      <CoverPlaceholder seed={alt} label={label ?? "PHOTO"} className={className} />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}
