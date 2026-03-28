// 投资监控仪表盘 - 数据层
// 龙六负责

// 国家标签类型
export type CountryTag = '🇨🇳' | '🇺🇸' | '🌐';

// 技术指标 - 带数值和国家标签（已存在）
export interface TechMetric {
  value: number | "NA";
  country: CountryTag;
}

// 通用带国家标签的指标
export interface LabeledMetric {
  value: number | string | "NA";
  country: CountryTag;
}

export interface MetricData {
  // 维度1: 宏观经济（11个：🇨🇳中国/🇺🇸美国）
  pmi: LabeledMetric;           // 中国PMI
  cpi: LabeledMetric;           // 中国CPI %
  ppi: LabeledMetric;           // PPI工业品价格指数
  corePCE: LabeledMetric;       // 核心PCE美国通胀 %
  interest: LabeledMetric;      // LPR利率 %
  gdp: LabeledMetric;           // GDP增速 %
  unemployment: LabeledMetric;  // 失业率 %
  nonfarm: LabeledMetric;      // 非农就业（万人）
  m2: LabeledMetric;           // M2增速 %
  socialFinance: LabeledMetric; // 社融增速 %
  
  // 维度2: 地缘政治（4个：🌐全球）
  epu: LabeledMetric;
  riskLevel: LabeledMetric;
  regionalConflict: LabeledMetric;
  tariffPolicy: LabeledMetric;
  
  // 维度3: 生产生活（3个：🇨🇳中国）
  electricity: LabeledMetric;  // 工业用电量同比 %
  retail: LabeledMetric;       // 社会零售同比 %
  property: LabeledMetric;      // 房地产销售同比 %
  
  // 维度4: 流动性（6个：混合）
  northbound: LabeledMetric;    // 北向资金（亿）🇨🇳
  southbound: LabeledMetric;    // 南向资金（亿）🇨🇳
  dollarIndex: LabeledMetric;    // 美元指数 🌐
  cny: LabeledMetric;           // 离岸人民币 🇨🇳
  us10y: LabeledMetric;         // 10年美债收益率 % 🇺🇸
  fedBalance: LabeledMetric;    // 美联储资产负债表（万亿$）🇺🇸
  
  // 维度5: 市场情绪（5个：🇨🇳中国/🇺🇸美国）
  vix: LabeledMetric;           // VIX指数 🇺🇸
  margin: LabeledMetric;        // 融资余额（亿）🇨🇳
  turnover: LabeledMetric;      // 两市成交额（亿）🇨🇳
  fundPosition: LabeledMetric;  // 机构仓位 % 🇺🇸
  etfFlow: LabeledMetric;       // ETF申赎（亿）🇨🇳
  
  // 维度6: 技术（10个：🇺🇸美国/🇨🇳中国） - 保持原有不变
  // AI: 研发投入占比% + 发明专利数 + 新产品项目数
  aiRdRatio: TechMetric;       // 研发投入占比%
  aiPatentCount: TechMetric;   // 发明专利数
  aiNewProductCount: TechMetric; // 新产品项目数
  
  // 新能源: 研发人员占比% + 营收增速% + 新产品收入占比%
  neRdPersonnelRatio: TechMetric;  // 研发人员占比%
  neRevenueGrowth: TechMetric;     // 营收增速%
  neNewProductRatio: TechMetric;   // 新产品收入占比%
  
  // 半导体: 资本开支增速% + 产能利用率% + 国产替代率%
  semCapexGrowth: TechMetric;      // 资本开支增速%
  semCapacityUtilization: TechMetric; // 产能利用率%
  semDomesticReplacement: TechMetric; // 国产替代率%
  
  rdInvestment: LabeledMetric; // 研发投入增速 %
  
  // 维度7: 企业微观（2个：🇨🇳中国）
  profitGrowth: LabeledMetric;  // A股盈利增速 %
  inventoryCycle: LabeledMetric;
  
  // 维度8: 供应链（4个：🌐全球）
  bdi: LabeledMetric;
  export: LabeledMetric;
  industryTransfer: LabeledMetric;
  keyMinerals: LabeledMetric;
  
  // 维度9: 人口（3个：🇨🇳中国）
  aging: LabeledMetric;
  birthRate: LabeledMetric;
  leverageRate: LabeledMetric;
  
  // 维度10: 风险（4个：🌐全球）
  oil: LabeledMetric;
  foodIndex: LabeledMetric;
  esgRegulation: LabeledMetric;
  blackSwan: LabeledMetric;
}

