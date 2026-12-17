# 焕造实验室 HUANZAO LAB 网站

由阮焕煜个人维护的项目展示、用户共创与产品探索空间：
展示硬件/软件/工具/实验项目，记录开发过程，提供项目资料，
通过想法墙收集真实问题与反馈。OPC（一人公司）是未来探索方向，
本站目前由个人维护，不代表已成立公司或团队。

Astro 静态输出，原生 CSS 变量双主题（浅色深空蓝+橙 / 深色墨黑+电光蓝），
不引入 React/Vue/Tailwind。对外署名：阮焕煜。

核心路径：发现问题 → 了解需求 → 评估可行性 → 制作原型 → 收集反馈 →
决定继续、调整、商业化、开源或停止。
投票与评论是需求判断的参考，不是自动立项承诺。

## 本地运行

需要 Node.js >= 22.23.4（推荐 24 LTS，`.nvmrc` 已标注）与 npm（或 pnpm）。

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 构建到 dist/
npm run preview
```

## 页面结构

| 路由 | 页面 |
| --- | --- |
| `/` | 首页：品牌首屏、精选项目、最近动态、系列入口、想法墙、联系 |
| `/products`、`/products/[slug]` | 产品中心（容纳硬件/软件/工具/实验/开源项目）与项目详情 |
| `/downloads` | 资料下载（按项目分组，从项目数据汇总） |
| `/blog`、`/blog/[slug]` | 博客首页（系列/精选/最新）与文章页（系列导航、目录） |
| `/blog/series/[slug]` | 系列教程目录页（有系列数据时生成） |
| `/ideas`、`/ideas/[slug]` | 想法墙列表与详情（Giscus 投票评论、票数自动同步） |
| `/about` | 关于我 / 关于本站（页内锚点目录） |
| `/404`、`/rss.xml`、`/sitemap-index.xml`、`/robots.txt` | 系统页 |

导航固定为：首页 / 产品中心 / 资料下载 / 博客 / 想法墙 / 关于。

## 数据结构与维护

- **全站与个人信息**：`src/config.ts`——品牌、`profile`（姓名、简介、关注方向、
  做事方式、探索方向、邮箱、社交链接）、Giscus 参数。空字符串不渲染，
  补齐真实信息后自动显示；不要填未核实的学历/经历/技能。
- **项目**：`src/data/products.ts`。字段含 type（硬件/软件/工具/实验/开源）、
  stage（想法/调研/原型/开发中/测试/已发布/暂停）、updatedAt、problem、
  audience、scenario、contribution、tech、decisions、progress、limitations、
  specs、downloads（name/type/version/date/size/description/appliesTo/license/
  url/status）、relatedPosts、relatedIdeas 等，多数可选——详情页只渲染有内容的区块。
  没有真实文件时 downloads 条目 status 写 `筹备中`、url 留空。
- **想法**：`src/data/ideas.ts`。status 枚举：新提交/需求调研/可行性评估/原型开发/
  用户验证/商业化探索/已发布/暂缓/不推进，解释在 `ideaStatusNotes`。
  字段含 audience、currentSolution、expectedOutcome、openQuestions、updatedAt、
  relatedProject、relatedPosts。票数以 Discussion 的 👍 为准，页面经
  `/api/votes`（Worker 代理）自动同步，`votes` 仅为静态兜底展示值。
- **博客**：`src/content/blog/*.md`，frontmatter 见 `src/content.config.ts`：
  title、description、pubDate、updatedDate、category、tags、draft、featured、
  series、seriesOrder、relatedProject、relatedIdea。草稿不展示、不进 RSS、不计系列篇数。
- **系列**：`src/data/series.ts` 集中维护 slug/title/description/status
  （连载中/已完结/暂停）/audience/cover/relatedProject。
  新增系列：在该文件加一条，文章 frontmatter 填 `series` 与 `seriesOrder`，
  系列页、博客系列区、单篇上下篇自动生成。当前无真实系列，数组为空。

### 新增内容速查

- 文章：`src/content/blog/` 新建 Markdown，文件名即 slug。
- 系列：先在 `src/data/series.ts` 加系列，再给文章填 series/seriesOrder。
- 项目：`src/data/products.ts` 数组加一条。
- 想法：`src/data/ideas.ts` 加一条，并在 GitHub Discussions（Ideas 分类）
  建帖，填 discussionUrl 与 discussionNumber（Giscus 按编号绑定，避免票数拆分）。
- 资料：在对应项目的 downloads 里加条目；大文件建议放 GitHub Releases 填链接，
  小 PDF 可放 `public/files/` 以 `/files/文件名` 引用。

## Giscus 与票数同步

- Giscus 按讨论帖编号（mapping=number）绑定，编号为 0 时不嵌入，避免自动另建帖子。
- 浏览器直调 giscus.app 接口会被 CORS 拦，票数经同域名 `/api/votes?number=N`
  由 `worker/index.js` 服务端转发；计票只认讨论帖本身的 👍，评论的顶（upvote）不算。
- 投票分档（30/100/300）只是关注度参考与评估优先级，不是开发承诺。

## 部署（Cloudflare Workers 静态资产）

构建命令 `npm run build`（或 pnpm），输出目录 `dist`；`wrangler.jsonc`
声明 Worker 入口 `worker/index.js` + 静态资产绑定，push 到 GitHub 自动部署。
域名确定后同步修改 `astro.config.mjs` 的 `site` 与 `public/robots.txt` 的 Sitemap 地址
（当前为规划域名 https://huanzaolab.com，尚未注册；现行地址为 workers.dev）。

## 当前占位清单（明确标注，勿当事实）

- HZ-01「首款产品筹备中」：阶段“想法”，规格待定，无实物图，下载条目为筹备中。
- 想法墙 3 个想法处于“需求调研”，讨论帖已开通，票数为真实 👍 数（自动同步）。
- 个人信息：profile 中邮箱、哔哩哔哩为空（不渲染）；简介为克制表述，可替换为真实详细介绍。
- 博客暂无系列教程与精选文章（结构已就绪，有真实内容后自动显示）。
- 域名 huanzaolab.com 未注册；想法提交表单未开通（通过讨论区反馈）。
