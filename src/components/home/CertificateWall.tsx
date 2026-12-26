"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { CertificateEntry } from "@/lib/certificates";

export default function CertificateWall({ items, photos }: { items?: CertificateEntry[]; photos?: string[] }) {
  const srcs = useMemo(() => (items ? items.map((item) => item.src) : photos ?? []), [items, photos]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (srcs.length === 0) return <p className="certificate-empty">奖状资料整理中</p>;

  return (
    <>
      <div className="certificate-grid">
        {srcs.map((src) => (
          <button key={src} type="button" className="certificate-card" onClick={() => setOpen(src)} aria-label="放大查看奖状">
            <Image src={src} alt="奖状" width={720} height={540} sizes="11rem" />
          </button>
        ))}
      </div>
      {open && (
        <div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label="奖状查看器" onClick={(event) => { if (event.target === event.currentTarget) setOpen(null); }}>
          <button className="certificate-lightbox__close" type="button" aria-label="关闭" onClick={() => setOpen(null)}>✕</button>
          <div className="certificate-lightbox__image">
            <Image src={open} alt="奖状" fill sizes="100vw" className="object-contain" priority />
          </div>
        </div>
      )}
    </>
  );
}
