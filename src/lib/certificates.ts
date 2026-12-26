export interface CertificateEntry {
  src: string;
  title: string;
  owner: string;
  year: number;
  category: "竞赛" | "学业" | "集体";
  pdf?: string;
}

// Only reviewed certificate copies belong here. Originals remain under assets/个人资料.
// Roster scans, patent correspondence and unpublished submissions are deliberately omitted.
export const certificates: CertificateEntry[] = [
  { src: "/certificates/liu-zhiyuan-rm-infantry.webp", title: "RoboMaster 步兵机器人组二等奖", owner: "刘致远", year: 2026, category: "竞赛" },
  { src: "/certificates/yang-peilin-2026.jpg", title: "青创北京挑战杯二等奖", owner: "杨沛霖参与项目", year: 2026, category: "竞赛" },
  { src: "/certificates/liu-zhiyuan-national-scholarship.webp", title: "本科生国家奖学金", owner: "刘致远", year: 2025, category: "学业", pdf: "/certificates/files/liu-zhiyuan-national-scholarship.pdf" },
  { src: "/certificates/liu-zhiyuan-mathorcup.webp", title: "MathorCup 大数据竞赛三等奖", owner: "刘致远", year: 2025, category: "竞赛", pdf: "/certificates/files/liu-zhiyuan-mathorcup.pdf" },
  { src: "/certificates/liu-zhiyuan-innovation.jpg", title: "京彩大创科技创新赛道二等奖", owner: "刘致远参与项目", year: 2025, category: "竞赛" },
  { src: "/certificates/chun-guanhua-mcm-2025.jpg", title: "美国大学生数学建模竞赛 H 奖", owner: "淳冠华 王玎团队", year: 2025, category: "竞赛" },
  { src: "/certificates/wang-zhengyang-century-cup.webp", title: "世纪杯学生创业竞赛", owner: "王正阳", year: 2025, category: "竞赛", pdf: "/certificates/files/wang-zhengyang-century-cup.pdf" },
  { src: "/certificates/wang-zhengyang-physics.jpg", title: "全国部分地区大学生物理竞赛", owner: "王正阳", year: 2025, category: "竞赛" },
  { src: "/certificates/wang-zhengyang-math.jpg", title: "全国大学生数学竞赛", owner: "王正阳", year: 2025, category: "竞赛" },
];
