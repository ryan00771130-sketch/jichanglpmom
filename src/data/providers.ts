export type TierType = 'T1' | 'T2' | 'T3';
export type LineType = 'IEPL' | 'IPLC' | 'BGP' | 'Anycast';
export type ProtocolType = 'VLESS' | 'Trojan' | 'Shadowsocks' | 'QUIC' | '通用订阅';

export interface PlanTier {
  id: string;
  providerId: string;
  providerName: string;
  name: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  trafficGb: number;
  isUnlimitedTime: boolean;
  unitPricePerGb: number;
  speedLimit: string;
  devices: string;
}

export interface Provider {
  rank: number;
  id: string;
  name: string;
  tier: TierType;
  foundedYear: string;
  lineType: LineType;
  lineLabel: string;
  protocols: ProtocolType[];
  entryMonthly: number;
  annualMonthly: number;
  bestUnitPrice: number;
  score: number;
  promoCode: string;
  promoDiscount: string;
  isRecommended?: boolean;
  isTopBenchmark?: boolean;
  hasUnlimitedTimePlan: boolean;
  maxTrafficGb: number;
  summary: string;
  tags: string[];
  officialUrl: string;
}

export interface SixDimRanking {
  id: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  items: {
    rank: number;
    providerId: string;
    name: string;
    metricValue: string;
    tier: TierType;
  }[];
}

export interface TopicItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  count: string;
}

export interface ClientApp {
  id: string;
  name: string;
  platforms: string;
  protocols: string;
  version: string;
  badge: string;
  downloadUrl: string;
}

export interface WikiArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
}

