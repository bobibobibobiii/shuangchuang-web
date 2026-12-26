export interface SiteInfo {
  name: string;
  shortName: string;
  motto: string;
  description: string;
  foundedYear: number;
  affiliation: string;
  heroPhoto?: string;
  heroPhotoAlt?: string;
  founding: {
    reason: string;
    background: string;
    affiliation: string;
  };
}

export interface TimelineDetail {
  label: string;
  text: string;
}

export type TimelineKind = "founding" | "cohort" | "award" | "milestone";

export interface TimelineEntry {
  id: string;
  year: number;
  date?: string;
  kind: TimelineKind;
  title: string;
  summary?: string;
  details?: TimelineDetail[];
  tags?: string[];
  photo?: string;
}

export interface Professor {
  id: string;
  name: string;
  title: string;
  quote: string;
  avatar?: string;
  placeholder?: boolean;
}

export interface FeaturedStudent {
  id: string;
  name: string;
  cohort: string;
  title: string;
  story: string;
  photo?: string;
  quote?: string;
  placeholder?: boolean;
}

export type HonorLevel = "international" | "national" | "provincial" | "school";

export interface TeamHonor {
  id: string;
  year: number;
  title: string;
  result: string;
  level: HonorLevel;
  note?: string;
  cover?: string;
}

export interface IndividualHonor {
  name: string;
  award: string;
  result: string;
  level: HonorLevel;
  year: number;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  year: number;
  description: string;
  result?: string;
  cover?: string;
  tags?: string[];
}

export interface Practice {
  id: string;
  name: string;
  type: string;
  location: string;
  period: string;
  description: string;
  cover?: string;
}

export interface Cohort {
  year: number;
  label: string;
  expectedSize: number;
  /** 届别汇总材料中的累计获奖人次，与逐条录入的个人明细分开统计。 */
  reportedAwardCount?: number;
  note?: string;
  achievements?: string[];
}

export interface PersonAchievement {
  title: string;
  detail?: string;
  year?: number;
  /** 如“在投”“申请中”等，需要与已获奖项明确区分。 */
  status?: string;
}

export interface Person {
  name: string;
  cohort: number;
  major?: string;
  note?: string;
  /** 标签,如 Robotics / Builder;展示时优先于由奖项推断的角色 */
  tags?: string[];
  /** 投入领域,如 机器人、嵌入式、计算机视觉 */
  focus?: string[];
  /** 论文、专利、项目等非奖项成果；不计入获奖人次。 */
  achievements?: PersonAchievement[];
}

export interface SiteData {
  info: SiteInfo;
  timeline: TimelineEntry[];
  professors: Professor[];
  featuredStudents: FeaturedStudent[];
  teamHonors: TeamHonor[];
  individualHonors: IndividualHonor[];
  projects: Project[];
  practices: Practice[];
  cohorts: Cohort[];
  people: Person[];
}
