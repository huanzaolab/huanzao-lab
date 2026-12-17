/**
 * 项目数据（产品中心）。导航名保留「产品中心」，内容可容纳
 * 硬件、软件、工具、实验与开源项目。
 * 新增项目：在数组里加一条，列表页、详情页、资料下载页自动生成。
 * 原则：只写真实信息；未定项留空或写“待定”，详情页只渲染有内容的区块；
 * 没有真实文件时下载条目 status 写“筹备中”、url 留空，不伪装成可下载。
 */
export type ProjectType = '硬件' | '软件' | '工具' | '实验' | '开源';
export type ProjectStage =
  | '想法'
  | '调研'
  | '原型'
  | '开发中'
  | '测试'
  | '已发布'
  | '暂停';

export const projectStageNotes: Record<ProjectStage, string> = {
  想法: '只有初步构想，尚未验证',
  调研: '正在了解需求与可行性',
  原型: '已有可演示的原型，仍在验证',
  开发中: '正在实现主要功能',
  测试: '功能基本完成，正在测试与修正',
  已发布: '已有可获取的版本与资料',
  暂停: '暂时停止推进，原因见项目页',
};

export type DownloadStatus = '可下载' | '筹备中' | '已下线';

export interface DownloadItem {
  name: string;
  /** 手册 / 数据表 / 固件 / 源文件 / 示例代码 / 教程附件 … */
  type: string;
  version?: string;
  /** 发布日期 YYYY-MM-DD */
  date?: string;
  size?: string;
  description?: string;
  /** 适用产品版本或环境 */
  appliesTo?: string;
  /** 许可证或使用限制 */
  license?: string;
  /** 真实下载地址；未就绪时留空并把 status 设为“筹备中” */
  url?: string;
  status: DownloadStatus;
}

export interface Project {
  slug: string;
  /** 型号或编号（可选，软件/工具项目可不填） */
  model?: string;
  name: string;
  tagline: string;
  type: ProjectType;
  stage: ProjectStage;
  /** 最近更新 YYYY-MM-DD */
  updatedAt: string;
  featured?: boolean;
  /** 占位项目（如实标注，不伪造素材与参数） */
  placeholder?: boolean;
  /** 封面图（真实照片/截图才填） */
  cover?: string;
  coverAlt?: string;
  problem?: string;
  audience?: string;
  scenario?: string;
  /** 现有方案的不足 */
  existingGaps?: string;
  /** 我的实际贡献；有协作者时在 collaborators 中区分 */
  contribution?: string;
  collaborators?: { name: string; role: string }[];
  tech?: string[];
  decisions?: { title: string; reason: string }[];
  progress?: string[];
  limitations?: string[];
  highlights?: string[];
  specs?: { label: string; value: string }[];
  quickStart?: string[];
  downloads?: DownloadItem[];
  changelog?: { version: string; date: string; notes: string }[];
  faq?: { q: string; a: string }[];
  /** 关联博客文章 slug（src/content/blog 文件名） */
  relatedPosts?: string[];
  /** 关联想法 slug（src/data/ideas.ts） */
  relatedIdeas?: string[];
  /** 代码仓库 / 演示地址（有效才填） */
  repoUrl?: string;
  demoUrl?: string;
  /** 后续计划（探索性表述，不承诺时间） */
  nextSteps?: string;
}

export const products: Project[] = [
  {
    slug: 'hz-01',
    model: 'HZ-01',
    name: '首款产品筹备中',
    tagline: '焕造实验室的第一款独立硬件产品正在选型与设计中，方向确定后在本页公布。',
    type: '硬件',
    stage: '想法',
    updatedAt: '2026-12-16',
    featured: true,
    placeholder: true,
    problem: '首款产品的具体问题与目标用户尚在评估中，确定后补充。',
    progress: ['网站与想法墙已上线，用于收集真实问题与反馈', '产品方向选型中'],
    limitations: ['尚无实物与实测数据，规格均为待定，不作性能承诺'],
    highlights: [
      '独立设计，开发过程在博客公开记录',
      '参数以实测为准，文档与版本记录随项目公开',
    ],
    specs: [
      { label: '产品型号', value: 'HZ-01（暂定）' },
      { label: '产品形态', value: '待定' },
      { label: '主控 / 核心器件', value: '待定' },
      { label: '供电方式', value: '待定' },
      { label: '通信接口', value: '待定' },
      { label: '尺寸 / 重量', value: '待定' },
    ],
    downloads: [
      { name: 'HZ-01 数据手册', type: '数据表', status: '筹备中', description: '产品方向确定并完成实测后发布。' },
      { name: 'HZ-01 用户手册', type: '手册', status: '筹备中', description: '随首个可用版本发布。' },
      { name: 'HZ-01 固件', type: '固件', status: '筹备中', description: '暂无可下载版本。' },
    ],
    faq: [
      {
        q: 'HZ-01 什么时候发布？',
        a: '方向确定并完成样机验证后，会在博客和本页同步更新。现阶段不承诺具体日期。',
      },
      {
        q: '可以提前预订或试用吗？',
        a: '暂时不能。开放试用或候补时会另行公告。',
      },
    ],
    relatedPosts: ['hello-huanzao-lab'],
    nextSteps: '先通过想法墙与调研确定首款方向，再进入可行性评估与原型阶段。',
  },
];

export const getProduct = (slug?: string) =>
  slug ? products.find((p) => p.slug === slug) : undefined;
