import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 内容模型分工：
 * - 博客：Content Collections（src/content/blog/*.md），写文章只加 Markdown 文件。
 * - 项目、想法、系列：src/data/*.ts 类型化数据。
 * 系列关系由 frontmatter 的 series（系列 slug，见 src/data/series.ts）
 * 与 seriesOrder 显式声明，不靠标题或标签推断；草稿不展示、不计篇数。
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** 精选文章（博客首页精选区，有才显示） */
    featured: z.boolean().default(false),
    /** 所属系列 slug，对应 src/data/series.ts 中的 slug；普通文章不填 */
    series: z.string().optional(),
    /** 系列内顺序，从 1 开始 */
    seriesOrder: z.number().int().positive().optional(),
    /** 关联项目 slug，对应 src/data/products.ts */
    relatedProject: z.string().optional(),
    /** 关联想法 slug，对应 src/data/ideas.ts */
    relatedIdea: z.string().optional(),
  }),
});

export const collections = { blog };
