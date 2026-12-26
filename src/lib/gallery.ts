export interface GalleryGroup {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  photos: string[];
}

function group(
  index: string,
  label: string,
  title: string,
  description: string,
  nums: string[],
): GalleryGroup {
  return {
    id: `gallery-${index}`,
    index,
    label,
    title,
    description,
    photos: nums.map((n) => `/photos/gallery/pdf-${n}.jpg`),
  };
}

// 「百花齐放」:来自《十佳班集体评选展示》PDF,按 4 个章节分组。
export const galleryGroups: GalleryGroup[] = [
  group(
    "01",
    "科创先锋",
    "创新实践锻能力",
    "班级同学怀揣报国志向，前往世界机器人大会、深圳科创学院等地现场学习，前往华为、大疆等企业开展科技实践——增强立志报国情怀，提升创新实践能力。",
    [
      "047", "049", "051", "064", "065", "066", "067", "068", "071",
      "091", "092", "093", "094", "095", "096", "097", "098",
      "158", "159", "160", "161",
    ],
  ),
  group(
    "02",
    "全球视野",
    "开放交流向未来",
    "李泽湘双创班同学前往新加坡国立大学、香港中文大学、国际人工智能大会等开展实践交流——拓宽国际化视野，提升国际胜任力。",
    ["198", "199", "202", "203", "204", "205"],
  ),
  group(
    "03",
    "躬身力行",
    "青春服务显担当",
    "班级同学履行青年责任，认真参加纪念中国人民抗日战争暨世界反法西斯战争胜利80周年合唱及服务保障，圆满完成重大演出任务，展现北理学子的担当。",
    [
      "226", "239", "240", "241", "242", "243", "244", "245", "246",
      "259", "260", "261", "262", "263", "264", "265", "266",
    ],
  ),
  group(
    "04",
    "全面卓越",
    "五育并举当领军",
    "智优体健，五育并举，全面卓越——累计获得文体奖项50余项。",
    ["285", "288", "289", "290", "291"],
  ),
];
