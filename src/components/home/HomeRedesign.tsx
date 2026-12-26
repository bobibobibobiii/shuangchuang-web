import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { getHonorStats, getSite, personSlug } from "@/lib/site";
import { getCommunityPhotos } from "@/lib/photos";

const sources = {
  founding:
    "https://xuteli.bit.edu.cn/zhxw/7fa83ff63c334d7c8d6b5d866341447d.htm",
  practice:
    "https://ac.bit.edu.cn/zhxw/177d41656c034f54a1f56884149bb90d.htm",
  robocon:
    "https://xuteli.bit.edu.cn/sysh/1fd3b3cb87f1425886a1e18b527bc865.htm",
  xbotpark:
    "https://xuteli.bit.edu.cn/zhxw/cc2640940e4542af9dd345fb8287481a.htm",
};

function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="source-link">
      {children}
      <ArrowUpRight aria-hidden="true" size={13} weight="bold" />
    </a>
  );
}

function SectionMark({ number, title }: { number: string; title: string }) {
  return <div className="section-mark"><span>{number}</span><span>{title}</span></div>;
}

export default function HomeRedesign() {
  const site = getSite();
  const stats = getHonorStats(site);
  const communityPhotos = getCommunityPhotos();

  return (
    <main className="home-redesign">
      <section className="hero-editorial" aria-labelledby="hero-title">
        <div className="hero-editorial__grid">
          <div className="hero-editorial__copy">
            <p className="eyebrow">北京理工大学 · 李泽湘双创特色班</p>
            <h1 id="hero-title" className="hero-editorial__slogan"><span>自主卓越</span><span>自驱有为</span></h1>
            <p className="hero-editorial__intro">李泽湘双创特色班由北京理工大学依托徐特立学院和自动化学院（机器人工程专业）设立而成，将从新生中选拔本科生，由国际机器人与自动化领域专家李泽湘教授指导，协同北京理工大学多学科专家团队，汇集学术界、工业界、创投界先进育人资源，着力锻造学生创新意识与科创能力。对符合培养要求的本科毕业生，按照4（本科）+3（硕士）方式本硕打通，培养能驾驭“硬核”科技与产业发展双向需求的卓越工程师与行业创新创业领军人才。</p>
            <div className="hero-editorial__actions">
              <a className="button button--ink" href="#engineering">看工程实践 <span aria-hidden="true">↓</span></a>
              <a className="button button--quiet" href="/practice">了解培养实践 <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="hero-editorial__image">
            <Image src="/photos/hero-group.jpg" alt="李泽湘双创特色班同学合影" fill priority sizes="(min-width: 1024px) 54vw, 100vw" className="object-cover" />
            <div className="hero-editorial__caption"><span>共同体，不是同一种履历。</span><span>01 / 05</span></div>
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="培养特点">
        <div className="proof-band__inner">
          <article className="proof-band__award"><div className="proof-band__metric"><span className="proof-band__number">{stats.documentedAwardTotal}</span><span className="proof-band__unit">人次</span></div><p>累计获奖，覆盖竞赛、科研、创新创业与学业实践。</p><small>23 级 306 · 24 级 119 · 25 级 27</small></article>
          <article><div className="proof-band__metric"><span className="proof-band__number">{stats.cohorts}</span><span className="proof-band__unit">届</span></div><p>同学在同一片工程土壤里，走出不同的成长路径。</p></article>
          <article><div className="proof-band__metric"><span className="proof-band__number">{site.people.length}</span><span className="proof-band__unit">人</span></div><p>已入档成员，名字、方向与经历持续汇入班级档案。</p></article>
          <article><div className="proof-band__metric"><span className="proof-band__number">{stats.teamHonorCount}</span><span className="proof-band__unit">项</span></div><p>班级荣誉，完整记录收录在工程档案。</p></article>
        </div>
      </section>

      <nav className="home-section-nav" aria-label="首页内容导航"><div><span>探索双创班</span><a href="#approach">培养理念</a><a href="#engineering">工程实践</a><a href="#paths">成长路径</a><a href="#spotlight">代表成员</a><a href="#archive">历史档案</a></div></nav>

      <section id="approach" className="content-section approach-section" aria-labelledby="approach-title">
        <div className="content-section__lead"><SectionMark number="01" title="培养理念与机制" /><h2 id="approach-title">把问题带进<br />真实场景。</h2></div>
        <div className="approach-section__body">
          <p className="intro-copy">这里的学习不只发生在课堂里。围绕工程问题，学生经历课程基础、项目协作、现场调试与复盘迭代；学校、学院、导师和项目实践共同提供支持。</p>
          <ol className="process-list">
            <li><span>01</span><div><strong>课程打底</strong><p>以工程原理、定量化工程分析、机械设计基础等课程建立解决问题的基础。</p></div></li>
            <li><span>02</span><div><strong>项目协作</strong><p>在具体任务中分工、沟通、试错，把抽象知识转化为可验证的方案。</p></div></li>
            <li><span>03</span><div><strong>真实反馈</strong><p>以竞赛、产品设计实践与访学为反馈场景，持续调整方案和方向。</p></div></li>
          </ol>
          <p className="evidence-note">课程与机器人实践的公开介绍见<SourceLink href={sources.robocon}>徐特立学院 2025 年报道</SourceLink>与<SourceLink href={sources.practice}>自动化学院 2025 年课程报道</SourceLink>。</p>
        </div>
      </section>

      <section id="engineering" className="engineering-feature" aria-labelledby="engineering-title">
        <div className="engineering-feature__image">
          <Image src="/photos/robocon-2026-match.jpg" alt="2026 年 ROBOCON 比赛现场" fill sizes="(min-width: 900px) 60vw, 100vw" className="object-cover" />
          <div className="engineering-feature__image-label">ROBOCON 2026 / 比赛现场</div>
        </div>
        <div className="engineering-feature__content">
          <SectionMark number="02" title="工程与机器人实践" />
          <h2 id="engineering-title">从一张白纸<br />到一场比赛。</h2>
          <p>工程训练的价值，不只在结果。它发生在方案推翻重来、机械与电控协同、反复调试和赛场临场判断的每一个细节里。</p>
          <div className="engineering-feature__results">
            <article className="engineering-feature__result"><span>2026</span><div><strong>ROBOCON 双赛道共同攻关</strong><p>“沙排之王”赛道获国家级一等奖、赛事精英奖季军、评委特别奖；仿生足式赛道获国家级一等奖、国家级三等奖。</p></div></article>
            <article className="engineering-feature__result"><span>2025</span><div><strong>ROBOCON 排球挑战赛</strong><p>2023 级 33 名同学组成参赛队伍，获全国冠军与机器人排球最佳技术奖。</p></div></article>
          </div>
          <SourceLink href={sources.robocon}>查看 2025 年排球赛道报道</SourceLink>
        </div>
      </section>

      <section className="content-section studio-section" aria-labelledby="studio-title">
        <div className="studio-section__image"><Image src="/photos/course-product-1.jpg" alt="产品设计实践课程中的学生作品" fill sizes="(min-width: 900px) 45vw, 100vw" className="object-cover" /></div>
        <div className="studio-section__copy">
          <SectionMark number="03" title="课程与项目实践" />
          <h2 id="studio-title">把课堂延伸到<br />产品、现场与人。</h2>
          <p>2025 年，2024 级学生在深圳科创学院完成为期五周的《产品设计实践》特色实践课程，并走进相关教育科技企业参访学习。</p>
          <SourceLink href={sources.practice}>查看课程官方报道</SourceLink>
        </div>
      </section>

      <section id="paths" className="paths-section" aria-labelledby="paths-title">
        <Image src="/photos/zerone-lecture.jpg" alt="" fill sizes="100vw" className="paths-section__bg" aria-hidden="true" />
        <div className="paths-section__scrim" aria-hidden="true" />
        <div className="paths-section__inner">
          <div className="paths-section__lead"><SectionMark number="04" title="多元成长路径" /><h2 id="paths-title">各自生长，<br />一起向前。</h2></div>
          <div className="paths-grid">
            <article><details open><summary><span>01</span><h3>竞赛与工程</h3><span aria-hidden="true">＋</span></summary><p>在团队任务中面对约束、建立分工，并完成可运行的系统。</p><Link href="/team">看工程档案 ↗</Link></details></article>
            <article><details><summary><span>02</span><h3>科研与学业</h3><span aria-hidden="true">＋</span></summary><p>从问题意识、方法训练到长期深入，找到自己的研究节奏。</p><Link href="/people">看人物档案 ↗</Link></details></article>
            <article><details><summary><span>03</span><h3>创业与产品</h3><span aria-hidden="true">＋</span></summary><p>观察真实需求，把技术能力放进具体的用户和场景里检验。</p><Link href="/practice">看培养实践 ↗</Link></details></article>
            <article><details><summary><span>04</span><h3>实习与实践</h3><span aria-hidden="true">＋</span></summary><p>走近行业、企业与现场，理解协作、责任和真实世界的复杂性。</p><Link href="/practice#chronicle">看发展纪事 ↗</Link></details></article>
          </div>
          <p className="paths-section__note">没有一种被预设的优秀。每个人都可以在实践中找到自己的节奏、方向与下一步。</p>
        </div>
      </section>

      <section id="spotlight" className="spotlight-section" aria-labelledby="spotlight-title">
        <div className="spotlight-section__heading"><SectionMark number="05" title="代表成员" /><h2 id="spotlight-title">同一片土壤，<br />不同的生长。</h2><p>有人走向赛场，有人把技术放进产品，有人从建模与科研问题出发。方向不同，投入真实。</p><figure className="spotlight-section__photo"><Image src="/photos/course-product-7.jpg" alt="同学在产品设计实践中展示项目方案" fill sizes="(min-width: 900px) 35vw, 100vw" className="object-cover" /><figcaption>项目展示 · 产品设计实践</figcaption></figure></div>
        <div className="spotlight-section__cards">
          <Link href={`/people/${personSlug("刘凯宁")}`}><span>工程 × 创业</span><h3>刘凯宁</h3><p>从 ROBOCON 团队协作出发，持续探索智能硬件、AI 与线下社交产品的真实场景。</p><small>查看人物档案 ↗</small></Link>
          <Link href={`/people/${personSlug("王玺淳")}`}><span>机器人 × 建模 × 实践</span><h3>王玺淳</h3><p>在机器人、数学建模与创新实践之间往返，把问题带进不同的真实现场。</p><small>查看人物档案 ↗</small></Link>
          <Link href={`/people/${personSlug("王玎")}`}><span>建模 × 量子计算 × 机器人</span><h3>王玎</h3><p>在数学建模、量子计算、创新创业与机器人竞赛之间持续构建自己的能力组合。</p><small>查看人物档案 ↗</small></Link>
        </div>
      </section>

      <section className="community-feature" aria-labelledby="community-title">
        <div className="community-feature__top"><div><SectionMark number="06" title="班级共同体" /><h2 id="community-title">一起生长，<br />彼此照亮。</h2></div><p>团队协作、同学互助、跨届传承与共同成长，让每一次尝试有回应，也让每个方向都有被看见的可能。</p></div>
        <div className="community-feature__gallery">
          {communityPhotos.map((photo) => (
            <figure key={photo.src}><Image src={photo.src} alt={photo.alt} width={800} height={600} sizes="(min-width: 900px) 30vw, (min-width: 560px) 48vw, 100vw" /></figure>
          ))}
        </div>
      </section>

      <section id="archive" className="archive-section" aria-labelledby="archive-title">
        <div><SectionMark number="07" title="历史与成果档案" /><h2 id="archive-title">让事实留下来，<br />让故事慢慢长出来。</h2></div>
        <div className="archive-section__timeline">
          <article><time>2023.11</time><h3>班级公开亮相</h3><p>学校报道明确其依托徐特立学院和自动化学院，以项目制教学为特色。</p><SourceLink href={sources.founding}>来源</SourceLink></article>
          <article><time>2024.06</time><h3>走进 XbotPark</h3><p>2023 级学生赴松山湖 XbotPark 机器人基地参观学习，开展交流座谈与参访。</p><SourceLink href={sources.xbotpark}>来源</SourceLink></article>
          <article><time>2025.08</time><h3>工程成果走上赛场</h3><p>北京理工大学 ROBOCON 战队获排球挑战赛冠军及最佳技术奖。</p><SourceLink href={sources.robocon}>来源</SourceLink></article>
        </div>
      </section>

      <section className="closing-section"><h2>找到自己的方向<br />把想法变成现实</h2></section>
    </main>
  );
}