// 默认模拟数据（45个指标带国家标签）
export const defaultData: MetricData = {
  // 维度1: 宏观经济（11个：🇨🇳中国/🇺🇸美国）
  pmi: { value: "NA", country: '🇨🇳' },
  cpi: { value: "NA", country: '🇨🇳' },
  ppi: { value: "NA", country: '🇨🇳' },
  corePCE: { value: 2.8, country: '🇺🇸' },
  interest: { value: 3.45, country: '🇨🇳' },
  gdp: { value: "NA", country: '🇨🇳' },
  unemployment: { value: 5.3, country: '🇨🇳' },  // 失业率 %
  nonfarm: { value: 25, country: '🇺🇸' },
  m2: { value: "NA", country: '🇨🇳' },
  socialFinance: { value: 9.2, country: '🇨🇳' },
  
  // 维度2: 地缘政治（4个：🌐全球）
  epu: { value: 125, country: '🌐' },
  riskLevel: { value: 'low', country: '🌐' },
  regionalConflict: { value: '无', country: '🌐' },
  tariffPolicy: { value: '稳定', country: '🌐' },
  
  // 维度3: 生产生活（3个：🇨🇳中国）
  electricity: { value: 5.2, country: '🇨🇳' },
  retail: { value: 3.1, country: '🇨🇳' },
  property: { value: -8.5, country: '🇨🇳' },
  
  // 维度4: 流动性（6个：混合）
  northbound: { value: "NA", country: '🇨🇳' },
  southbound: { value: 8.3, country: '🇨🇳' },
  dollarIndex: { value: "NA", country: '🌐' },
  cny: { value: 7.28, country: '🇨🇳' },
  us10y: { value: 4.15, country: '🇺🇸' },
  fedBalance: { value: 7.2, country: '🇺🇸' },
  
  // 维度5: 市场情绪（5个：🇨🇳中国/🇺🇸美国）
  vix: { value: "NA", country: '🇺🇸' },
  margin: { value: 15200, country: '🇨🇳' },
  turnover: { value: 8200, country: '🇨🇳' },
  fundPosition: { value: 65, country: '🇺🇸' },
  etfFlow: { value: 5.2, country: '🇨🇳' },
  
  // 维度6: 技术（10个：🇺🇸美国/🇨🇳中国） - 保持原有不变
  // AI: 研发投入占比% + 发明专利数 + 新产品项目数 🇺🇸
  aiRdRatio: { value: "NA", country: '🇺🇸' },
  aiPatentCount: { value: "NA", country: '🇺🇸' },
  aiNewProductCount: { value: "NA", country: '🇺🇸' },
  
  // 新能源: 研发人员占比% + 营收增速% + 新产品收入占比% 🇨🇳
  neRdPersonnelRatio: { value: "NA", country: '🇨🇳' },
  neRevenueGrowth: { value: "NA", country: '🇨🇳' },
  neNewProductRatio: { value: "NA", country: '🇨🇳' },
  
  // 半导体: 资本开支增速% + 产能利用率% + 国产替代率% 🇺🇸
  semCapexGrowth: { value: "NA", country: '🇺🇸' },
  semCapacityUtilization: { value: "NA", country: '🇺🇸' },
  semDomesticReplacement: { value: "NA", country: '🇺🇸' },
  
  rdInvestment: { value: 12.5, country: '🇨🇳' },
  
  // 维度7: 企业微观（2个：🇨🇳中国）
  profitGrowth: { value: 8, country: '🇨🇳' },
  inventoryCycle: { value: '去库存', country: '🇨🇳' },
  
  // 维度8: 供应链（4个：🌐全球）
  bdi: { value: 1850, country: '🌐' },
  export: { value: 5.2, country: '🌐' },
  industryTransfer: { value: '稳定', country: '🌐' },
  keyMinerals: { value: '充足', country: '🌐' },
  
  // 维度9: 人口（3个：🇨🇳中国）
  aging: { value: '加速', country: '🇨🇳' },
  birthRate: { value: 6.8, country: '🇨🇳' },
  leverageRate: { value: 62.5, country: '🇨🇳' },
  
  // 维度10: 风险（4个：🌐全球）
  oil: { value: "NA", country: '🌐' },
  foodIndex: { value: 105, country: '🌐' },
  esgRegulation: { value: '稳定', country: '🌐' },
  blackSwan: { value: '无', country: '🌐' },
};

// 预警状态计算
export type AlertStatus = 'green' | 'yellow' | 'orange' | 'red';

// 辅助函数：获取LabeledMetric的数值
const getNumValue = (metric: { value: number | string | "NA" }): number => {
  const v = metric.value;
  return typeof v === 'number' ? v : 0;
};

export function calculateAlertStatus(data: MetricData): AlertStatus {
  const vixVal = getNumValue(data.vix);
  const pmiVal = getNumValue(data.pmi);
  const propertyVal = getNumValue(data.property);
  const northboundVal = getNumValue(data.northbound);
  const epuVal = getNumValue(data.epu);
  const retailVal = getNumValue(data.retail);
  
  // 红色预警条件
  if (vixVal > 30 || propertyVal < -15) return 'red';
  
  // 橙色预警条件
  if (pmiVal < 48 || pmiVal > 52 || northboundVal < -50) return 'orange';
  
  // 黄色预警条件
  if (vixVal > 25 || epuVal > 200 || retailVal < 0) return 'yellow';
  
  // 绿色正常
  return 'green';
}

// 获取状态颜色
export function getStatusColor(status: AlertStatus): string {
  switch (status) {
    case 'red': return '#EF4444';
    case 'orange': return '#F59E0B';
    case 'yellow': return '#F59E0B';
    case 'green': return '#10B981';
  }
}