export type MasterArticle = { title: string; slug: string };

export type Master = {
  slug: string;
  name: string;
  nameEn: string;
  tagline: string;
  bio: string;
  books: string[];
  philosophy: string;
  articles: MasterArticle[];
  avatarFrom: string;
  avatarTo: string;
  initials: string;
};

export const masters: Master[] = [
  {
    slug: "buffett",
    name: "沃伦·巴菲特",
    nameEn: "Warren Buffett",
    tagline: "价值投资 · 长期持有",
    bio: "伯克希尔·哈撒韦董事长，被誉为「奥马哈先知」。他将格雷厄姆的安全边际思想发扬光大，强调以合理价格买入具有护城河的优秀企业，并用数十年复利证明了长期投资的威力。",
    books: ["巴菲特致股东的信", "滚雪球", "穷查理宝典（合著视角）"],
    philosophy:
      "买股票就是买公司；能力圈内行动；重视护城河、现金流与管理层诚信；市场短期是投票机，长期是称重机。",
    articles: [
      { title: "致股东的信", slug: "buffett-letter" },
      { title: "如何评估企业价值", slug: "buffett-value" },
      { title: "长期主义的力量", slug: "buffett-longterm" },
    ],
    avatarFrom: "#3b82f6",
    avatarTo: "#1d4ed8",
    initials: "巴",
  },
  {
    slug: "munger",
    name: "查理·芒格",
    nameEn: "Charlie Munger",
    tagline: "多元思维 · 理性决策",
    bio: "巴菲特数十年的搭档与伯克希尔副董事长。他以跨学科思维模型著称，强调避免愚蠢比追求聪明更重要，是价值投资与企业分析领域最具影响力的思想家之一。",
    books: ["穷查理宝典", "芒格之道"],
    philosophy:
      "建立格栅式多元思维；反向思考；坚守能力圈；追求高质量企业与合理价格的结合。",
    articles: [
      { title: "多元思维模型", slug: "munger-models" },
      { title: "反向思考", slug: "munger-inversion" },
      { title: "能力圈原则", slug: "munger-competence" },
    ],
    avatarFrom: "#6366f1",
    avatarTo: "#4338ca",
    initials: "芒",
  },
  {
    slug: "lynch",
    name: "彼得·林奇",
    nameEn: "Peter Lynch",
    tagline: "成长股 · 生活观察",
    bio: "前富达麦哲伦基金经理，以极高年化回报和「从生活中选股」闻名。他鼓励普通投资者研究自己熟悉的行业与公司，用盈利增长与估值匹配寻找十倍股机会。",
    books: ["战胜华尔街", "彼得·林奇的成功投资", "学以致富"],
    philosophy:
      "了解你所持有的公司；区分股票类型；关注盈利与估值；长期持有优质成长股。",
    articles: [
      { title: "战胜华尔街", slug: "lynch-wallstreet" },
      { title: "从生活中发现好公司", slug: "lynch-discover" },
      { title: "十倍股思维", slug: "lynch-growth" },
    ],
    avatarFrom: "#14b8a6",
    avatarTo: "#0d9488",
    initials: "林",
  },
  {
    slug: "graham",
    name: "本杰明·格雷厄姆",
    nameEn: "Benjamin Graham",
    tagline: "安全边际 · 价值奠基",
    bio: "价值投资学派奠基人，巴菲特的老师。他在《证券分析》与《聪明的投资者》中系统提出内在价值、市场先生与安全边际，影响了全球数代投资者。",
    books: ["聪明的投资者", "证券分析"],
    philosophy:
      "以显著低于内在价值的价格买入；分散投资；把股票当作企业所有权；利用市场情绪波动。",
    articles: [
      { title: "聪明的投资者", slug: "graham-intelligent" },
      { title: "安全边际", slug: "graham-margin" },
      { title: "市场先生", slug: "graham-mrmarket" },
    ],
    avatarFrom: "#64748b",
    avatarTo: "#475569",
    initials: "格",
  },
  {
    slug: "bogle",
    name: "约翰·博格",
    nameEn: "John Bogle",
    tagline: "指数基金 · 低成本",
    bio: "先锋集团创始人，指数基金之父。他主张普通人通过宽基指数、极低费率与长期持有分享经济增长，而不是在主动交易中消耗收益。",
    books: ["共同基金常识", "博格谈指数基金投资"],
    philosophy:
      "成本至关重要；长期复利；分散化；多数投资者适合指数化被动投资。",
    articles: [
      { title: "指数基金革命", slug: "bogle-index" },
      { title: "低成本的力量", slug: "bogle-cost" },
      { title: "长期复利", slug: "bogle-compound" },
    ],
    avatarFrom: "#0ea5e9",
    avatarTo: "#0284c7",
    initials: "博",
  },
  {
    slug: "fisher",
    name: "菲利普·费雪",
    nameEn: "Philip Fisher",
    tagline: "成长投资 · 深度研究",
    bio: "成长投资先驱，强调通过「闲聊法」调研管理层、研发与行业地位。巴菲特称自己的投资体系是「格雷厄姆与费雪」的结合。",
    books: ["怎样选择成长股", "保守的投资者睡得安稳"],
    philosophy:
      "长期持有优质成长公司；重视管理质量与研发创新；深度调研胜过频繁交易。",
    articles: [
      { title: "怎样选择成长股", slug: "fisher-growth" },
      { title: "闲聊法", slug: "fisher-scuttlebutt" },
      { title: "优秀管理层", slug: "fisher-management" },
    ],
    avatarFrom: "#8b5cf6",
    avatarTo: "#6d28d9",
    initials: "费",
  },
  {
    slug: "soros",
    name: "乔治·索罗斯",
    nameEn: "George Soros",
    tagline: "宏观 · 反身性",
    bio: "量子基金创始人，以宏观交易与反身性理论闻名。他研究市场参与者的认知如何改变基本面，再反过来影响价格，擅长在货币与资产泡沫拐点行动。",
    books: ["金融炼金术", "索罗斯论全球化"],
    philosophy:
      "反身性；趋势与偏见；宏观流动性；承认错误并快速调整仓位。",
    articles: [
      { title: "反身性理论", slug: "soros-reflexivity" },
      { title: "宏观交易", slug: "soros-macro" },
      { title: "风险控制", slug: "soros-risk" },
    ],
    avatarFrom: "#f43f5e",
    avatarTo: "#be123c",
    initials: "索",
  },
  {
    slug: "dalio",
    name: "瑞·达利欧",
    nameEn: "Ray Dalio",
    tagline: "原则 · 全天候",
    bio: "桥水基金创始人，以「原则」文化和全天候资产配置著称。他把经济视为可理解的机器，强调透明、复盘与风险平价思维。",
    books: ["原则", "债务危机", "原则：应对变化中的世界秩序"],
    philosophy:
      "极度求真与透明；理解债务周期；分散与风险平衡；用原则化决策减少情绪干扰。",
    articles: [
      { title: "原则", slug: "dalio-principles" },
      { title: "债务危机", slug: "dalio-debt" },
      { title: "经济机器如何运行", slug: "dalio-machine" },
    ],
    avatarFrom: "#f97316",
    avatarTo: "#c2410c",
    initials: "达",
  },
  {
    slug: "marks",
    name: "霍华德·马克斯",
    nameEn: "Howard Marks",
    tagline: "周期 · 风险控制",
    bio: "橡树资本联合创始人，以投资备忘录与周期思维影响业界。他强调第二层思维、逆向投资，以及「控制风险比追逐收益更重要」。",
    books: ["投资最重要的事", "周期"],
    philosophy:
      "理解市场周期；第二层思维；逆向布局；在极端情绪中寻找赔率优势。",
    articles: [
      { title: "投资最重要的事", slug: "marks-important" },
      { title: "周期", slug: "marks-cycle" },
      { title: "风险控制", slug: "marks-risk" },
    ],
    avatarFrom: "#a855f7",
    avatarTo: "#7e22ce",
    initials: "马",
  },
  {
    slug: "livermore",
    name: "杰西·利弗莫尔",
    nameEn: "Jesse Livermore",
    tagline: "趋势 · 交易纪律",
    bio: "20 世纪最传奇的投机者之一，《股票大作手回忆录》主角原型。他总结趋势跟踪、关键价位与仓位管理，也以身世起伏提醒纪律与风险控制的极端重要。",
    books: ["股票大作手回忆录", "股票大作手操盘术"],
    philosophy:
      "顺势而为；尊重价格行为；试探建仓与金字塔加码；严格止损与交易纪律。",
    articles: [
      { title: "趋势交易", slug: "livermore-trend" },
      { title: "仓位管理", slug: "livermore-position" },
      { title: "交易纪律", slug: "livermore-discipline" },
    ],
    avatarFrom: "#eab308",
    avatarTo: "#ca8a04",
    initials: "利",
  },
  {
    slug: "templeton",
    name: "约翰·邓普顿",
    nameEn: "John Templeton",
    tagline: "全球价值 · 极度悲观时买入",
    bio: "邓普顿基金集团创始人，全球价值投资先驱。他善于在战争、危机与恐慌中寻找被低估的资产，相信乐观主义与长期持有能穿越周期。",
    books: ["邓普顿教你逆向投资", "全球投资之道"],
    philosophy:
      "在最大悲观时买入；全球分散；寻找被忽视的优质资产；信仰与耐心带来长期回报。",
    articles: [],
    avatarFrom: "#22c55e",
    avatarTo: "#15803d",
    initials: "邓",
  },
  {
    slug: "simons",
    name: "吉姆·西蒙斯",
    nameEn: "Jim Simons",
    tagline: "量化投资 · 数据驱动",
    bio: "文艺复兴科技创始人，数学家出身。他将统计模型与海量数据应用于交易，开创了对冲基金量化革命，证明了市场规律可以在科学框架下被挖掘。",
    books: ["征服市场的人"],
    philosophy:
      "数据与模型驱动；严格风控；团队化科研；短期模式可统计但需持续迭代。",
    articles: [],
    avatarFrom: "#06b6d4",
    avatarTo: "#0891b2",
    initials: "西",
  },
  {
    slug: "druckenmiller",
    name: "斯坦利·德鲁肯米勒",
    nameEn: "Stanley Druckenmiller",
    tagline: "宏观对冲 · 集中押注",
    bio: "索罗斯量子基金前首席操盘手，杜肯家族办公室管理者。以宏观视角、高信念集中仓位和极少亏损年份著称，强调赔率与资本保全。",
    books: ["纽约时报等专访与演讲集"],
    philosophy:
      "寻找不对称赔率；宏观与个股结合；资本保全优先；敢于在把握大时下重注。",
    articles: [],
    avatarFrom: "#ec4899",
    avatarTo: "#db2777",
    initials: "德",
  },
  {
    slug: "klarman",
    name: "塞思·卡拉曼",
    nameEn: "Seth Klarman",
    tagline: "深度价值 · 风险优先",
    bio: "Baupost 集团创始人，《安全边际》作者。他在现代价值投资中强调下行保护与绝对回报，善于在复杂、冷门与 distressed 资产中寻找机会。",
    books: ["安全边际"],
    philosophy:
      "安全边际至上；耐心与纪律；关注下行风险；在混乱与误解中买入资产。",
    articles: [],
    avatarFrom: "#78716c",
    avatarTo: "#57534e",
    initials: "卡",
  },
];

export function getMasterBySlug(slug: string): Master | undefined {
  return masters.find((m) => m.slug === slug);
}
