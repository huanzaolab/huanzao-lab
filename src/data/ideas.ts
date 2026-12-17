/**
 * 想法墙数据。新增想法：在数组里加一条，并在 GitHub Discussions 建对应讨论帖，
 * 把链接填入 discussionUrl、帖子编号填入 discussionNumber。
 * 票数以 Discussion 的 👍 反应数为准，页面通过 /api/votes 自动同步；
 * votes 字段只是接口不可用时的静态展示值。
 *
 * 投票与评论是需求判断的参考，不是自动立项承诺：是否推进还要综合
 * 需求真实性、技术可行性、实现与维护成本、安全、供应链、个人时间等因素。
 */
export type IdeaStatus =
  | '新提交'
  | '需求调研'
  | '可行性评估'
  | '原型开发'
  | '用户验证'
  | '商业化探索'
  | '已发布'
  | '暂缓'
  | '不推进';

export const ideaStatusNotes: Record<IdeaStatus, string> = {
  新提交: '刚记录，尚未评估',
  需求调研: '正在了解真实问题、场景与需求强度',
  可行性评估: '正在评估技术、成本、安全与供应链可行性',
  原型开发: '已决定先做原型验证',
  用户验证: '原型已可试用，正在收集反馈',
  商业化探索: '正在评估定价、生产、交付与维护等事项（探索中，未确定）',
  已发布: '已成为正式发布的项目或产品',
  暂缓: '暂时不推进，条件变化时再评估',
  不推进: '评估后决定不做，原因在详情页说明',
};

/** 关注度参考分档：只影响评估优先级，不构成开发承诺 */
export const voteMilestones = [
  { votes: 30, label: '优先做一轮可行性梳理并公开结论' },
  { votes: 100, label: '优先评估是否值得投入原型开发' },
  { votes: 300, label: '优先评估小批量与商业化的可能性' },
];

export const voteDisclaimer =
  '票数只是关注度参考，不是开发承诺。是否推进还会综合需求真实性、技术可行性、实现与维护成本、安全、供应链和个人时间等因素评估，结论（包括暂缓或不推进）会在想法页更新。';

export interface Idea {
  slug: string;
  title: string;
  proposer: string;
  problem: string;
  scenario: string;
  proposal: string;
  status: IdeaStatus;
  /** 状态补充说明（如暂缓/不推进原因） */
  statusNote?: string;
  /** 最近更新 YYYY-MM-DD */
  updatedAt: string;
  /** 谁可能遇到这个问题 */
  audience?: string;
  /** 发生频率 */
  frequency?: string;
  /** 现有解决方法及其不足 */
  currentSolution?: string;
  /** 期望结果 */
  expectedOutcome?: string;
  /** 仍待验证的问题 */
  openQuestions?: string[];
  votes: number;
  discussionUrl: string;
  /**
   * 对应 GitHub Discussion 编号。Giscus 按此编号绑定评论区，
   * 与投票按钮指向同一个帖子。未建帖时填 0，不自动另建帖子。
   */
  discussionNumber: number;
  /** 关联项目 slug（进入调研/开发后填） */
  relatedProject?: string;
  /** 关联博客文章 slug */
  relatedPosts?: string[];
}

export const ideas: Idea[] = [
  {
    slug: 'soldering-iron-retrofit',
    title: '给老式电烙铁加温度显示与自动休眠的改造模块',
    proposer: '阮焕煜',
    problem: '很多老式电烙铁没有温度显示，靠手感调温；离开工位忘记关电，既费烙铁头又有安全隐患。',
    scenario: '电子爱好者、维修工位、学校实验室里存量很大的老式电烙铁。',
    proposal: '一个串联在电源线上的小模块：检测功率估算温度并显示，静置超时自动降功率休眠，拿起自动恢复。',
    status: '需求调研',
    updatedAt: '2026-12-16',
    audience: '使用老式电烙铁的电子爱好者、维修人员与实验室',
    currentSolution: '凭经验调温、手动关电；或直接更换带温控的新烙铁。',
    expectedOutcome: '不换烙铁也能看到大致温度，离开工位时自动降低功率。',
    openQuestions: ['靠功率估算温度的准确度是否够用', '涉及市电串联，安全与责任边界如何处理'],
    votes: 0,
    discussionUrl: 'https://github.com/huanzaolab/huanzao-lab/discussions/2',
    discussionNumber: 2,
  },
  {
    slug: 'desktop-charging-station',
    title: '充电状态一目了然的桌面充电站',
    proposer: '阮焕煜',
    problem: '桌面上手机、耳机、手表一起充电，线缆缠绕，也不知道每个设备充了多少、功率多大。',
    scenario: '书桌、床头、办公工位的多设备充电场景。',
    proposal: '多口充电站，每口独立显示电压、电流与累计电量，线缆收纳与状态指示一体化设计。',
    status: '需求调研',
    updatedAt: '2026-12-16',
    audience: '桌面多设备充电的用户',
    currentSolution: '多个充电头加插线板，状态靠设备自身屏幕判断。',
    expectedOutcome: '一眼看清每口的功率与充电状态，桌面线缆更整齐。',
    openQuestions: ['用户最在意的是功率显示、收纳还是充电速度', '快充协议与成本如何平衡'],
    votes: 0,
    discussionUrl: 'https://github.com/huanzaolab/huanzao-lab/discussions/3',
    discussionNumber: 3,
  },
  {
    slug: 'plant-moisture-reminder',
    title: '阳台植物土壤湿度提醒器',
    proposer: '阮焕煜',
    problem: '阳台盆栽经常忘记浇水或浇太多，等发现时植物已经蔫了。',
    scenario: '阳台、窗台的盆栽养护，出差期间尤其需要提醒。',
    proposal: '低功耗土壤湿度探头，湿度低于阈值时声光提醒，电池供电可用数月，免联网、免 App。',
    status: '需求调研',
    updatedAt: '2026-12-16',
    audience: '阳台与窗台盆栽养护者',
    currentSolution: '凭经验看土面干湿，或用一次性湿度计抽查。',
    expectedOutcome: '土壤偏干时及时提醒，减少忘浇与过浇。',
    openQuestions: ['不同土壤与盆径下读数是否稳定', '声光提醒是否足够，还是需要联网通知'],
    votes: 0,
    discussionUrl: 'https://github.com/huanzaolab/huanzao-lab/discussions/4',
    discussionNumber: 4,
  },
];

export const getIdea = (slug?: string) =>
  slug ? ideas.find((i) => i.slug === slug) : undefined;
