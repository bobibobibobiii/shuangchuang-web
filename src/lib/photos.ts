import fs from "node:fs";
import path from "node:path";

export type PhotoItem = { src: string; alt: string };

export const decorativePhotos = {
  chronicle: [
    { src: "/photos/hero-group.jpg", alt: "双创班同学与李泽湘教授合影" },
    { src: "/photos/cohort24-group.jpg", alt: "24 级同学合影" },
    { src: "/photos/minicamp-24.jpg", alt: "minicamp 集训现场" },
    { src: "/photos/course-programming.jpg", alt: "程序设计实践" },
  ],
  team: [
    { src: "/photos/robocon-2026-team.jpg", alt: "2026 ROBOCON 全体合影" },
    { src: "/photos/robocon-volleyball-match.jpg", alt: "排球机器人比赛现场" },
    { src: "/photos/robocon-quad-match.webp", alt: "四足机器人比赛现场" },
    { src: "/photos/course-product-4.jpg", alt: "产品设计实践作品" },
  ],
  people: [
    { src: "/photos/cohort24-group.jpg", alt: "双创班同学合影" },
    { src: "/photos/zerone-group.jpg", alt: "同学参访交流合影" },
    { src: "/photos/robocon-volleyball-team.jpg", alt: "机器人车队成员合照" },
    { src: "/photos/course-engineering.jpg", alt: "工程原理课程实践" },
  ],
} satisfies Record<string, PhotoItem[]>;

const photos: PhotoItem[] = [
  { src: "/photos/robocon-2026-team.jpg", alt: "2026 ROBOCON 全体大合影" },
  { src: "/photos/robocon-volleyball-match.jpg", alt: "排球比赛现场" },
  { src: "/photos/robocon-quad-match.webp", alt: "四足机器人比赛现场" },
  { src: "/photos/robocon-robots-display.jpg", alt: "两台排球车与两台四足机器人在展板前合影" },
  { src: "/photos/robocon-prep-team.jpg", alt: "备赛现场,围坐讨论" },
  { src: "/photos/robocon-prep-helmets.jpg", alt: "备赛现场,整齐的头盔" },
  { src: "/photos/robocon-volleyball-team.jpg", alt: "排球车队成员合照" },
  { src: "/photos/robocon-audience.jpg", alt: "现场观赛" },
  { src: "/photos/robocon-referee.jpg", alt: "担任现场裁判的双创班同学" },
  { src: "/photos/robocon-volleyball-front.jpg", alt: "排球前车" },
  { src: "/photos/robocon-volleyball-back.jpg", alt: "排球后车" },
  {
    src: "/photos/rm-2026-series-leg-robot.webp",
    alt: "2026 赛季 RoboMaster 串联腿机器人,全地形翻倒起身自救,可大跳上 400mm 高地越障",
  },
  { src: "/photos/rm-2024-parallel-leg-robot.jpg", alt: "2024 赛季 RoboMaster 并联腿机器人" },
];

export default photos;

const CERT_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

// 奖状墙:读取 public/certificates/ 目录,放入图片即自动展示(按文件名排序)。
export function getCertificatePhotos(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "certificates");
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => CERT_EXTENSIONS.includes(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, "zh", { numeric: true }))
      .map((f) => `/certificates/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

// 班级共同体:读取 public/photos/community/ 目录,放入照片即自动展示。
export function getCommunityPhotos(): PhotoItem[] {
  try {
    const dir = path.join(process.cwd(), "public", "photos", "community");
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => CERT_EXTENSIONS.includes(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, "zh", { numeric: true }))
      .map((f) => ({ src: `/photos/community/${encodeURIComponent(f)}`, alt: "班级共同体照片" }));
  } catch {
    return [];
  }
}