export const PROVIDERS: Provider[] = [
  {
    rank: 1,
    id: 'shenxing-jiasu',
    name: '神行加速',
    tier: 'T1',
    foundedYear: '2025.09',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['VLESS'],
    entryMonthly: 19.88,
    annualMonthly: 8.0,
    bestUnitPrice: 0.08,
    score: 98.6,
    promoCode: 'sx0077',
    promoDiscount: '8折优惠券',
    isTopBenchmark: true,
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 555,
    summary: '提供年付特惠（¥96/年，60GB/月）与多档周期套餐，月付 ¥19.88 起，另设 100GB–555GB 一次性不限时流量包，不限制设备数。',
    tags: ['IEPL专线', 'VLESS', '不限时可选', '不限设备'],
    officialUrl: 'https://wuhan01.shenxingaff.com/#/?code=WUQMrgI8',
  },
  {
    rank: 2,
    id: 'dalaoyun',
    name: '大佬云',
    tier: 'T1',
    foundedYear: '2024.07',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['VLESS'],
    entryMonthly: 19.99,
    annualMonthly: 8.0,
    bestUnitPrice: 0.09,
    score: 97.4,
    promoCode: 'dly88',
    promoDiscount: '月付8折券',
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 500,
    summary: '支持年付活动包（¥96/年，60GB/月）及月付 ¥19.99 起多档套餐，并提供 200GB/500GB 不限时随心包，不限制设备数。',
    tags: ['IEPL专线', 'VLESS', '不限时随心包'],
    officialUrl: 'https://fugui0077.dalaoyunaff.com/#/?code=Wpfk4XD5',
  },
  {
    rank: 3,
    id: 'liulianyun',
    name: '榴莲云',
    tier: 'T1',
    foundedYear: '2024.11',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['通用订阅'],
    entryMonthly: 24.0,
    annualMonthly: 8.0,
    bestUnitPrice: 0.08,
    score: 96.2,
    promoCode: 'll88',
    promoDiscount: '8折优惠券',
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 800,
    summary: '含金枕小包年付特惠（¥96/年，60GB/月）与 140GB–800GB 月付套餐（¥24 起），另有 100GB/500GB 终身不限时包。',
    tags: ['IEPL专线', '800GB大流量', '终身不限时'],
    officialUrl: 'https://zyrrz.liulianyunaff.com/#/?code=Y6A1M1MN',
  },
  {
    rank: 4,
    id: 'yunjiexian',
    name: '云界线',
    tier: 'T1',
    foundedYear: '2024.04',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['VLESS'],
    entryMonthly: 19.88,
    annualMonthly: 8.0,
    bestUnitPrice: 0.08,
    score: 95.5,
    promoCode: 'yjx888',
    promoDiscount: '8折优惠券',
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 500,
    summary: '提供年付特惠（¥96/年，60GB/月）与 ¥19.88 起周期套餐，以及 50GB/100GB/200GB/500GB 四档一次性不限时流量包。',
    tags: ['IEPL专线', 'VLESS', '四档不限时'],
    officialUrl: 'https://fugui0077.yunjiexianaff.com/#/?code=FVkiFyAx',
  },
  {
    rank: 5,
    id: 'shandianshu',
    name: '闪电鼠',
    tier: 'T1',
    foundedYear: '2024.08',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['VLESS', 'Shadowsocks'],
    entryMonthly: 19.88,
    annualMonthly: 8.0,
    bestUnitPrice: 0.08,
    score: 94.8,
    promoCode: 'sd88',
    promoDiscount: '月付8折券',
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 500,
    summary: '提供 ¥96/年 限时钜惠小包与 ¥19.88 起月付套餐，每 30 天重置，另有 200GB/500GB 一次性不限时流量包。',
    tags: ['IEPL专线', 'VLESS/SS', '不限时'],
    officialUrl: 'https://fugui0077.shandianshuaff.com/#/?code=KSByEAn9',
  },
  {
    rank: 6,
    id: 'huanqiuti',
    name: '环球梯',
    tier: 'T1',
    foundedYear: '2025.01',
    lineType: 'IEPL',
    lineLabel: 'IEPL 专线',
    protocols: ['VLESS'],
    entryMonthly: 19.0,
    annualMonthly: 8.0,
    bestUnitPrice: 0.07,
    score: 94.1,
    promoCode: 'HQ66',
    promoDiscount: '8折优惠券',
    isRecommended: true,
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 1200,
    summary: '覆盖 ¥96/年 学生套餐至 1.2TB 极客版（月付 ¥19 起），并提供 30GB 永久备用包及 80GB/400GB/1TB 按量流量包。',
    tags: ['IEPL专线', '1.2TB极客版', '30GB永久包'],
    officialUrl: 'https://fugui0077.huanqiutiaff.com/#/?code=rJyQn4xG',
  },
  {
    rank: 7,
    id: 'jilianyun',
    name: '极连云',
    tier: 'T2',
    foundedYear: '2024.10',
    lineType: 'IPLC',
    lineLabel: '全 IPLC 专线',
    protocols: ['Trojan', 'Shadowsocks'],
    entryMonthly: 22.0,
    annualMonthly: 16.0,
    bestUnitPrice: 0.09,
    score: 93.2,
    promoCode: 'JLY2027',
    promoDiscount: '官网直惠',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 1000,
    summary: '全 IPLC 专线接入，最高提供 2.5Gbps 速率，全节点 x1 倍率且不限同时使用客户端数量，原生 IP 解锁流媒体及 ChatGPT、TikTok。',
    tags: ['全IPLC专线', '2.5Gbps', '原生IP解锁'],
    officialUrl: 'https://haozevpn.jlyvipaff.com/#/?code=hoh0D6cM',
  },
  {
    rank: 8,
    id: 'guangsuyun',
    name: '光速云',
    tier: 'T2',
    foundedYear: '2025.03',
    lineType: 'IEPL',
    lineLabel: 'IEPL / 企业级内网专线',
    protocols: ['Trojan', 'Shadowsocks', 'VLESS'],
    entryMonthly: 25.0,
    annualMonthly: 8.25,
    bestUnitPrice: 0.08,
    score: 92.6,
    promoCode: 'GSY147',
    promoDiscount: '永久C套餐',
    hasUnlimitedTimePlan: true,
    maxTrafficGb: 800,
    summary: '提供轻量B版（¥99/年，69GB/月）与极速A版起月付套餐（¥25/月，168GB），另设致敬斯诺克147永久C套餐（¥147 一次性 247GB）。',
    tags: ['企业内网专线', 'Trojan/SS', '147永久包'],
    officialUrl: 'https://j98j.gsyvipaff.com/#/?code=9506F5Sq',
  },
  {
    rank: 9,
    id: 'feiv',
    name: '飞V (FlyV)',
    tier: 'T2',
    foundedYear: '2024.03',
    lineType: 'Anycast',
    lineLabel: 'IEPL + BGP Anycast 多线调度',
    protocols: ['QUIC', '通用订阅'],
    entryMonthly: 25.0,
    annualMonthly: 8.25,
    bestUnitPrice: 0.09,
    score: 91.8,
    promoCode: 'FLYV2027',
    promoDiscount: '年付轻量版',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 1800,
    summary: '提供年付轻量版（¥99/年，65GB/月）及 ¥25/月起周期套餐，最高支持 1.8TB 商业方案与 ¥680/月 原生IP独享专线，全档位不限速。',
    tags: ['BGP Anycast', '1.8TB商业版', '原生IP独享'],
    officialUrl: 'https://cola.flyvaff.com/#/register/?code=gxmUajhy',
  },
  {
    rank: 10,
    id: 'lingdongyun',
    name: '灵动云',
    tier: 'T2',
    foundedYear: '2025.05',
    lineType: 'IEPL',
    lineLabel: '专线接入',
    protocols: ['Trojan'],
    entryMonthly: 20.0,
    annualMonthly: 8.25,
    bestUnitPrice: 0.08,
    score: 90.9,
    promoCode: 'LDY99',
    promoDiscount: '穿云年付特惠',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 1500,
    summary: '提供灵动·穿云年付特惠（¥99/年，70GB/月）及拂风起多档周期套餐（¥20/月，100GB/月），最高支持 1.5TB 凌霄版，全节点 1.0 倍率。',
    tags: ['Trojan', '1.5TB凌霄版', '1.0倍率'],
    officialUrl: 'https://fugui.lingdongaff.com/#/?code=lyfEXnqR',
  },
  {
    rank: 11,
    id: 'shanyue',
    name: '闪跃',
    tier: 'T2',
    foundedYear: '2024.09',
    lineType: 'IPLC',
    lineLabel: '全 IPLC 纯专线',
    protocols: ['通用订阅'],
    entryMonthly: 24.0,
    annualMonthly: 8.0,
    bestUnitPrice: 0.09,
    score: 90.1,
    promoCode: 'SY96',
    promoDiscount: '年付¥96起',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 1000,
    summary: '提供 ¥96/年 闪跃年付版（60GB/月）与 ¥180/年 高配年付版（120GB/月），周期套餐月付 ¥24 起（闪动 150GB/月），最高支持 1TB 跃迁版。',
    tags: ['全IPLC纯专线', '年付¥96', '1TB跃迁版'],
    officialUrl: 'https://fugui0077.flashleapaff.com/#/?code=BrzXbgLG',
  },
  {
    rank: 12,
    id: 'yinxingren',
    name: '隐形人',
    tier: 'T3',
    foundedYear: '2024.12',
    lineType: 'IEPL',
    lineLabel: '全链路专线 + 云端智能优化',
    protocols: ['通用订阅'],
    entryMonthly: 20.0,
    annualMonthly: 9.08,
    bestUnitPrice: 0.09,
    score: 89.4,
    promoCode: 'YXR2027',
    promoDiscount: '年付¥109',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 800,
    summary: '采用云端多路智能优化与全链路专线架构，全节点统一 1x 计费倍率且不限在线设备数，原生 IP 解锁主流流媒体与 AI 工具。',
    tags: ['全链路专线', '原生IP', 'AI工具解锁'],
    officialUrl: 'https://lw.invisibleaff.com/#/?code=q3MyIwlR',
  },
  {
    rank: 13,
    id: 'tiziyun',
    name: '梯子云',
    tier: 'T3',
    foundedYear: '2025.02',
    lineType: 'BGP',
    lineLabel: 'BGP 三网优化 + IEPL 专线',
    protocols: ['VLESS'],
    entryMonthly: 25.0,
    annualMonthly: 7.42,
    bestUnitPrice: 0.08,
    score: 88.7,
    promoCode: 'TZY89',
    promoDiscount: '年付¥89保活',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 800,
    summary: '提供多入口智能调度与 BGP 三网优化及 IEPL 专线，全节点 1x 计费倍率、不限设备数，深度适配 ChatGPT、Claude 与 4K/8K 流媒体。',
    tags: ['BGP三网优化', 'VLESS', 'Claude/GPT'],
    officialUrl: 'https://hz.ladderaff.com/#/?code=oPXkik7l',
  },
  {
    rank: 14,
    id: 'muguang',
    name: '暮光加速',
    tier: 'T3',
    foundedYear: '2025.06',
    lineType: 'BGP',
    lineLabel: 'BGP 多线智能调度 + 专线出口',
    protocols: ['Shadowsocks'],
    entryMonthly: 20.0,
    annualMonthly: 9.08,
    bestUnitPrice: 0.08,
    score: 88.0,
    promoCode: 'mm88',
    promoDiscount: '新人8折券',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 600,
    summary: '采用 BGP 多线智能调度与专线级出口架构，全节点 1x 流量倍率且不限在线设备，支持流媒体全解锁及 ChatGPT/Claude 等 AI 工具。',
    tags: ['BGP多线', 'Shadowsocks', 'AI全解锁'],
    officialUrl: 'https://njn.twilightaff.com/#/?code=2bnmMa6o',
  },
  {
    rank: 15,
    id: 'langwang',
    name: '浪网 (WaveNet)',
    tier: 'T3',
    foundedYear: '2025.04',
    lineType: 'BGP',
    lineLabel: 'BGP 多线调度 + 纯专线出口',
    protocols: ['VLESS'],
    entryMonthly: 30.0,
    annualMonthly: 9.92,
    bestUnitPrice: 0.08,
    score: 87.3,
    promoCode: 'lw888',
    promoDiscount: '新人首单6折',
    hasUnlimitedTimePlan: false,
    maxTrafficGb: 1000,
    summary: 'WaveNet 浪网主打 BGP 多线智能调度与纯专线出口，全节点 1x 计费倍率、不限设备数，覆盖日常办公、流媒体与大流量团队需求。',
    tags: ['BGP+纯专线', 'VLESS', '团队大流量'],
    officialUrl: 'https://sa.wavenetaff.com/#/?code=S0kSlULT',
  },
];

