# 内容审计交付说明

本目录是对工作区素材、公开来源和页面内容的可追溯审计，不修改 `assets/` 内任何源文件。

## 文件

- `asset-inventory.csv`：225 个素材的唯一 ID、原始路径、类型、摘要、分类、用途、精确重复关系、授权与核验问题。
- `asset-contact-sheet.html`：本地浏览器可打开的全部图片联系表；卡片显示素材 ID 与路径。
- `contact-sheets/`：按官方信息、工程竞赛、人物成长、班级文化、待确认分组的缩略图联系表。
- `public-sources.csv`：公开报道、历史通知和内部材料的事实表。
- `content-gaps.md`：需要继续核实、补充或收敛的事项。
- `page-content-map.md`：页面、事实、素材和待审问题的对应关系。
- `design-decisions.md`：新版视觉系统与信息结构。

## 重新生成素材清单

在项目根目录运行：

```powershell
& 'C:\Users\30860\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' scripts\content-audit.py
```

脚本会在发现已有 `audit/` 时停止，以避免覆盖。已明确授权变更或资料更新时，使用：

```powershell
& 'C:\Users\30860\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' scripts\content-audit.py --resume --refresh
```

源文件保持不动；脚本只新增或刷新本目录的审计产物。

## 运行网站

```powershell
npm run dev
npm run lint
npm run build
```

本项目使用 Next.js 静态导出，生产构建产物位于 `out/`。不要把历史活动报道或内部素材清单直接当作现行政策或独立公开事实；发布前按 `content-gaps.md` 逐项复核。
