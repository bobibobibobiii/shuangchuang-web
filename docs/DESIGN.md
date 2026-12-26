# 李泽湘双创班 · 组织网站设计基准 (Phase 1 Design Doc)

> 本文件是整个项目的北极星。所有页面、组件、数据结构的实现都必须回到这里对齐。
> Design Read: **为招聘者与准成员构建的组织数字总部,以 Technical Archive 为核心语言、Swiss Grid 秩序 + 数据驱动的工程档案美学。**

---

## 1. Brand Strategy 品牌战略

### 1.1 我们是谁

不是"一个班级",而是一个由李泽湘老师牵头、依托北京理工大学的**小型高密度创新组织**。

核心事实:

- 规模小:每届人数有限,正在招收第四届
- 密度高:成员个体差异化能力强,人人真的在做东西
- 有传统:Robocon 连续三年参赛(排球赛道 x2、四足赛道 x1),班级学生是团队主力
- 有路径:特色课程 -> 项目 -> 竞赛/创业 -> 真实成果
- 有場域:深圳科创学院统一实践

一句话定位:

> **Small cohort. High output density.**
> 人少,但持续产出真实成果。

### 1.2 与普通班级的本质区别

| 普通班级 | 李泽湘双创班 |
| --- | --- |
| 行政单位,靠年级和专业划分 | 人才网络,靠项目和实践连接 |
| 输出 = 毕业率 | 输出 = 项目、竞赛、专利、公司 |
| 文化 = 集体活动 | 文化 = Build / Compete / Iterate |
| 存续 = 四年 | 存续 = 一届届积累的 Archive |

### 1.3 网站要让访问者形成的认知链

```text
这是一个很小的组织
    ↓
但这里聚集了一批非常强的人
    ↓
这些人长期一起做事情
    ↓
他们不断产生项目、竞赛、创业和实践成果
    ↓
这些成果形成组织文化
    ↓
所以这不是行政班级,是持续产生人才和项目的创新组织
```

网站**从不自己说"我们很优秀"**,只提供证据(数字、项目、人、时间线),让访问者自己得出结论。

### 1.4 核心品牌关键词

```text
BUILD    COMPETE    ITERATE    OUTPUT    DENSITY
ARCHIVE  NETWORK    TOGETHER
```

语言系统:全站使用组织语言(People / Builders / Projects / Missions / Output / Archive),
禁用校园官网语言(班级简介 / 班委成员 / 通知公告 / 荣誉展示 / 优秀学生)。
**用户决策(2026-08):网站纯宣传定位,任何"加入/报名/Join"页面与文案一律不出现。**
人称:少用"我们班",多用 "We build. / We compete. / We learn by building."

---

## 2. Information Architecture 信息架构

### 2.1 站点地图

```text
/                       Home          证明,不是介绍
/builders               People        Builder 身份卡网格
/builders/[slug]        Builder       个人数字身份 Profile
/projects               Projects      项目索引
/projects/[slug]        Project       项目档案页
/output                 Output        成果档案(可筛选)
/robotics               Robotics      Robocon 工程档案(文化页)
/robotics/[season]      Season        单赛季档案(2025-volleyball 等)
/practice               Practice      Learn by Building
/curriculum             Curriculum    How We Learn
/stories                Stories       真实故事索引
/stories/[slug]         Story         长文故事页
/network                Network       Cohorts + 人才网络图
/admin                  CMS           数据管理后台(仅管理员)
```

### 2.2 页面职责与数据来源

| 页面 | 职责 | 数据 |
| --- | --- | --- |
| Home | 10 秒内建立"强组织"认知 | org_stats, achievements, projects, robotics seasons |
| Builders | 展示人才密度 | students + 每人聚合的 project/achievement 数 |
| Builder Profile | 可直接放进简历的个人身份页 | students 全量关联数据 |
| Projects | 回答"他们到底做过什么" | projects + members + achievements |
| Output | 持续产出的证据档案 | achievements(年份/类型/届别/人员筛选) |
| Robotics | 工程文化,不是奖项墙 | competitions + entries + 成员 + 媒体 |
| Practice | 学习方式 = 真实世界反馈 | practices + participants + stories |
| Curriculum | 课程如何变成成果 | courses + course_outcomes -> projects |
| Stories | 人味 | stories |
| Network | 组织的长期性 | cohorts + students + 去向 |

