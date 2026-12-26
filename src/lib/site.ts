import fs from "node:fs";
import path from "node:path";
import { pinyin } from "pinyin-pro";
import bundled from "@/content/site.json";
import type {
  Cohort,
  HonorLevel,
  IndividualHonor,
  Person,
  SiteData,
} from "./types";

// 数据源:src/content/site.json(直接编辑此文件并重新部署即可更新内容)。
// 优先读取磁盘文件(导入后无需重新打包即可生效),失败时回退到打包内置版本。
export function getSite(): SiteData {
  try {
    const file = path.join(process.cwd(), "src", "content", "site.json");
    if (fs.existsSync(file)) {
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      if (parsed && Array.isArray(parsed.timeline)) return parsed as SiteData;
    }
  } catch {
    // ignore, fall back to bundled
  }
  return bundled as SiteData;
}

// 成员页 URL slug:中文姓名转拼音,避免静态导出的百分号编码文件名与托管平台解码不一致
export function personSlug(name: string): string {
  return pinyin(name, { toneType: "none", type: "array" })
    .join("")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function getPersonBySlug(site: SiteData, slug: string): Person | undefined {
  return site.people.find((p) => personSlug(p.name) === slug);
}

export const levelLabels: Record<HonorLevel, string> = {
  international: "国际级",
  national: "国家级",
  provincial: "省部级",
  school: "校级",
};

export const levelOrder: HonorLevel[] = [
  "international",
  "national",
  "provincial",
  "school",
];

function resultRank(result: string): number {
  if (/M奖|一等奖|冠军/.test(result)) return 0;
  if (/二等奖|亚军/.test(result)) return 1;
  if (/三等奖|专项奖|季军|H奖/.test(result)) return 2;
  return 3;
}

export function rolesForHonors(honors: IndividualHonor[]): string[] {
  const roles = new Set<string>();
  const text = honors.map((h) => `${h.award}${h.result}`).join(" ");
  if (/ROBOCON|RoboMaster|飞行器|巴哈|足球|排球/.test(text)) roles.add("Robotics");
  if (/量子|MCM|数学|物理|建模|英语/.test(text)) roles.add("Research");
  if (/青创|挑战杯|世纪杯|追梦杯|创新|创业/.test(text)) roles.add("Startup");
  return roles.size > 0 ? [...roles] : ["Builder"];
}

export interface HonorStats {
  cohorts: number;
  members: number;
  awardCount: number;
  documentedAwardTotal: number;
  documentedAwardCohortCount: number;
  topAwardCount: number;
  internationalCount: number;
  teamHonorCount: number;
  byLevel: Record<HonorLevel, number>;
}

export function getHonorStats(site: SiteData): HonorStats {
  const byLevel: Record<HonorLevel, number> = {
    international: 0,
    national: 0,
    provincial: 0,
    school: 0,
  };
  for (const h of site.individualHonors) {
    byLevel[h.level] += 1;
  }
  const members = site.cohorts.reduce(
    (sum, c) => sum + c.expectedSize,
    0,
  );
  const documentedCohorts = site.cohorts.filter(
    (cohort) => typeof cohort.reportedAwardCount === "number",
  );
  return {
    cohorts: site.cohorts.length,
    members,
    awardCount: site.individualHonors.length,
    documentedAwardTotal: documentedCohorts.reduce(
      (sum, cohort) => sum + (cohort.reportedAwardCount ?? 0),
      0,
    ),
    documentedAwardCohortCount: documentedCohorts.length,
    topAwardCount: byLevel.international + byLevel.national,
    internationalCount: byLevel.international,
    teamHonorCount: site.teamHonors.length,
    byLevel,
  };
}

export interface PersonCard {
  person: Person;
  awards: number;
  topResult: string | null;
  topAward: string | null;
  roles: string[];
}

export interface CohortGroup {
  cohort: Cohort;
  cards: PersonCard[];
  honorRecords: number;
  nationalOrAboveRecords: number;
}

// 同届成员按已录入的个人获奖条数降序，条数相同时按姓名稳定排序。
export function getCohortGroups(site: SiteData): CohortGroup[] {
  return site.cohorts.map((cohort) => {
    const cards = site.people
      .filter((p) => p.cohort === cohort.year)
      .map((person) => {
        const honors = site.individualHonors.filter(
          (h) => h.name === person.name,
        );
        const top = honors.reduce<IndividualHonor | null>((best, h) => {
          if (!best) return h;
          if (resultRank(h.result) < resultRank(best.result)) return h;
          return best;
        }, null);
        return {
          person,
          awards: honors.length,
          topResult: top ? top.result : null,
          topAward: top ? top.award : null,
          // 自填标签优先,否则由奖项推断角色
          roles:
            person.tags && person.tags.length > 0
              ? person.tags
              : rolesForHonors(honors),
        };
      })
      .sort(
        (a, b) =>
          b.awards - a.awards ||
          a.person.name.localeCompare(b.person.name, "zh-Hans-CN"),
      );
    const cohortHonors = site.individualHonors.filter((honor) =>
      cards.some((card) => card.person.name === honor.name),
    );
    return {
      cohort,
      cards,
      honorRecords: cohortHonors.length,
      nationalOrAboveRecords: cohortHonors.filter(
        (honor) => honor.level === "national" || honor.level === "international",
      ).length,
    };
  });
}

// 没有单独简介时,用已有届别与奖项信息生成保守的公开简介,避免显示空白卡片。
export function getPersonSummary(
  person: Person,
  honors: IndividualHonor[],
): string {
  if (person.note) return person.note;
  if (person.focus?.length) return `主要投入${person.focus.join("、")}方向。`;
  if (honors.length > 0) {
    const best = honors.reduce((current, honor) =>
      resultRank(honor.result) < resultRank(current.result) ? honor : current,
    );
    return `参与${best.award},取得${best.result}。`;
  }
  return `${person.cohort}级双创班成员,正在课程、项目与实践中持续探索。`;
}

export interface OrgStatView {
  key: string;
  label: string;
  value: number;
  suffix?: string;
}

// 首页统计条:由数据实时计算
export function getOrgStats(site: SiteData): OrgStatView[] {
  const stats = getHonorStats(site);
  return [
    { key: "cohorts", label: "届别", value: stats.cohorts },
    { key: "builders", label: "Builders(约)", value: stats.members },
    { key: "awards", label: "获奖人次", value: stats.documentedAwardTotal },
    { key: "top-awards", label: "国家级及以上人次", value: stats.topAwardCount },
  ];
}

// 按年份取最新的团队荣誉(荣誉按时间排序,不涉及学生排序)
export function getLatestTeamHonors(site: SiteData, limit = 4) {
  return [...site.teamHonors].sort((a, b) => b.year - a.year).slice(0, limit);
}

export interface RoboticsHighlight {
  id: string;
  year: number;
  title: string;
  result: string;
}

// 机器人竞赛文字战报:由团队荣誉中的 ROBOCON / RoboMaster 项派生
export function getRoboticsHighlights(site: SiteData): RoboticsHighlight[] {
  return site.teamHonors
    .filter((h) => /ROBOCON|RoboMaster/i.test(h.title))
    .sort((a, b) => b.year - a.year)
    .map((h) => ({
      id: h.id,
      year: h.year,
      title: h.title,
      result: h.result,
    }));
}

// 合并导入数据:数组按 id/唯一键去重后追加,对象字段浅覆盖
export function mergeSiteData(
  base: SiteData,
  patch: Partial<SiteData>,
): SiteData {
  const keyOf = {
    timeline: (e: { id?: string }) => e.id ?? "",
    professors: (e: { id?: string }) => e.id ?? "",
    featuredStudents: (e: { id?: string }) => e.id ?? "",
    teamHonors: (e: { id?: string }) => e.id ?? "",
    projects: (e: { id?: string }) => e.id ?? "",
    practices: (e: { id?: string }) => e.id ?? "",
    individualHonors: (e: IndividualHonor) =>
      `${e.name}|${e.award}|${e.result}|${e.year}`,
    cohorts: (e: Cohort) => String(e.year),
    people: (e: Person) => `${e.name}|${e.cohort}`,
  } as const;

  const merged = { ...base };
  for (const key of Object.keys(keyOf) as (keyof typeof keyOf)[]) {
    const incoming = patch[key];
    if (!Array.isArray(incoming) || incoming.length === 0) continue;
    const current = [
      ...((base[key] as unknown as unknown[]) ?? []),
    ] as unknown as Record<string, unknown>[];
    for (const item of incoming as unknown as Record<string, unknown>[]) {
      const k = keyOf[key](item as never);
      const idx = current.findIndex(
        (c) => keyOf[key](c as never) === k,
      );
      if (idx >= 0) current[idx] = item;
      else current.push(item);
    }
    (merged as Record<string, unknown>)[key] = current;
  }
  if (patch.info) merged.info = { ...base.info, ...patch.info };
  return merged;
}