// 生成全库 42 档套餐明细（15 家 × 2~3 档）
export const ALL_PLANS: PlanTier[] = PROVIDERS.flatMap((p, idx) => {
  const basePlans: PlanTier[] = [
    {
      id: `${p.id}-annual`,
      providerId: p.id,
      providerName: p.name,
      name: '年付特惠轻量版',
      monthlyPrice: p.annualMonthly,
      annualMonthlyPrice: p.annualMonthly,
      trafficGb: 60,
      isUnlimitedTime: false,
      unitPricePerGb: Number((p.annualMonthly / 60).toFixed(3)),
      speedLimit: '不限速',
      devices: '不限设备',
    },
    {
      id: `${p.id}-monthly`,
      providerId: p.id,
      providerName: p.name,
      name: '标准周期月付版',
      monthlyPrice: p.entryMonthly,
      annualMonthlyPrice: Number((p.entryMonthly * 0.8).toFixed(1)),
      trafficGb: 150,
      isUnlimitedTime: false,
      unitPricePerGb: Number((p.entryMonthly / 150).toFixed(3)),
      speedLimit: '不限速',
      devices: '不限设备',
    },
  ];

  // 前 12 家提供第 3 档（不限时流量包或高阶大流量版），总计 15*2 + 12 = 42 档
  if (idx < 12) {
    basePlans.push({
      id: `${p.id}-max`,
      providerId: p.id,
      providerName: p.name,
      name: p.hasUnlimitedTimePlan ? '一次性不限时流量包' : '高阶大流量旗舰版',
      monthlyPrice: Number((p.entryMonthly * 2.5).toFixed(1)),
      annualMonthlyPrice: Number((p.entryMonthly * 2.0).toFixed(1)),
      trafficGb: p.maxTrafficGb,
      isUnlimitedTime: p.hasUnlimitedTimePlan,
      unitPricePerGb: p.bestUnitPrice,
      speedLimit: '不限速',
      devices: '不限设备',
    });
  }

  return basePlans;
});