### 2.3 核心数据关系(页面间的连接)

```text
Student ──┬── Project(成员)
          ├── Achievement(获得者)
          ├── Competition(参赛主力)
          └── Practice(参与者)

Project ──┬── Achievement(产出)
          ├── Competition(参赛载体)
          └── Course(课程产出)

Competition ── Competition Entry(逐赛季) ── 学生 ── 机器人
```

规则:**任何实体都不孤立存在**。页面上的每个卡片至少有一个指向其他实体的链接。
不写死"三届"或"Robocon":届数、比赛、赛道全部数据驱动,支持无限增长。

---

## 3. Visual Direction 视觉方向

### 3.1 三个候选方案

#### 方案 A:TECHNICAL ARCHIVE(技术档案 / Mission Control)★ 推荐

- **核心视觉语言**:深色锁定(zinc-950 近黑,不用纯黑),等宽数字,细网格线只用于组织真实内容,单一强调色(工程信号橙 #FF4D00 系),工程档案 / 航天任务控制中心的气质
- **排版**:无衬线大标题(Space Grotesk)+ 等宽数据字体(JetBrains Mono)+ 中文 Noto Sans SC;标题左对齐、大字号、紧字距
- **动效**:克制而有目的——数字 count-up、滚动时间线生长、卡片 hover 揭示关联数据;GSAP 只用于时间线 scrub,Motion 负责进场与微交互
- **首页结构**:宣言式 Hero("NOT A CLASS. AN ORGANIZATION.")+ Org Status 实时数据条 + 输出时间线 + 精选项目 + Robocon 档案带
- **适合的原因**:与 Robocon 工程文化同构;"档案感"天然契合数据驱动与持续增长;招聘者场景下传达"这批人是工程师,不是活动积极分子"

#### 方案 B:BRUTALIST ORGANIZATION(瑞士粗野主义)

- **核心视觉语言**:纸白底 + 巨型黑体 + 0 圆角 + 红色单一强调,粗黑边框,海报式构图,信息直接袒露
- **排版**:超大 grotesk,强网格,几乎无装饰
- **动效**:极少,hover 反色为主
- **首页结构**:大字宣言占满首屏,下面是原始数据列表
- **适合的原因**:最有"攻击性",反 AI 模板感最强
- **风险**:偏"印刷海报",科技感和数据感弱于 A;长页面 sustain 难度高

#### 方案 C:DIGITAL NETWORK(数字网络 / 星图)

- **核心视觉语言**:深色底 + 人/项目/奖项作为节点的关系网络,canvas 力导向图,青色强调
- **排版**:等宽 + 小字号标签,网络图是绝对主角
- **动效**:节点 hover 高亮关联子图,滚动时网络逐渐成形
- **首页结构**:整屏网络图 Hero,节点即导航
- **适合的原因**:最直白地表达"人才网络"
- **风险**:容易滑向"AI 创业公司官网"的俗套;网络图作为全场主角信息效率低,招聘者要的是证据不是隐喻

### 3.2 决策:**内容明确的浅色品牌站(Kinsta 参照)+ 工程档案数据语言**

用户明确要求:参考 kinsta.com,首页内容明确,一张大合影 + 大字表示我们是谁。

- **主题**:浅色锁定(不是深色档案)。Kinsta 式清晰:每一节的标题直接陈述价值,信息第一,零抽象装饰
- **保留方案 A 的数据基因**:等宽数字、精确的工程档案感(Output / Robotics 页),但不承担主视觉
- **Hero**:大字宣言(我们是谁)+ 大合影(真实班级合照)。这是品牌决定,优先级高于一切排版偏好
- **Network 节点图**:降级为 Network 页的章节交互,不做主视觉
- **强调色**:#175DDC(用户决策 2026-08:参考 bitwarden.com 的科研蓝,白底深蓝黑字,单一强蓝 accent;替换原工程橙方案)

### 3.3 设计令牌

```text
背景      #FCFCFA (off-white, 非纯白)
面板      #F4F4F0 / hairline #E4E4DE
文字主    #111113 (near-black)
文字次    #55555C
强调色    #175DDC (科研蓝,参考 Bitwarden,全站唯一 accent,锁定)
等宽数据  JetBrains Mono (所有数字、统计、档案标签)
标题展示  Space Grotesk (拉丁/数字) / Noto Sans SC 700-900 (中文)
圆角      全站统一 8px(按钮/卡片/输入框一致)
```

- 明暗模式:品牌锁定浅色单模式(内容明确 = 浅色),不做双模式
- Dials: `DESIGN_VARIANCE 6 / MOTION_INTENSITY 5 / VISUAL_DENSITY 4`
- 首页结构(Kinsta 式清晰,每节标题直接陈述):

```text
1. Hero        大字"我们是谁" + 大合影 + 2 个 CTA(见 Output / Builders)
2. Org Status  03 COHORTS / XX BUILDERS / XX PROJECTS / XX AWARDS (数据库实时)
3. Who We Are  一段直白陈述:小组织,高密度,持续产出(配组织机制说明)
4. Output      精选成果(最新奖项/项目/创业),标题直接说"证据在这"
5. Robotics    Robocon 赛季带(工程文化)
6. Builders    人(身份卡预览)
7. Stories     真实故事
8. Closing     品牌收尾(纯宣传宣言,无任何报名/加入入口)
```

- 全站硬规则:零 em-dash;eyebrow 每三节最多一个;hero 不超过 4 个文本元素;所有数字从数据库来,不手写

---

## 4. Database Schema 数据库设计

PostgreSQL (Supabase)。所有内容数据驱动,支持任意届数、任意比赛、任意赛道。

```text
cohorts                 届别
  id            PK
  index         int          第几届(1,2,3...)
  name          text         "第一届"
  year          int          入学年份
  status        enum         recruiting|active|graduated
  description   text

students                Builder
  id            PK
  slug          unique
  name          text
  cohort_id     FK -> cohorts
  major         text         专业
  roles         text[]       Robotics / AI / Entrepreneurship...
  bio           text
  photo_url     text
  github_url    text
  portfolio_url text
  linkedin_url  text
  featured      bool         首页是否展示
  grad_direction text        毕业去向(创业/大厂/科研/读研...)

projects
  id            PK
  slug          unique
  name          text
  tagline       text         一句话
  problem       text
  solution      text         What We Built
  tech          text[]
  status        enum         active|shipped|archived
  cover_url     text
  external_url  text
  started_at    date
  ended_at      date nullable

project_members         Student <-> Project (n:n + 角色)
  project_id    FK
  student_id    FK
  role          text         机械/电控/算法/队长...

achievements            所有成果 = Output
  id            PK
  title         text
  type          enum         competition|startup|research|product|robotics|patent|publication|project|internship|impact
  level         enum         international|national|provincial|school
  year          int
  date          date
  description   text
  project_id    FK -> projects nullable
  competition_id FK -> competitions nullable

achievement_recipients  Achievement <-> Student (n:n,可挂团队名)
  achievement_id FK
  student_id    FK nullable
  team_name     text nullable

competitions            比赛本身(Robocon / 挑战杯 / ...)
  id            PK
  slug          unique
  name          text
  organizer     text
  description   text

competition_entries     逐赛季参赛档案(Robocon 文化的载体)
  id            PK
  competition_id FK
  season        int          年份
  track         text         排球/四足/...(可自由新增)
  robot_name    text
  result        text         全国一等奖 等
  summary       text
  members       jsonb 或经 competition_entry_members 关联
  cover_url     text
  video_url     text

competition_entry_members
  entry_id      FK
  student_id    FK

practices               实践(深圳科创学院/企业/创业/工程/科研/社会)
  id            PK
  slug          unique
  name          text
  type          enum         institute|enterprise|startup|engineering|research|social
  location      text
  period        text         "2025.07 - 2025.08"
  description   text
  cover_url     text

practice_participants   Practice <-> Student
  practice_id   FK
  student_id    FK

courses                 课程
  id            PK
  code          text
  name          text
  stage         text         基础/进阶/实战
  description   text
  sort_order    int

course_outcomes         Course -> Project/Achievement (课程产出连接)
  course_id     FK
  project_id    FK nullable
  achievement_id FK nullable

stories
  id            PK
  slug          unique
  title         text
  excerpt       text
  content       text         markdown
  cover_url     text
  author_id     FK -> students
  tags          text[]
  published_at  timestamp

org_stats               首页 Live Statistics(管理员可改)
  key           PK           cohorts|builders|projects|awards|startups|missions
  label         text
  value         int
  suffix        text nullable
  sort_order    int
```

要点:

- 首页数字 = `org_stats` 或由聚合查询实时计算,绝不硬编码
- 没有任何表写死"三届"或"Robocon";`track`/`type` 全部开放枚举
- 媒体(图片/视频)用 Supabase Storage,表里只存 URL

---

## 5. Component Architecture 组件架构

```text
app/
  layout.tsx                 字体加载(next/font)、OG/SEO、全局主题
  page.tsx                   Home
  builders/page.tsx          + [slug]/page.tsx
  projects/page.tsx          + [slug]/page.tsx
  output/page.tsx
  robotics/page.tsx          + [season]/page.tsx
  practice/page.tsx
  curriculum/page.tsx
  stories/page.tsx           + [slug]/page.tsx
  network/page.tsx
  join/page.tsx
  admin/(dashboard|students|projects|achievements|competitions|practices|courses|stories|stats)
supabase/
  migrations/                SQL schema
  seed.sql                   种子数据(明确标注为占位,经 CMS 替换)
components/
  layout/    Navbar / Footer / PageHeader
  home/      Hero / OrgStatus / OutputTimeline / FeaturedProjects / RoboticsStrip / NetworkPreview / ProofSection
  builders/  BuilderCard / BuilderGrid / BuilderProfile
  projects/  ProjectCard / ProjectGrid / ProjectDetail
  output/    OutputList / OutputFilter(年份/类型/届别/人员)
  robotics/  SeasonTimeline / SeasonArchive / RobotSpec
  shared/    StatCounter(count-up) / Tag / Reveal(whileInView) / NetworkGraph(SVG)
  admin/     DataTable / EntityForm / ImageUploader
lib/         supabase.ts / queries.ts(所有数据读取集中在此) / types.ts
```

动效分工(遵守 skill):

- `motion/react`:进场 reveal、hover 物理、count-up(仅 transform/opacity)
- GSAP ScrollTrigger:仅 Home 输出时间线的 scrub 生长一处(按 canonical skeleton,`start:"top top"`)
- 全部动效包 `useReducedMotion`;零 `window.addEventListener('scroll')`
- Network 图:纯 SVG + 少量节点(几十个量级),不引 D3,不为炫技堆库

---

## 6. SEO / 分享 / 性能

- 每页独立 `generateMetadata`;OG 卡片用品牌视觉(1200x630,组织名 + 一句宣言 + 橙色网格)
- sitemap.ts / robots.ts / favicon + apple-touch-icon
- 首页 LCP:Hero 文字为主,图片全部 `next/image`;RSC 优先,交互隔离在 client leaf
- 移动端:所有非对称布局在 `<768px` 显式塌缩为单列

---

## 7. 验收标准(对照需求 25 节)

1. 首页 10 秒:宣言 Hero + 真实数字条 -> "小组织,强输出"
2. Builders:每人有真实标签、项目数、奖项数,可点进 Profile
3. Projects:Problem / Built / Team / Tech / Result 结构完整,关联人和奖项
4. Output:按年/类型筛选,感受持续产出
5. Robotics:逐赛季档案,机器人、成员、结果、迭代,读起来像文化不是新闻
6. Home 底部回扣:为什么这些成果会持续发生(课程->项目->输出 的路径)
7. 任意 Builder Profile 可直接作为求职身份页

---

## 8. 待确认事项(进入实现前)

1. 视觉方向确认(推荐 3.2 决策)
2. Supabase:是否已有项目?没有则先本地脚手架 + env 占位,建好后填入即通
3. 数据:先用真实感种子数据(明确标注),管理员后续经 /admin 替换为真实内容
