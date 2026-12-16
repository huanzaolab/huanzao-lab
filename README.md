# 焕造实验室 HUANZAO LAB 网站

独立硬件产品的展示站与资料站。Astro 静态输出，原生 CSS 变量设计系统，
不引入 React/Vue/Tailwind。口号：独立设计，认真造物。
想法墙：做人民的工程师——你提需求，我来造。

对外落款：by 阮焕煜。

## 本地运行

需要 Node.js >= 22.23.4（推荐 24 LTS，项目根目录 `.nvmrc` 已标注）与 npm。
Node 版本太旧时 `npm install` / `npm run dev` 会报错，先用 `node -v` 确认版本。

```bash
npm install
npm run dev      # 本地开发，默认 http://localhost:4321
npm run build    # 构建静态站到 dist/
npm run preview  # 本地预览构建产物
```

## 页面结构

| 路由 | 页面 |
| --- | --- |
| `/` | 首页：品牌首屏、主推产品、产品线、想法墙入口、最新博客 |
| `/products` | 产品中心 |
| `/products/[slug]` | 产品详情：卖点、场景、规格表、快速上手、资料下载、更新日志、FAQ |
| `/downloads` | 资料下载中心（从产品数据自动汇总） |
| `/blog`、`/blog/[slug]` | 博客列表与文章页 |
| `/ideas`、`/ideas/[slug]` | 想法墙列表与想法详情（投票评论走 Giscus） |
| `/about` | 关于 |
| `/404`、`/rss.xml`、`/sitemap-index.xml`、`/robots.txt` | 系统页 |

## 内容模型

- **博客**：Astro Content Collections，文章是 `src/content/blog/*.md`，
  头部字段见 `src/content.config.ts`（标题、摘要、日期、分类、标签、草稿标记）。
- **产品、想法**：类型化数据文件 `src/data/products.ts`、`src/data/ideas.ts`
  （规格表、下载列表、票数等结构化字段用数据文件更清晰）。
- **全站配置**：`src/config.ts`——品牌名、口号、联系方式、Giscus 参数改一处。

### 新增博客文章

在 `src/content/blog/` 新建一个 Markdown 文件，文件名即网址 slug：

```markdown
---
title: '文章标题'
description: '一句话摘要'
pubDate: 2026-12-16
category: '产品开发'
tags: ['标签']
---

正文……
```

### 新增产品

在 `src/data/products.ts` 的 `products` 数组里加一条（字段定义见文件内
`Product` 接口）。产品中心、产品详情页、资料下载页会自动生成。
未确定的规格写“待定”，不要编造参数；下载文件未就绪时 `url` 写 `'#'`，
页面会显示“筹备中”。

### 新增想法

在 `src/data/ideas.ts` 的 `ideas` 数组里加一条，并在 GitHub Discussions
建对应讨论帖，把链接填入 `discussionUrl`、帖子编号（链接末尾数字）填入
`discussionNumber`。票数以 Discussion 的 👍 反应数为准，数据文件里的
`votes` 是页面展示值，需定期同步。

## 开通 Giscus 投票评论

想法墙投票评论基于 GitHub Discussions，访客登录 GitHub 后点 👍 计票、
评论补充场景与可接受价格。开通步骤：

1. 在 GitHub 建公开仓库（建议组织/用户名 `huanzaolab`），把本项目推上去。
2. 仓库 Settings → Features → 勾选 **Discussions**，分类名用 `Ideas`、
   格式改成 **Announcement**（只有仓库维护者能发帖，访客只能评论和点 👍）。
3. 打开 https://giscus.app ，按页面提示安装 **giscus** GitHub App
   并授权该仓库，填入仓库与分类，页面会生成 `data-repo-id` 与
   `data-category-id`。
4. 把四个值填入 `src/config.ts` 的 `giscusConfig`
   （`repo`、`repoId`、`category`、`categoryId`）。
5. 每个想法在 Discussions 的 `Ideas` 分类下建一个讨论帖，把链接填入
   `src/data/ideas.ts` 对应想法的 `discussionUrl`，把帖子编号填入
   `discussionNumber`。Giscus 按编号（mapping=number）把内嵌评论区绑定到
   这同一个帖子，网站里点的 👍 和投票按钮跳过去点的 👍 是同一份票数；
   编号为 0 时不嵌入评论区，避免自动另建帖子把票拆开。
6. 示例想法转正式征集时，把 `votes` 清零、`example` 改为 false 或删掉，
   再提交推送，Cloudflare 自动重新部署。

## 部署到 Cloudflare Pages

本站为纯静态输出，构建产物在 `dist/`。

1. 把项目推到 GitHub 仓库。
2. 登录 Cloudflare 控制台 → Workers & Pages → Create → Pages →
   Connect to Git，选择该仓库。
3. 构建设置：Framework preset 选 Astro（或手动填）：
   - Build command：`npm run build`
   - Build output directory：`dist`
4. 保存并部署，之后每次 push 自动构建上线。
5. 绑定自定义域名：Pages 项目 → Custom domains → 添加域名，
   按提示在域名 DNS 处添加 CNAME 记录，HTTPS 证书自动签发。
   域名确定后，如与 `astro.config.mjs` 里的 `site`
   （当前为规划域名 `https://huanzaolab.com`）不一致，改该处并同步
   `public/robots.txt` 里的 Sitemap 地址。

资料大文件（固件包、压缩包等）建议放 GitHub Releases，
在产品数据的下载条目里填 Releases 链接；小体积 PDF 可放
`public/files/` 并以 `/files/文件名` 引用。

## 占位内容说明

当前为网站主体第一版，以下均为明确标注的占位，正式发布前替换：

- 产品 HZ-01「首款产品筹备中」：阶段“概念”，规格全部“待定”，
  下载条目为筹备中占位（链接 `#`），候补按钮为占位。
- 想法墙 3 个示例想法，票数为示例数据，讨论帖链接待开通后填入。
- 联系方式（邮箱/GitHub/B站）在 `src/config.ts` 中留空，页面显示“待公布”。
- 域名 `huanzaolab.com` 为规划域名，尚未注册/部署。
