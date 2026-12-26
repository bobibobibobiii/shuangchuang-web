# 页面内容、证据与素材映射

## 首页 `/`

| 模块 | 表达重点 | 事实和来源 | 使用素材 | 核验状态 |
| --- | --- | --- | --- | --- |
| 品牌首屏 | 自主卓越、自驱有为；真实工程实践与多元成长 | SRC-001 | `public/photos/hero-group.jpg` | 官方来源支持班级依托与项目制特征 |
| 统计带 | 2023 至 2025 级累计 452 人次获奖 | INT-004（306）、INT-005（119）、INT-006（27） | 无 | 用户提供届别汇总支持；与逐条成员记录分开计算 |
| 培养机制 | 课程、项目、竞赛、访学共同构成实践环境 | SRC-001、SRC-005、SRC-007 | 无 | 官方来源支持 |
| 工程与机器人实践 | 2025 ROBOCON 排球冠军与最佳技术奖；2026 排球、仿生足式双赛道成果 | SRC-004、SRC-007、INT-005、INT-006 | `public/photos/robocon-volleyball-match-2.jpg` | 2025 由官方来源支持；2026 由届别汇总支持 |
| 课程与项目实践 | 2025 年深圳科创学院《产品设计实践》课程 | SRC-005 | `public/photos/course-product-1.jpg` | 官方来源支持 |
| 代表成员 | 刘凯宁、王玺淳、王玎 | INT-001、INT-003、INT-004 | 无人物肖像 | 用户提供资料支持 |
| 班级共同体 | 课程开班与小组协作现场 | 用户提供素材 | `public/photos/cohort24-group.jpg`、`public/photos/minicamp-24.jpg` | 用户授权使用；两张照片不与首屏或工程区重复 |
| 班级纪事 | 班级成立、XbotPark 参访、ROBOCON 成果 | SRC-001、SRC-002、SRC-004 | 无 | 官方来源支持 |

## 工程档案 `/team`

完整列出 `site.teamHonors` 中的班级荣誉。ROBOCON 归为班级共同成果；RoboMaster 明确为班级成员作为主力参与的成果。2025 ROBOCON 对应 SRC-004；2026 ROBOCON 和 RoboMaster 的届别与项目细节对应用户提供的汇总材料和基本信息文件。

## 培养实践 `/practice`

课程和项目机制以 SRC-005 的 2025 年《产品设计实践》报道为核心，使用 `public/photos/course-product-1.jpg`。页面入口已经与导航、页脚和首页按钮相连。

## 人物与成长 `/people` 与 `/people/cohort/[year]`

展示完整名单；每届成员按已录入的个人获奖条数降序排列。届别总人次使用 `reportedAwardCount`：23 级 306、24 级 119、25 级 27。23 级和 25 级 Word 明细已导入为可展示的个人记录，原始 Word 保留在 `assets/个人资料/`。

## 班级纪事 `/chronicle`

展示 SRC-001 至 SRC-005 的班级历史节点，并链接原始校内报道。
