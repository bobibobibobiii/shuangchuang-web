"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ScrollProgress from "@/components/shared/ScrollProgress";

const links = [
  { href: "/", label: "首页" },
  { href: "/practice", label: "培养实践" },
  { href: "/team", label: "工程档案" },
  { href: "/people", label: "人物档案" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className={`sticky top-0 z-50 ${isHome ? "bg-transparent pt-4" : "border-b border-line bg-paper/95 backdrop-blur"}`}>
      <nav className={`relative mx-auto flex items-center justify-between ${isHome ? "min-h-[4.7rem] w-[calc(100%_-_3rem)] max-w-[1240px] rounded-full border border-[#d8deec] bg-white/85 px-7 shadow-[0_8px_24px_rgba(26,45,79,0.08)] backdrop-blur md:px-9" : "min-h-16 w-full max-w-[1240px] px-6"}`} aria-label="主导航">
        <Link href="/" className="flex min-h-12 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="李泽湘双创特色班标志" width={30} height={30} className="h-7 w-7 object-contain brightness-0" />
          <span className="font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">李泽湘双创特色班</span>
          <span className="hidden border-l border-line pl-2.5 font-mono text-[0.63rem] tracking-[0.08em] text-ink-faint xl:inline">BIT · EST. 2023</span>
        </Link>

        <div className="hidden h-full items-center gap-7 lg:flex">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname === link.href;
            return <Link key={link.href} href={link.href} className={`py-5 text-sm transition-colors ${active ? "font-semibold text-accent" : "text-ink-soft hover:text-ink"}`}>{link.label}</Link>;
          })}
        </div>

        <ScrollProgress />
        <button type="button" aria-label="切换菜单" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="grid h-11 w-11 place-items-center border border-ink/20 text-ink lg:hidden">
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>
      {open && <div className="border-t border-line bg-paper lg:hidden"><div className="mx-auto flex w-full max-w-[1240px] flex-col px-6 py-3">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="min-h-11 py-2.5 text-sm text-ink-soft hover:text-accent">{link.label}</Link>)}</div></div>}
    </header>
  );
}
