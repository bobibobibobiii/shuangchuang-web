import Link from "next/link";

const officialLinks = [
  { href: "https://www.bit.edu.cn/", label: "北京理工大学" },
  { href: "https://xuteli.bit.edu.cn/", label: "徐特立学院" },
  { href: "https://ac.bit.edu.cn/", label: "自动化学院" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-6 py-16 md:grid-cols-[1.35fr_0.65fr_0.8fr]">
        <div>
          <p className="font-mono text-[0.68rem] tracking-[0.1em] text-blue-200">BIT · LI ZEXIANG INNOVATION CLASS</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">自主卓越，自驱有为。</h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">以真实工程实践为特色，支持学生主动探索与多元成长的创新人才培养共同体。</p>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-white/45">站内导航</span>
          <Link href="/practice" className="text-sm text-white/70 hover:text-white">培养实践</Link>
          <Link href="/team" className="text-sm text-white/70 hover:text-white">工程档案</Link>
          <Link href="/people" className="text-sm text-white/70 hover:text-white">人物档案</Link>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[0.68rem] tracking-[0.1em] text-white/45">相关单位</span>
          {officialLinks.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="text-sm text-white/70 hover:text-white">{link.label}</a>)}
        </div>
      </div>
      <div className="border-t border-white/15"><div className="mx-auto flex w-full max-w-[1240px] flex-col gap-2 px-6 py-5 font-mono text-[0.68rem] text-white/45 sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} 李泽湘双创特色班</span><span>真实工程 · 多元成长 · 一起向前</span></div></div>
    </footer>
  );
}