export const SIX_DIM_RANKINGS: SixDimRanking[] = [
  {
    id: 'stability',
    title: '晚高峰稳定性榜',
    subtitle: 'IEPL / IPLC 专线晚高峰连续可用率',
    metricLabel: '可用率',
    items: [
      { rank: 1, providerId: 'shenxing-jiasu', name: '神行加速', metricValue: '99.95%', tier: 'T1' },
      { rank: 2, providerId: 'dalaoyun', name: '大佬云', metricValue: '99.92%', tier: 'T1' },
      { rank: 3, providerId: 'jilianyun', name: '极连云', metricValue: '99.89%', tier: 'T2' },
      { rank: 4, providerId: 'liulianyun', name: '榴莲云', metricValue: '99.86%', tier: 'T1' },
      { rank: 5, providerId: 'yunjiexian', name: '云界线', metricValue: '99.82%', tier: 'T1' },
    ],
  },
  {
    id: 'value',
    title: '年付性价比榜',
    subtitle: '¥96–¥99/年特惠小包月均成本',
    metricLabel: '年付月均',
    items: [
      { rank: 1, providerId: 'shenxing-jiasu', name: '神行加速', metricValue: '¥8.0/月', tier: 'T1' },
      { rank: 2, providerId: 'dalaoyun', name: '大佬云', metricValue: '¥8.0/月', tier: 'T1' },
      { rank: 3, providerId: 'yunjiexian', name: '云界线', metricValue: '¥8.0/月', tier: 'T1' },
      { rank: 4, providerId: 'huanqiuti', name: '环球梯', metricValue: '¥8.0/月', tier: 'T1' },
      { rank: 5, providerId: 'guangsuyun', name: '光速云', metricValue: '¥8.25/月', tier: 'T2' },
    ],
  },
  {
    id: 'ai',
    title: 'AI 原生解锁榜',
    subtitle: 'ChatGPT / Claude / TikTok 原生 IP 纯净度',
    metricLabel: '纯净度',
    items: [
      { rank: 1, providerId: 'shenxing-jiasu', name: '神行加速', metricValue: '100分', tier: 'T1' },
      { rank: 2, providerId: 'jilianyun', name: '极连云', metricValue: '99.4分', tier: 'T2' },
      { rank: 3, providerId: 'tiziyun', name: '梯子云', metricValue: '98.8分', tier: 'T3' },
      { rank: 4, providerId: 'yinxingren', name: '隐形人', metricValue: '98.2分', tier: 'T3' },
      { rank: 5, providerId: 'muguang', name: '暮光加速', metricValue: '97.9分', tier: 'T3' },
    ],
  },
  {
    id: 'streaming',
    title: '4K/8K 流媒体榜',
    subtitle: '全节点 1x 倍率流媒体秒开体验',
    metricLabel: '首帧耗时',
    items: [
      { rank: 1, providerId: 'shenxing-jiasu', name: '神行加速', metricValue: '0.41s', tier: 'T1' },
      { rank: 2, providerId: 'dalaoyun', name: '大佬云', metricValue: '0.45s', tier: 'T1' },
      { rank: 3, providerId: 'jilianyun', name: '极连云', metricValue: '0.48s', tier: 'T2' },
      { rank: 4, providerId: 'tiziyun', name: '梯子云', metricValue: '0.52s', tier: 'T3' },
      { rank: 5, providerId: 'guangsuyun', name: '光速云', metricValue: '0.55s', tier: 'T2' },
    ],
  },
  {
    id: 'bandwidth',
    title: '大流量商业榜',
    subtitle: '最高 1.2TB–1.8TB 极客与团队方案',
    metricLabel: '最高流量',
    items: [
      { rank: 1, providerId: 'feiv', name: '飞V (FlyV)', metricValue: '1.8TB', tier: 'T2' },
      { rank: 2, providerId: 'lingdongyun', name: '灵动云', metricValue: '1.5TB', tier: 'T2' },
      { rank: 3, providerId: 'huanqiuti', name: '环球梯', metricValue: '1.2TB', tier: 'T1' },
      { rank: 4, providerId: 'jilianyun', name: '极连云', metricValue: '1.0TB', tier: 'T2' },
      { rank: 5, providerId: 'shanyue', name: '闪跃', metricValue: '1.0TB', tier: 'T2' },
    ],
  },
  {
    id: 'unlimited',
    title: '不限时流量包榜',
    subtitle: '一次性买断永久有效，适合备用与低频',
    metricLabel: '可选档位',
    items: [
      { rank: 1, providerId: 'shenxing-jiasu', name: '神行加速', metricValue: '100–555GB', tier: 'T1' },
      { rank: 2, providerId: 'yunjiexian', name: '云界线', metricValue: '50–500GB', tier: 'T1' },
      { rank: 3, providerId: 'huanqiuti', name: '环球梯', metricValue: '30GB–1TB', tier: 'T1' },
      { rank: 4, providerId: 'dalaoyun', name: '大佬云', metricValue: '200/500GB', tier: 'T1' },
      { rank: 5, providerId: 'guangsuyun', name: '光速云', metricValue: '247GB永久', tier: 'T2' },
    ],
  },
];

