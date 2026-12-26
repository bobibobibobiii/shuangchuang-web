import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "培养实践",
  description: "李泽湘双创特色班的课程、项目、竞赛与现场实践。",
};

const sources = {
  practice: "https://ac.bit.edu.cn/zhxw/177d41656c034f54a1f56884149bb90d.htm",
  xbotpark: "https://xuteli.bit.edu.cn/zhxw/cc2640940e4542af9dd345fb8287481a.htm",
};

const records = [
  { date: "2023.11", title: "项目制培养的公开介绍", body: "徐特立学院报道：北京理工大学双创特色班依托徐特立学院和自动化学院，以项目制教学为特色。", href: "https://xuteli.bit.edu.cn/zhxw/7fa83ff63c334d7c8d6b5d866341447d.htm", source: "徐特立学院" },
  { date: "2024.06", title: "赴 XbotPark 机器人基地参观学习", body: "2023 级学生赴松山湖 XbotPark 机器人基地参访，并围绕创新创业人才培养展开交流。", href: "https://xuteli.bit.edu.cn/zhxw/cc2640940e4542af9dd345fb8287481a.htm", source: "徐特立学院" },
  { date: "2025.04", title: "校、企、地共研人才培养", body: "面向双创班的交流会在北理工举办，学生代表分享科技创新竞赛实践或科技创业市场实战中的成长轨迹。", href: "https://xuteli.bit.edu.cn/rcpys/eacd7e55f3474300b75e5b6e761852f0.htm", source: "徐特立学院" },
  { date: "2025.08", title: "ROBOCON 排球挑战赛夺冠", body: "北京理工大学 ROBOCON 战队获第二十四届全国大学生机器人大赛 ROBOCON 排球挑战赛冠军，并获该赛道最佳技术奖。", href: "https://xuteli.bit.edu.cn/sysh/1fd3b3cb87f1425886a1e18b527bc865.htm", source: "徐特立学院" },
  { date: "2025.09", title: "产品设计实践课程结课", body: "自动化学院报道：2024 级学生在深圳科创学院开展为期五周的《产品设计实践》特色实践课程。", href: "https://ac.bit.edu.cn/zhxw/177d41656c034f54a1f56884149bb90d.htm", source: "自动化学院" },
];

export default function PracticePage() {
  return (
    <main className="flex flex-1 flex-col">
      <PageHeader eyebrow="Learning by building" title="培养实践" description="课程打底，项目协作，走进现场。在真实问题里学习如何发现、判断、动手和复盘。" />
      <section className="border-b border-line bg-paper"><div className="mx-auto grid w-full max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-[0.78fr_1.22fr] md:py-24"><div><p className="font-mono text-xs font-bold tracking-[0.1em] text-accent">01 / COURSE</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.06em] md:text-6xl">从原理，<br />到可以运行。</h2></div><div><p className="max-w-3xl font-display text-xl leading-9 text-ink-soft">围绕工程问题，课程不是终点。工程原理、定量化工程分析、机械设计基础等训练，为后面的设计、制作、测试与复盘提供共同语言。</p><div className="mt-10 grid border-t border-line sm:grid-cols-3">{[["01","理解约束","先理解问题、场景和边界。"],["02","提出方案","让想法可以被讨论、被验证。"],["03","反复迭代","在失败、反馈和协作中继续向前。"]].map(([number,title,body]) => <article key={number} className="border-b border-line py-6 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"><span className="font-mono text-xs font-bold text-accent">{number}</span><h3 className="mt-5 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-ink-soft">{body}</p></article>)}</div></div></div></section>
      <section className="border-b border-line bg-surface"><div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24"><div className="relative min-h-80 overflow-hidden"><Image src="/photos/course-product-8.webp" alt="产品设计实践课程中的学生作品" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" /></div><div className="self-center"><p className="font-mono text-xs font-bold tracking-[0.1em] text-accent">02 / PRODUCT</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.06em]">把课堂延伸到产品、现场与人。</h2><p className="mt-6 text-sm leading-8 text-ink-soft">2025 年，2024 级学生在深圳科创学院完成为期五周的《产品设计实践》特色实践课程，并走进企业与研发现场，在具体用户、场景和产品之间学习判断。</p><a href={sources.practice} target="_blank" rel="noreferrer" className="mt-6 inline-flex font-mono text-xs font-bold tracking-wide text-accent underline underline-offset-4">阅读课程报道 ↗</a></div></div></section>
      <section className="bg-paper"><div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24"><div><p className="font-mono text-xs font-bold tracking-[0.1em] text-accent">03 / FIELD</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.06em]">去到制造发生的地方。</h2><p className="mt-6 max-w-md text-sm leading-8 text-ink-soft">从 XbotPark 机器人基地的参访交流，到赛事现场的高强度协作，实践让抽象的“创新”回到真实产品、供应链、用户与团队之中。</p><a href={sources.xbotpark} target="_blank" rel="noreferrer" className="mt-6 inline-flex font-mono text-xs font-bold tracking-wide text-accent underline underline-offset-4">阅读基地参访报道 ↗</a></div><div className="relative min-h-80 overflow-hidden"><Image src="/photos/zerone-lecture.jpg" alt="24 级学生赴零一学院听讲交流的现场" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" /></div></div></section>
      <section id="chronicle" className="bg-paper"><div className="mx-auto grid w-full max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-[0.78fr_1.22fr] md:py-24"><div><p className="font-mono text-xs font-bold tracking-[0.1em] text-accent">04 / CHRONICLE</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.06em] md:text-5xl">从成立到赛场，<br />一起走过的节点。</h2></div><ol className="relative border-l border-line">{records.map((record) => <li key={record.date + record.title} className="relative ml-8 border-b border-line py-8 first:pt-0"><span className="absolute -left-[2.55rem] top-9 h-4 w-4 border-4 border-paper bg-accent first:top-1" aria-hidden="true" /><time className="font-mono text-xs font-bold tracking-wider text-accent">{record.date}</time><h3 className="mt-3 font-display text-xl font-extrabold tracking-tight md:text-2xl">{record.title}</h3><p className="mt-3 max-w-2xl leading-8 text-ink-soft">{record.body}</p><a href={record.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex font-mono text-xs font-semibold tracking-wide text-accent underline underline-offset-4">{record.source} · 原始报道 ↗</a></li>)}</ol></div></section>
    </main>
  );
}
