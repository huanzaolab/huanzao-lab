import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 内容模型分工：
 * - 博客：Content Collections（src/content/blog/*.md），写文章只加 Markdown 文件。
 * - 产品、想法：src/data/*.ts 类型化数据（规格表、下载列表、票数等结构化字段
 *   用数据文件更清晰），加产品/想法只加一条数据。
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
  }),
});

export const collections = { blog };