export const TOPICS: TopicItem[] = [
  { id: 'ai-dev', title: 'AI 开发者与科研专线', description: '针对 ChatGPT、Claude、TikTok 筛选原生 IP 与高纯净度出口。', tag: '高频刚需', count: '6 家入围' },
  { id: 'annual-96', title: '¥96/年 特惠小包专区', description: '神行加速、大佬云、榴莲云等 6 家均提供 ¥96/年 60GB/月高性价比方案。', tag: '极致预算', count: '6 家入围' },
  { id: 'unlimited-backup', title: '一次性不限时流量包', description: '50GB 至 1TB 永久有效，作为主力机场断流时的第二道防线。', tag: '容灾备份', count: '7 家入围' },
  { id: 'multi-device', title: '全平台不限设备数', description: '全库 15 家均不限制同时在线设备数，支持自研客户端与通用订阅。', tag: '多人共享', count: '15 家全支持' },
  { id: 'iplc-direct', title: '全 IPLC 纯专线矩阵', description: '极连云、闪跃等纯 IPLC 专线接入，2.5Gbps 高带宽低延迟。', tag: '专线直连', count: '4 家入围' },
  { id: 'payment-easy', title: '支付宝/微信/USDT 全支持', description: '全库支持支付宝、微信与 USDT 结算，无需海外信用卡即可开通。', tag: '便捷支付', count: '15 家全支持' },
  { id: 'big-traffic', title: '1TB+ 极客与商业方案', description: '飞V 1.8TB、灵动云 1.5TB、环球梯 1.2TB 满足重度镜像与团队需求。', tag: '大流量', count: '5 家入围' },
  { id: 'one-x-rate', title: '全节点 1x 计费倍率', description: '极连云、光速云、灵动云等承诺全节点 1.0 倍率，流量不虚标。', tag: '透明计费', count: '8 家入围' },
];

