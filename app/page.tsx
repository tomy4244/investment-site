"use client";

import { useEffect, useState } from "react";

type Article = { title: string; url: string };
type Master = { name: string; system: string; articles: Article[] };

const masters: Master[] = [
  {
    name: "沃伦·巴菲特",
    system: "价值投资：买入优秀公司，长期持有，重视护城河、现金流和安全边际。",
    articles: [
      {
        title: "致股东的信",
        url: "https://www.berkshirehathaway.com/letters/letters.html",
      },
      {
        title: "如何评估企业价值",
        url: "https://www.berkshirehathaway.com/companion/owner.pdf",
      },
      {
        title: "长期主义的力量",
        url: "https://www.berkshirehathaway.com/letters/1998.html",
      },
    ],
  },
  {
    name: "查理·芒格",
    system: "多元思维模型：跨学科判断，避免愚蠢错误，重视商业质量。",
    articles: [
      {
        title: "穷查理宝典",
        url: "https://en.wikipedia.org/wiki/Poor_Charlie%27s_Almanack",
      },
      { title: "反向思考", url: "https://fs.blog/inversion/" },
      {
        title: "能力圈原则",
        url: "https://fs.blog/circle-of-competence/",
      },
    ],
  },
  {
    name: "彼得·林奇",
    system: "成长股投资：从生活中发现好公司，关注盈利增长与估值匹配。",
    articles: [
      {
        title: "战胜华尔街",
        url: "https://en.wikipedia.org/wiki/One_Up_On_Wall_Street",
      },
      {
        title: "彼得林奇的成功投资法",
        url: "https://www.fidelity.com/learning-center/trading-investing/markets-and-economy/peter-lynch",
      },
      {
        title: "十倍股思维",
        url: "https://en.wikipedia.org/wiki/Tenbaggers",
      },
    ],
  },
  {
    name: "本杰明·格雷厄姆",
    system: "安全边际：低估买入，分散投资，防止永久性亏损。",
    articles: [
      {
        title: "聪明的投资者",
        url: "https://en.wikipedia.org/wiki/The_Intelligent_Investor",
      },
      {
        title: "证券分析",
        url: "https://en.wikipedia.org/wiki/Security_Analysis_(book)",
      },
      {
        title: "市场先生",
        url: "https://www.investopedia.com/terms/m/mrmarket.asp",
      },
    ],
  },
  {
    name: "约翰·博格",
    system: "指数投资：低成本、长期持有、分散化投资。",
    articles: [
      {
        title: "共同基金常识",
        url: "https://en.wikipedia.org/wiki/Common_Sense_on_Mutual_Funds",
      },
      { title: "指数基金革命", url: "https://www.bogleheads.org/" },
      {
        title: "长期复利",
        url: "https://investor.vanguard.com/investor-resources-education/article/what-is-compound-interest",
      },
    ],
  },
  {
    name: "菲利普·费雪",
    system: "成长投资：研究公司管理层、创新能力和长期成长空间。",
    articles: [
      {
        title: "怎样选择成长股",
        url: "https://en.wikipedia.org/wiki/Common_Stocks_and_Uncommon_Profits",
      },
      {
        title: "闲聊法",
        url: "https://www.investopedia.com/terms/s/scuttlebutt.asp",
      },
      {
        title: "长期成长公司",
        url: "https://www.investopedia.com/terms/g/growthcompany.asp",
      },
    ],
  },
  {
    name: "乔治·索罗斯",
    system: "宏观投资：关注趋势、反身性、市场情绪与风险控制。",
    articles: [
      {
        title: "金融炼金术",
        url: "https://en.wikipedia.org/wiki/The_Alchemy_of_Finance",
      },
      {
        title: "反身性理论",
        url: "https://www.investopedia.com/terms/r/reflexivity.asp",
      },
      {
        title: "宏观交易",
        url: "https://www.opensocietyfoundations.org/george-soros",
      },
    ],
  },
  {
    name: "瑞·达利欧",
    system: "全天候配置：资产分散、风险平价、宏观周期分析。",
    articles: [
      { title: "原则", url: "https://www.principles.com/" },
      {
        title: "债务危机",
        url: "https://www.principles.com/debt-crisis/",
      },
      {
        title: "经济机器如何运行",
        url: "https://www.economicprinciples.org/",
      },
    ],
  },
  {
    name: "霍华德·马克斯",
    system: "周期投资：理解市场周期，逆向投资，重视风险而不是只看收益。",
    articles: [
      {
        title: "投资最重要的事",
        url: "https://www.oaktreecapital.com/insights",
      },
      {
        title: "周期",
        url: "https://www.oaktreecapital.com/insights/memo",
      },
      {
        title: "风险控制",
        url: "https://www.oaktreecapital.com/insights/memo/risk",
      },
    ],
  },
  {
    name: "杰西·利弗莫尔",
    system: "趋势交易：顺势而为，控制仓位，尊重市场价格。",
    articles: [
      {
        title: "股票大作手回忆录",
        url: "https://www.gutenberg.org/ebooks/19882",
      },
      {
        title: "趋势与止损",
        url: "https://www.investopedia.com/terms/s/stop-lossorder.asp",
      },
      {
        title: "交易纪律",
        url: "https://www.investopedia.com/articles/trading/09/trading-plan.asp",
      },
    ],
  },
];

function MiniChart({ index, title }: { index: string; title: string }) {
  const [data, setData] = useState<{ date: string; close: number }[]>([]);

  useEffect(() => {
    fetch(`/api/market?index=${index}`)
      .then((res) => res.json())
      .then(setData);
  }, [index]);

  if (data.length === 0) {
    return <div className="chart-card">加载中：{title}</div>;
  }

  const recent = data.slice(-120);
  const max = Math.max(...recent.map((d) => d.close));
  const min = Math.min(...recent.map((d) => d.close));

  const points = recent
    .map((d, i) => {
      const x = (i / (recent.length - 1)) * 540;
      const y = 180 - ((d.close - min) / (max - min)) * 150;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="chart-card">
      <h2>{title}</h2>
      <svg viewBox="0 0 540 200">
        <polyline points={points} fill="none" stroke="#2563eb" strokeWidth="4" />
      </svg>
      <p>
        最新日期：{recent[recent.length - 1].date}，
        收盘价：{recent[recent.length - 1].close}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <h1>投资大师学习网站</h1>
        <p>学习世界顶级投资大师的投资系统、经典文章与长期投资思想。</p>
        <button>开始学习</button>
      </section>

      <section>
        <h2>十大投资大师</h2>
        <div className="grid">
          {masters.map((m) => (
            <div className="card" key={m.name}>
              <h3>{m.name}</h3>
              <p>{m.system}</p>
              <h4>推荐文章</h4>
              <ul>
                {m.articles.map((a) => (
                  <li key={a.title}>
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {a.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>市场历史走势图</h2>
        <div className="charts">
          <MiniChart title="标普500历史走势图" index="sp500" />
          <MiniChart title="纳斯达克100历史走势图" index="nasdaq100" />
        </div>
      </section>
    </main>
  );
}
