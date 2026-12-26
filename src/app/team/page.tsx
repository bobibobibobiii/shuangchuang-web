import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CertificateWall from "@/components/home/CertificateWall";
import { getCertificatePhotos } from "@/lib/photos";
import { galleryGroups } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "工程档案",
  description: "李泽湘双创特色班的工程实践、班级荣誉与课程现场。",
};

const sources = {
  robocon: "https://xuteli.bit.edu.cn/sysh/1fd3b3cb87f1425886a1e18b527bc865.htm",
  practice: "https://ac.bit.edu.cn/zhxw/177d41656c034f54a1f56884149bb90d.htm",
  xbotpark: "https://xuteli.bit.edu.cn/zhxw/cc2640940e4542af9dd345fb8287481a.htm",
};

export default function TeamPage() {
  const certificates = getCertificatePhotos();
  return <main className="flex flex-1 flex-col">
    <PageHeader eyebrow="Engineering and practice" title="工程档案" description="从机器人赛场到课程现场：在真实约束中协作、调试、推翻，再把系统带到可以运行的地方。" />
    <nav className="team-local-nav" aria-label="工程档案页内导航">
      <a href="#seasons">赛场记录 <span>01</span></a>
      <a href="#honors">班级荣誉 <span>02</span></a>
      <a href="#learning">培养现场 <span>03</span></a>
      <a href="#gallery">百花齐放 <span>04</span></a>
    </nav>
    <section id="seasons" className="border-b border-line bg-paper scroll-mt-24">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
        <div><p className="font-mono text-xs font-bold tracking-[0.09em] text-accent">01 / ROBOCON 2026</p><h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">两条赛道，<br />一次共同攻关。</h2><p className="mt-6 max-w-md leading-8 text-ink-soft">2026 年，双创班同学为骨干的队伍同时投入“沙排之王”与仿生足式机器人赛道：前者取得国家级一等奖、赛事精英奖季军与评委特别奖；后者取得国家级一等奖与国家级三等奖。</p><p className="mt-6 max-w-md text-sm leading-7 text-ink-soft">排球机器人与四足机器人面对不同的任务、机构和控制问题，背后是长期协作、反复迭代与走上现场的能力。</p></div>
        <div className="relative min-h-80 overflow-hidden md:min-h-[32rem]"><Image src="/photos/robocon-quad-match.webp" alt="2026 ROBOCON 仿生足式机器人比赛现场" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" /></div>
      </div>
    </section>
    <section className="border-b border-line bg-ink text-white"><div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-12 md:grid-cols-[0.65fr_1.35fr] md:py-16"><p className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">ROBOCON / 冠军 · 季军 · 单项奖</p><div className="flex flex-col gap-10">
      <div><p className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">2026 / 沙排之王</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">国家级一等奖 · 赛事精英奖季军 · 评委特别奖</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">第二十五届全国大学生机器人大赛 ROBOCON，双创班同学为骨干的车队获沙排之王赛道国家级一等奖、赛事精英奖季军与评委特别奖。</p></div>
      <div><p className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">2025 / ROBOCON VOLLEYBALL</p><h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">排球赛道全国冠军与最佳技术奖</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">第二十四届全国大学生机器人大赛 ROBOCON，北理工战队获排球挑战赛冠军与机器人排球最佳技术奖；队员全部为 2023 级双创班本科生。</p><a href={sources.robocon} target="_blank" rel="noreferrer" className="mt-6 inline-flex font-mono text-xs font-bold tracking-wide text-blue-200 underline underline-offset-4">阅读赛事报道 ↗</a></div>
    </div></div></section>
    <section className="border-b border-line bg-paper scroll-mt-24">
      <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-16 md:grid-cols-[0.85fr_1.15fr] md:py-24">
        <div><p className="font-mono text-xs font-bold tracking-[0.09em] text-accent">ROBOMASTER / 机甲大师</p><h2 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">三赛季迭代，<br />从并联腿到串联腿。</h2><p className="mt-6 max-w-md leading-8 text-ink-soft">从 2024 赛季的并联腿构型，到 2026 赛季的串联腿机器人——可全地形翻倒起身自救、大跳上 400mm 高地越障，并快速小陀螺平动。三个赛季持续投入 RoboMaster 机甲大师超级对抗赛。</p><p className="mt-6 max-w-md text-sm leading-7 text-ink-soft">双创班学生担任重要位置：23 级陈志鸿任 26 赛季队长、杨锐翔任副队长；24 级刘致远任视觉组长，王瑶程、冯圣爽作为队员参与。</p></div>
        <div className="relative min-h-80 overflow-hidden md:min-h-[32rem]"><Image src="/photos/rm-2026-series-leg-robot.webp" alt="2026 赛季 RoboMaster 串联腿机器人" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" /></div>
      </div>
    </section>
    <section className="border-b border-line bg-ink text-white"><div className="mx-auto grid w-full max-w-[1240px] gap-8 px-6 py-12 md:grid-cols-[0.65fr_1.35fr] md:py-16"><p className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">ROBOMASTER / 三赛季战报</p><div className="flex flex-col gap-8">
      <div><p className="text-sm leading-6 text-white/70"><span className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">2026</span> · 第二十五届全国大学生机器人大赛 · RoboMaster 2026 机甲大师超级对抗赛</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">团体奖 · 国家级一等奖</h2><p className="mt-3 text-sm leading-6 text-white/60">步兵机器人组 · 机器人竞技奖 国家级二等奖</p><p className="mt-1 text-sm leading-6 text-white/60">英雄机器人组 · 机器人竞技奖 国家级一等奖</p></div>
      <div><p className="text-sm leading-6 text-white/70"><span className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">2025</span> · 第二十四届全国大学生机器人大赛 · RoboMaster 2025 机甲大师超级对抗赛</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">团体奖 · 国家级三等奖</h2><p className="mt-3 text-sm leading-6 text-white/60">步兵机器人组 · 机器人竞技奖 国家级三等奖</p></div>
      <div><p className="text-sm leading-6 text-white/70"><span className="font-mono text-xs font-bold tracking-[0.12em] text-blue-200">2024</span> · 第二十三届全国大学生机器人大赛 · RoboMaster 2024 机甲大师超级对抗赛</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">团体奖 · 国家级一等奖</h2><p className="mt-3 text-sm leading-6 text-white/60">步兵机器人组 · 机器人竞技奖 国家级一等奖</p></div>
    </div></div></section>
    <section id="honors" className="honor-section scroll-mt-24" aria-labelledby="honor-title">
      <div className="honor-section__head"><div><p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">02 / CLASS HONORS</p><h2 id="honor-title">班级荣誉</h2></div><div><p>每张证书记录一段真实的投入，点击任意奖状可放大查看。</p></div></div>
      <CertificateWall photos={certificates} />
    </section>
    <section id="learning" className="border-b border-line bg-surface scroll-mt-24"><div className="mx-auto grid w-full max-w-[1240px] gap-0 px-6 py-16 md:grid-cols-3 md:py-24">
      <article className="border-t border-line py-6 md:border-r md:pr-7"><span className="font-mono text-xs text-accent">课程</span><h2 className="mt-4 font-display text-2xl font-extrabold">项目制学习</h2><p className="mt-3 text-sm leading-7 text-ink-soft">围绕机器人竞赛开发工程原理、定量化工程分析、机械设计基础等配套课程，把学习带进具体任务。</p><Link href="/practice" className="archive-link">查看培养实践 ↗</Link></article>
      <article className="border-t border-line py-6 md:border-r md:px-7"><span className="font-mono text-xs text-accent">实践</span><h2 className="mt-4 font-display text-2xl font-extrabold">产品设计实践</h2><p className="mt-3 text-sm leading-7 text-ink-soft">2025 年，2024 级学生在深圳科创学院完成为期五周的特色实践课程。</p><a href={sources.practice} target="_blank" rel="noreferrer" className="archive-link">课程报道 ↗</a></article>
      <article className="border-y border-line py-6 md:border-y-0 md:pl-7"><span className="font-mono text-xs text-accent">访学</span><h2 className="mt-4 font-display text-2xl font-extrabold">走近工程现场</h2><p className="mt-3 text-sm leading-7 text-ink-soft">2024 年，2023 级学生赴松山湖 XbotPark 机器人基地参观学习，开展交流座谈与企业参访。</p><a href={sources.xbotpark} target="_blank" rel="noreferrer" className="archive-link">活动报道 ↗</a></article>
    </div></section>
    <section id="gallery" className="gallery-section scroll-mt-24" aria-labelledby="gallery-title">
      <div className="gallery-section__head"><div><p className="font-mono text-xs font-bold tracking-[0.12em] text-accent">04 / BLOOMING</p><h2 id="gallery-title">百花齐放</h2></div><p>科创、国际交流、志愿服务与文体实践，每一条路径都在各自的土壤里绽放。</p></div>
      {galleryGroups.map((g) => (
        <div key={g.id} className="gallery-group">
          <div className="gallery-group__head"><h3><span className="gallery-group__index">{g.index}</span>{g.label} · {g.title}</h3><p>{g.description}</p></div>
          <div className="gallery-group__photos">
            {g.photos.map((src) => <figure key={src}><Image src={src} alt={`${g.label}${g.title}`} width={800} height={600} sizes="(min-width: 900px) 30vw, (min-width: 560px) 48vw, 100vw" /></figure>)}
          </div>
        </div>
      ))}
    </section>
    <section className="bg-paper"><div className="mx-auto grid w-full max-w-[1240px] gap-6 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24"><div className="relative min-h-72"><Image src="/photos/robocon-prep-team.jpg" alt="双创班同学围坐进行机器人备赛讨论" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" /></div><div className="self-center border-l-2 border-accent pl-6"><p className="font-display text-2xl font-bold leading-relaxed">遇到问题，开始动手。把每次讨论、每轮测试和每一次重来，变成下一次走得更远的基础。</p><p className="mt-4 text-sm leading-7 text-ink-soft">工程不只有一种答案。有人做机构，有人做电控、算法、视觉、产品和组织；共同完成的系统，会留下每一个人的印记。</p></div></div></section>
  </main>;
}