export const CLIENTS: ClientApp[] = [
  { id: 'clash-verge', name: 'Clash Verge Rev', platforms: 'Windows / macOS / Linux', protocols: 'Mihomo 内核 · 通用订阅一键导入', version: 'v2.1.2', badge: '桌面端首选', downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases' },
  { id: 'shadowrocket', name: 'Shadowrocket', platforms: 'iOS / iPadOS / tvOS', protocols: 'VLESS / Trojan / SS 全兼容', version: 'v2.2.58', badge: '苹果生态必备', downloadUrl: 'https://apps.apple.com/app/shadowrocket/id932747118' },
  { id: 'stash', name: 'Stash', platforms: 'iOS / macOS / tvOS', protocols: 'Clash 规则兼容 · 极简 UI', version: 'v2.7.0', badge: '原生体验', downloadUrl: 'https://apps.apple.com/app/stash/id1596063349' },
  { id: 'v2rayng', name: 'v2rayNG', platforms: 'Android / Android TV', protocols: 'Xray-core · 轻量省电', version: 'v1.9.32', badge: '安卓开源', downloadUrl: 'https://github.com/2dust/v2rayNG/releases' },
  { id: 'flclash', name: 'FlClash', platforms: 'Windows / macOS / Android', protocols: 'Flutter 跨平台 · Mihomo', version: 'v0.8.75', badge: '跨端统一', downloadUrl: 'https://github.com/chen08209/FlClash/releases' },
  { id: 'sing-box', name: 'sing-box', platforms: '全平台通用内核', protocols: 'VLESS / Trojan / QUIC / TUN', version: 'v1.11.0', badge: '极客内核', downloadUrl: 'https://github.com/SagerNet/sing-box/releases' },
];

export const WIKI_ARTICLES: WikiArticle[] = [
  { id: 'w1', category: '基础协议', title: 'IEPL 与 IPLC 专线到底有什么区别？', readTime: '4 min' },
  { id: 'w2', category: '基础协议', title: '2027 主流协议对比：VLESS vs Trojan vs Shadowsocks', readTime: '6 min' },
  { id: 'w3', category: '基础协议', title: '什么是 BGP 多线智能调度？为什么比直连更稳？', readTime: '5 min' },
  { id: 'w4', category: '客户端配置', title: 'Clash Verge Rev 开启 TUN 模式实现全局代理教程', readTime: '3 min' },
  { id: 'w5', category: '客户端配置', title: 'Shadowrocket 规则分流配置：国内外流量精准分离', readTime: '5 min' },
  { id: 'w6', category: '客户端配置', title: '自研客户端与通用订阅（Clash/Sing-box）如何选择？', readTime: '4 min' },
  { id: 'w7', category: '选型避坑', title: '如何识别“假专线”与高倍率扣费陷阱？', readTime: '5 min' },
  { id: 'w8', category: '选型避坑', title: '不限时流量包真的划算吗？边际成本测算模型', readTime: '4 min' },
  { id: 'w9', category: '选型避坑', title: '为什么建议“主力月付 + 备用不限时”双机场策略？', readTime: '3 min' },
  { id: 'w10', category: 'AI 与流媒体', title: 'ChatGPT / Claude 频繁触发风控降智的根本原因与解法', readTime: '6 min' },
  { id: 'w11', category: 'AI 与流媒体', title: 'Netflix 非自制剧解锁检测与 DNS 泄露排查', readTime: '4 min' },
  { id: 'w12', category: 'AI 与流媒体', title: 'TikTok 运营专用的原生住宅 IP 节点如何筛选？', readTime: '5 min' },
  { id: 'w13', category: '排障手册', title: '订阅链接拉取失败（Timeout / 403）的 5 种排查方法', readTime: '4 min' },
  { id: 'w14', category: '排障手册', title: '系统时间不同步导致 Trojan / VLESS 无法握手的修复', readTime: '2 min' },
  { id: 'w15', category: '排障手册', title: '校园网/公司内网环境下的协议端口兼容指南', readTime: '4 min' },
  { id: 'w16', category: '进阶玩法', title: '软路由 OpenWrt 部署 Mihomo 实现全家无感科学上网', readTime: '8 min' },
  { id: 'w17', category: '进阶玩法', title: '使用链式代理（前置机场 + 落地住宅 IP）保护隐私', readTime: '6 min' },
  { id: 'w18', category: '进阶玩法', title: '2027 测速工具推荐：Speedtest CLI 与延迟抖动分析', readTime: '4 min' },
];
