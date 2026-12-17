/**
 * 博客系列教程的集中数据。新增系列：
 * 1. 在下方 series 数组加一条（slug 全站唯一）；
 * 2. 每篇文章 frontmatter 填 series: '<slug>' 与 seriesOrder: 序号；
 * 3. 系列页 /blog/series/[slug]、博客首页系列区、单篇系列导航自动生成。
 * 系列状态由真实进度维护，不自动猜测；没有系列时保持空数组，
 * 页面不显示空的系列模块。
 */
export type SeriesStatus = '连载中' | '已完结' | '暂停';

export interface Series {
  slug: string;
  title: string;
  description: string;
  status: SeriesStatus;
  /** 适合读者 / 前置知识（有真实信息才填） */
  audience?: string;
  /** 封面图路径（可选，如 /images/series/xxx.jpg） */
  cover?: string;
  coverAlt?: string;
  /** 关联项目 slug，对应 src/data/products.ts */
  relatedProject?: string;
  /** 开始日期 YYYY-MM-DD（可选；缺省时由首篇文章日期推导展示） */
  startedAt?: string;
}

export const series: Series[] = [
  // 示例结构（不要取消注释填充虚构教程，真实系列确定后再加）：
  // {
  //   slug: 'example-series',
  //   title: '系列标题',
  //   description: '系列简介',
  //   status: '连载中',
  //   audience: '适合读者',
  // },
];

export const getSeries = (slug?: string) =>
  slug ? series.find((s) => s.slug === slug) : undefined;
