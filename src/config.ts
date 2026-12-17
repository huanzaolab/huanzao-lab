/**
 * 全站集中配置：品牌、站长个人信息、社交/联系、Giscus 参数都改这里一处。
 * 空字符串字段不会在页面渲染（不生成空段落、空链接或占位按钮）。
 * 个人信息只填真实内容；未提供的保持为空，补齐后自动显示。
 */
export const siteConfig = {
  name: '焕造实验室',
  nameEn: 'HUANZAO LAB',
  slogan: '独立设计，认真造物',
  ideasSlogan: '做人民的工程师——从真实问题出发',
  author: '阮焕煜',
  description:
    '焕造实验室是由阮焕煜个人维护的项目展示、用户共创与产品探索空间：记录硬件、软件与工具项目的开发过程，提供项目资料，并通过想法墙收集真实问题与反馈。',
};

/**
 * 站长个人信息（关于页「关于我」与首页、页脚共用）。
 * intro / focusAreas 等为当前可公开的克制表述，可直接替换为更完整的真实介绍；
 * 不确定的学历、经历、技能不要写进来。
 */
export const profile = {
  name: '阮焕煜',
  role: '独立开发者 · 嵌入式硬件方向',
  intro:
    '我是阮焕煜，关注嵌入式硬件与独立产品探索。焕造实验室是我个人维护的空间，用来展示正在做的项目、记录开发过程，并听取真实使用者的反馈。',
  focusAreas: ['嵌入式硬件', '独立产品探索', '开发工具与实验项目'],
  workingStyle: [
    '从真实问题出发，先了解需求，再评估可行性',
    '参数以实测为准，设计目标与实测结果分开写',
    '项目阶段如实标注，文档与版本记录随项目公开',
  ],
  exploring:
    '当前在探索：把个人项目逐步做成可用的原型与产品，并长期了解个人创业与 OPC（一人公司）的可能性。这仍是探索方向，网站目前由我个人维护。',
  /** 合作/交流入口说明；为空则不显示 */
  collaboration: '',
  contact: {
    email: '',
  },
  /** 社交平台：只填已开通的真实链接，空项不渲染 */
  socials: [
    { label: 'GitHub', url: 'https://github.com/huanzaolab' },
    { label: '哔哩哔哩', url: '' },
  ],
};

/** 已配置的社交链接（过滤空项） */
export const activeSocials = profile.socials.filter((s) => s.url.trim() !== '');

/**
 * Giscus 投票评论配置（基于 GitHub Discussions）。
 * 四个字段全部填好后，想法详情页按讨论帖编号嵌入评论区。
 */
export const giscusConfig = {
  repo: 'huanzaolab/huanzao-lab',
  repoId: 'R_kgDOWWAMqQ',
  category: 'Ideas',
  categoryId: 'DIC_kwDOWWAMqc4DNpAn',
};

export const giscusReady = Boolean(
  giscusConfig.repo &&
    giscusConfig.repoId &&
    giscusConfig.category &&
    giscusConfig.categoryId,
);
