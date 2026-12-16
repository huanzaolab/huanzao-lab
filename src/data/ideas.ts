export type IdeaStatus = '征集中' | '评估中' | '已立项' | '开发中' | '已发布' | '未采纳';

export interface Idea {
  slug: string;
  title: string;
  proposer: string;
  problem: string;
  scenario: string;
  proposal: string;
  status: IdeaStatus;
  /** 当前票数（示例数据，正式计票以 GitHub Discussion 的 👍 反应数为准） */
  votes: number;
  /** 对应 GitHub Discussion 链接，开通后填入 */
  discussionUrl: string;
  /**
   * 对应 GitHub Discussion 编号（链接末尾的数字，如 discussions/3 填 3）。
   * Giscus 按此编号绑定评论区，与投票按钮指向同一个帖子，避免票数拆到两个帖子。
   * 未建帖时填 0，页面只显示“讨论帖筹备中”，不会自动另建帖子。
   */
  discussionNumber: number;
  example?: boolean;
}

/** 投票分档门槛：30 票可行性分析 / 100 票开发原型 / 300 票考虑小批量 */
export const voteMilestones = [
  { votes: 30, label: '公开可行性分析' },
  { votes: 100, label: '承诺开发原型' },
  { votes: 300, label: '考虑小批量' },
];

/**
 * 想法数据。新增想法：在数组里加一条，并在 GitHub Discussions 建对应讨论帖，
 * 把链接填入 discussionUrl。票数以 Discussion 的 👍 反应数为准，此处为展示值。
 */
export const ideas: Idea[] = [
  {
    slug: 'soldering-iron-retrofit',
    title: '给老式电烙铁加温度显示与自动休眠的改造模块',
    proposer: '阮焕煜',
    problem: '很多老式电烙铁没有温度显示，靠手感调温；离开工位忘记关电，既费烙铁头又有安全隐患。',
    scenario: '电子爱好者、维修工位、学校实验室里存量很大的老式电烙铁。',
    proposal: '一个串联在电源线上的小模块：检测功率估算温度并显示，静置超时自动降功率休眠，拿起自动恢复。',
    status: '征集中',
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
    status: '征集中',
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
    status: '征集中',
    votes: 0,
    discussionUrl: 'https://github.com/huanzaolab/huanzao-lab/discussions/4',
    discussionNumber: 4,
  },
];
