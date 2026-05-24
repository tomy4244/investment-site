export type LearnArticle = {
  title: string;
  slug: string;
};

export type LearnStage = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  articles: LearnArticle[];
};

export const learnStages: LearnStage[] = [
  {
    id: "beginner",
    title: "新手阶段",
    subtitle: "Foundation",
    description:
      "建立投资常识：理解市场波动、指数化思维与安全边际，打好长期复利的基础。",
    articles: [
      { title: "聪明的投资者", slug: "graham-intelligent" },
      { title: "市场先生", slug: "graham-mrmarket" },
      { title: "指数基金革命", slug: "bogle-index" },
    ],
  },
  {
    id: "intermediate",
    title: "进阶阶段",
    subtitle: "Growth",
    description:
      "深入企业分析与成长股逻辑，学习如何把生意质量、盈利增长与合理估值结合起来。",
    articles: [
      { title: "致股东的信精读", slug: "buffett-letter" },
      { title: "如何评估企业价值", slug: "buffett-value" },
      { title: "十倍股思维", slug: "lynch-growth" },
    ],
  },
  {
    id: "advanced",
    title: "高级阶段",
    subtitle: "Strategy",
    description:
      "掌握多元思维、周期与风险管理框架，提升资产配置与逆向思考能力。",
    articles: [
      { title: "多元思维模型", slug: "munger-models" },
      { title: "优秀管理层", slug: "fisher-management" },
      { title: "周期", slug: "marks-cycle" },
    ],
  },
  {
    id: "master",
    title: "大师阶段",
    subtitle: "Mastery",
    description:
      "融合宏观视角、原则化决策与交易纪律，形成可复盘、可进化的个人投资系统。",
    articles: [
      { title: "经济机器如何运行", slug: "dalio-machine" },
      { title: "反身性理论", slug: "soros-reflexivity" },
      { title: "交易纪律", slug: "livermore-discipline" },
    ],
  },
];

export const dailyQuotes = [
  { text: "别人贪婪时我恐惧，别人恐惧时我贪婪。", author: "沃伦·巴菲特" },
  { text: "反过来想，总是反过来想。", author: "查理·芒格" },
  { text: "知道你不知道什么，比聪明更有用。", author: "查理·芒格" },
  { text: "投资最重要的是不要亏钱。", author: "霍华德·马克斯" },
  { text: "时间是优秀企业的朋友，是平庸企业的敌人。", author: "沃伦·巴菲特" },
  { text: "市场短期是投票机，长期是称重机。", author: "本杰明·格雷厄姆" },
  { text: "永远不要投资你无法理解的业务。", author: "彼得·林奇" },
  { text: "复利是世界第八大奇迹。", author: "约翰·博格" },
  { text: "风险来自于你不知道自己在做什么。", author: "沃伦·巴菲特" },
  { text: "价格是你付出的，价值是你得到的。", author: "沃伦·巴菲特" },
  { text: "宏观我们无法预测，但周期可以感知。", author: "霍华德·马克斯" },
  { text: "原则比情绪更可靠。", author: "瑞·达利欧" },
  { text: "趋势是你的朋友，直到它结束。", author: "杰西·利弗莫尔" },
  { text: "研究管理层，就是研究企业未来。", author: "菲利普·费雪" },
  { text: "分散投资是免费的午餐。", author: "哈里·马科维茨" },
  { text: "安全边际是投资的核心。", author: "本杰明·格雷厄姆" },
  { text: "耐心是投资者最稀缺的品质。", author: "查理·芒格" },
  { text: "预测很难，尤其是关于未来。", author: "尼尔斯·玻尔" },
  { text: "控制回撤，才能享受复利。", author: "乔治·索罗斯" },
  { text: "低成本是投资者唯一可控的确定性收益。", author: "约翰·博格" },
  { text: "买入伟大公司，然后坐住不动。", author: "菲利普·费雪" },
  { text: "第二层次思维决定超额收益。", author: "霍华德·马克斯" },
  { text: "经济是一台机器，理解它的齿轮。", author: "瑞·达利欧" },
  { text: "计划你的交易，交易你的计划。", author: "杰西·利弗莫尔" },
  { text: "能力圈之外，机会往往是陷阱。", author: "查理·芒格" },
  { text: "最好的投资是投资自己。", author: "沃伦·巴菲特" },
  { text: "市场永远在，机会永远有。", author: "杰西·利弗莫尔" },
  { text: "悲观者在机会中看见困难，乐观者在困难中看见机会。", author: "温斯顿·丘吉尔" },
  { text: "长期主义不是持有不动，而是持有优质。", author: "沃伦·巴菲特" },
  { text: "阅读是投资者最低成本的研究工具。", author: "查理·芒格" },
  { text: "今天最好的准备，是昨天的学习与复盘。", author: "瑞·达利欧" },
];

export const TOTAL_LEARN_ARTICLES = learnStages.reduce(
  (sum, stage) => sum + stage.articles.length,
  0,
);

export function getDailyQuote() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const diff = Date.now() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return dailyQuotes[dayOfYear % dailyQuotes.length];
}
