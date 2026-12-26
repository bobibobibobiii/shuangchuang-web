# 部署指南

## 当前架构(已上线)

```
访客 → https://bitshuangchuang.cn (Cloudflare DNS / 边缘)
          └─ Cloudflare Pages 静态站点(project: bitshuangchuang)
                └─ 构建产物 out/  (Next.js output: "export")
```

- 正式域名:**https://bitshuangchuang.cn**(`www` 与裸域均可用)
- Cloudflare Pages 直连:**https://bitshuangchuang.pages.dev**
- 托管方式:静态导出(`next.config.ts` 中 `output: "export"`),无 Node 运行时
- 构建:`npm run build` → 生成 `out/`

### 一键发布

```powershell
.\deploy\publish.ps1
```

脚本内部流程:`npm run build` → `npx wrangler pages deploy out --project-name bitshuangchuang --branch main --commit-dirty=true`。

### 手动发布

```powershell
npm run build
npx wrangler pages deploy out --project-name bitshuangchuang --branch main --commit-dirty=true
```

### 认证

发布需要 Cloudflare 凭证,从 `.env.local` 读取(脚本自动注入):

| 变量 | 说明 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API Token(Pages 编辑权限) |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |

未配置时 `publish.ps1` 会提示 `CLOUDFLARE_API_TOKEN missing` 并退出。

## 日常更新

- 改内容(直接编辑 `src/content/site.json`)→ `.\deploy\publish.ps1`
- 奖状:丢进 `public/certificates/` → `.\deploy\publish.ps1`
- 照片:丢进 `public/photos/` 或改 `src/lib/photos.ts` → `.\deploy\publish.ps1`

## 环境变量

| 变量 | 说明 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 站点正式地址,影响 sitemap / robots.txt / OG 图绝对路径。**建议设为 `https://bitshuangchuang.cn`**;未设置时回退为 `http://localhost:3000` |
| `ADMIN_TOKEN` | 自托管时使用;Cloudflare Pages 静态托管无后端,`/admin` 导入/收集箱不可用 |

> 说明:静态托管下 `/admin` 导入、收集箱等需要 Node 后端的功能不可用;内容维护直接编辑 `src/content/site.json` 后重新发布即可。

## 数据维护速查

- 奖状墙:把奖状图放进 `public/certificates/`,重新发布后自动上墙(按文件名排序)。
- 照片墙:改 `src/lib/photos.ts` 里的列表,或直接放 `public/photos/` 对应子目录。
- 其余内容:直接改 `src/content/site.json`。
- 个人荣誉明细:`src/content/site.json` 的 `individualHonors` 数组,按 `name` 关联到成员页。

## 备选路径:Vercel(历史方案,已弃用)

早期使用 Vercel 源站 + Cloudflare Pages 反代(`cf-proxy/public/_worker.js` 转发到
`shuangchuang-web.vercel.app`)。现站点已改为 Cloudflare Pages 静态托管,
`cf-proxy/`、`.vercel/`、`.edgeone/` 与 `DYNV6_*` 环境变量均为历史遗留,无需再使用。
