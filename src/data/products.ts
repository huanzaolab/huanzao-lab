export type ProductStage = '概念' | '原型' | '工程样机' | 'Beta' | '正式发布';

export interface DownloadItem {
  name: string;
  type: string; // 数据手册 / 用户手册 / 固件 / SDK / 版本说明 …
  version: string;
  date: string; // YYYY-MM-DD
  size: string;
  url: string; // '#' 表示筹备中占位
}

export interface Product {
  slug: string;
  model: string;
  name: string;
  tagline: string;
  stage: ProductStage;
  featured?: boolean;
  placeholder?: boolean;
  highlights: string[];
  scenarios: string[];
  specs: { label: string; value: string }[];
  quickStart: string[];
  downloads: DownloadItem[];
  changelog: { version: string; date: string; notes: string }[];
  faq: { q: string; a: string }[];
}

/**
 * 产品数据。新增产品：在数组里加一条，产品中心、详情页、资料下载页自动生成。
 * 注意：占位产品不要填写编造的规格参数，未定项一律写“待定”。
 */
export const products: Product[] = [
  {
    slug: 'hz-01',
    model: 'HZ-01',
    name: '首款产品筹备中',
    tagline: '焕造实验室的第一款独立硬件产品正在选型与设计中，敬请期待。',
    stage: '概念',
    featured: true,
    placeholder: true,
    highlights: [
      '独立设计，从原理图到固件全部自研',
      '参数以实测为准，文档与版本记录公开，固件可升级',
      '资料在本页与资料下载中心同步发布，版本可查',
    ],
    scenarios: ['应用场景待产品方向确定后公布'],
    specs: [
      { label: '产品型号', value: 'HZ-01（暂定）' },
      { label: '产品形态', value: '待定' },
      { label: '主控 / 核心器件', value: '待定' },
      { label: '供电方式', value: '待定' },
      { label: '通信接口', value: '待定' },
      { label: '尺寸 / 重量', value: '待定' },
      { label: '工作温度', value: '待定' },
    ],
    quickStart: [
      '产品发布后，这里会给出三步上手说明。',
      '完整操作见用户手册（资料下载区，筹备中）。',
    ],
    downloads: [
      {
        name: 'HZ-01 数据手册（筹备中）',
        type: '数据手册',
        version: '—',
        date: '—',
        size: '—',
        url: '#',
      },
      {
        name: 'HZ-01 用户手册（筹备中）',
        type: '用户手册',
        version: '—',
        date: '—',
        size: '—',
        url: '#',
      },
      {
        name: 'HZ-01 固件（筹备中）',
        type: '固件',
        version: '—',
        date: '—',
        size: '—',
        url: '#',
      },
    ],
    changelog: [
      { version: '—', date: '—', notes: '产品筹备中，暂无发布版本。' },
    ],
    faq: [
      {
        q: 'HZ-01 什么时候发布？',
        a: '产品方向确定并完成工程样机验证后，会在博客和本页同步公布。现阶段不承诺具体日期。',
      },
      {
        q: '可以提前预订吗？',
        a: '暂时不能。页面上的候补按钮为占位，正式开放候补/试用时会另行公告。',
      },
    ],
  },
];
