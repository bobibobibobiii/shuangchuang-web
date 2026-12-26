# 北京理工大学李泽湘双创特色班网站

面向学校、导师、合作伙伴和社会访客的静态官方网站。首页以“**自主卓越 / 自驱有为**”为主口号，呈现机器人竞赛、真实工程实践及竞赛、创业、科研、学业、实习等多元成长路径。

## 站点结构

- `/`：品牌首页、培养机制、工程实践、课程实践、成长路径、共同体与公开时间线。
- `/team`：工程档案、项目实践与完整班级荣誉。
- `/practice`：培养实践、课程与项目机制。
- `/people`：成员名单、届别成果与个人荣誉记录。
- `/chronicle`：班级纪事与相关报道。

## 技术与运行

- Next.js 16 App Router，React 19，Tailwind CSS 4。
- `next.config.ts` 启用了 `output: "export"`，成功生产构建会生成静态站点到 `out/`。

```powershell
npm install
npm run dev
npm run lint
npm run build
```

本项目的动态成员路由已实现 `generateStaticParams()`，可随静态导出生成全部已有成员档案。

## 内容与素材审计

审计交付物在 [`audit/`](./audit/)：

- `asset-inventory.csv`：全部已扫描素材及分类、用途、重复关系、授权和待确认项。
- `asset-contact-sheet.html`：按素材 ID 和原始路径浏览缩略图联系表。
- `public-sources.csv`：事实、原始链接、证据摘录、时效与核验状态。
- `content-gaps.md`：发布前需要补充、核实或确认的事项。
- `page-content-map.md`：页面、事实、素材与证据状态的对应关系。
- `design-decisions.md`：视觉系统与布局原则。

原始 `assets/` 仅被读取，从未移动、删除或覆盖。需在用户新增资料或更新授权后刷新审计时，运行：

```powershell
& 'C:\Users\30860\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' scripts\content-audit.py --resume --refresh
```

## 发布前检查

1. 运行 `npm run lint`、`node .\node_modules\typescript\bin\tsc --noEmit --pretty false` 和 `npm run build`。
2. 重新生成 `out/` 后，检查首页、工程档案、公开记录、届别页和至少一个成员档案页的桌面与移动端布局。
3. 按 `audit/content-gaps.md` 补齐赛事结果、届别人数与图片许可信息。
4. 不要部署、推送或对外发布，直到资料负责人完成内容审核。
