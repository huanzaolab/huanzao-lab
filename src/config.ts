/**
 * 全站集中配置。
 * 品牌名、口号、联系方式、Giscus 投票评论参数都改这里一处。
 */
export const siteConfig = {
  name: '焕造实验室',
  nameEn: 'HUANZAO LAB',
  slogan: '独立设计，认真造物',
  ideasSlogan: '做人民的工程师——你提需求，我来造',
  author: '阮焕煜',
  description:
    '焕造实验室是独立硬件产品的展示站与资料站：产品、资料下载和开发过程公开，参数以实测为准，版本记录可查。',
  // 联系方式占位，账号占好后填入即可（留空则页面显示“待公布”）
  contact: {
    email: '',
    github: '',
    bilibili: '',
  },
};

/**
 * Giscus 投票评论配置（基于 GitHub Discussions）。
 * 开通步骤见 README.md。四个字段全部填好后，想法详情页会自动嵌入
 * Giscus 评论区；任一为空时页面显示“投票评论即将开放”占位提示。
 */
export const giscusConfig = {
  repo: '', // 例如 'huanzaolab/huanzaolab.com'
  repoId: '', // 在 giscus.app 配置页生成
  category: '', // 例如 'Ideas'
  categoryId: '', // 在 giscus.app 配置页生成
};

export const giscusReady = Boolean(
  giscusConfig.repo &&
    giscusConfig.repoId &&
    giscusConfig.category &&
    giscusConfig.categoryId,
);
