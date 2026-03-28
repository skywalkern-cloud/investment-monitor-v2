// 投资监控仪表盘 - 数据层
// 龙六负责

export interface MetricData {
  // 维度1: 宏观经济
  pmi: number;           // 中国PMI
  cpi: number;           // 中国CPI %
  ppi: number;          // PPI工业品价格指数
  corePCE: number;       // 核心PCE美国通胀 %
  interest: number;      // LPR利率 %
  gdp: number;           // GDP增速 %
  unemployment: number;  // 失业率 %
  nonfarm: number;      // 非农就业（万人）
  m2: number;           // M2增速 %
  socialFinance: number; // 社融增速 %
  
  // 维度2: 地缘政治
  epu: number;
  riskLevel: 'low' | 'medium' | 'high';
  regionalConflict: '无' | '局部' | '全面';
  tariffPolicy: '稳定' | '紧张' | '对抗';
  
  // 维度3: 生产生活
  electricity: number;  // 工业用电量同比 %
  retail: number;       // 社会零售同比 %
  property: number;      // 房地产销售同比 %
  
  // 维度4: 流动性
  northbound: number;    // 北向资金（亿）
  southbound: number;    // 南向资金（亿）
  dollarIndex: number;    // 美元指数
  cny: number;           // 离岸人民币
  us10y: number;         // 10年美债收益率 %
  fedBalance: number;    // 美联储资产负债表（万亿$）
  
  // 维度5: 市场情绪
  vix: number;           // VIX指数
  margin: number;        // 融资余额（亿）
  turnover: number;      // 两市成交额（亿）
  fundPosition: number;  // 机构仓位 %
  etfFlow: number;       // ETF申赎（亿）
  
  // 维度6: 技术
  ai: '高速发展' | '稳健' | '震荡';
  newEnergy: '高景气' | '复苏' | '低谷';
  semiconductor: '复苏' | '稳健' | '衰退';
  rdInvestment: number; // 研发投入增速 %
  
  // 维度7: 企业微观
  profitGrowth: number;  // A股盈利增速 %
  inventoryCycle: '去库存' | '筑底' | '补库存';
  
  // 维度8: 供应链
  bdi: number;
  export: number;
  industryTransfer: '稳定' | '加速' | '回流';
  keyMinerals: '充足' | '紧张' | '危机';
  
  // 维度9: 人口
  aging: '加速' | '平稳' | '放缓';
  birthRate: number;
  leverageRate: number;
  
  // 维度10: 风险
  oil: number;
  foodIndex: number;
  esgRegulation: '稳定' | '加强' | '严格';
  blackSwan: '无' | '关注' | '发生';
}

// 默认模拟数据
export const defaultData: MetricData = {
  // 维度1: 宏观经济
  pmi: NA, NA, 50.8, 50.8, 50.8, 50.8, 50.8, 50.8,
  cpi: NA, NA, 2.1, 2.1, 2.1, 2.1, 2.1, 2.1,
  ppi: NA, NA, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2,
  corePCE: 2.8,
  interest: 3.45,
  gdp: NA, NA, 5.2, 5.2, 5.2, 5.2, 5.2, 5.2,
  unemployment: 5.3,
  nonfarm: 25,
  m2: NA, NA, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8,
  socialFinance: 9.2,
  
  // 维度2: 地缘政治
  epu: 125,
  riskLevel: 'low',
  regionalConflict: '无',
  tariffPolicy: '稳定',
  
  // 维度3: 生产生活
  electricity: 5.2,
  retail: 3.1,
  property: -8.5,
  
  // 维度4: 流动性
  northbound: NA, NA, 12.5, 12.5, 12.5, 12.5, 12.5, 12.5,
  southbound: 8.3,
  dollarIndex: NA, NA, 103.2, 103.2, 103.2, 103.2, 103.2, 103.2,
  cny: 7.28,
  us10y: 4.15,
  fedBalance: 7.2,
  
  // 维度5: 市场情绪
  vix: NA, NA, 18.5, 18.5, 18.5, 18.5, 18.5, 18.5,
  margin: 15200,
  turnover: 8200,
  fundPosition: 65,
  etfFlow: 5.2,
  
  // 维度6: 技术
  ai: '高速发展',
  newEnergy: '高景气',
  semiconductor: '复苏',
  rdInvestment: 12.5,
  
  // 维度7: 企业
  profitGrowth: 8,
  inventoryCycle: '去库存',
  
  // 维度8: 供应链
  bdi: 1850,
  export: 5.2,
  industryTransfer: '稳定',
  keyMinerals: '充足',
  
  // 维度9: 人口
  aging: '加速',
  birthRate: 6.8,
  leverageRate: 62.5,
  
  // 维度10: 风险
  oil: 740.8, 740.8, 740.8, 740.8, 78, 78, 78, 78,
  foodIndex: 105,
  esgRegulation: '稳定',
  blackSwan: '无',
};

// 预警状态计算
export type AlertStatus = 'green' | 'yellow' | 'orange' | 'red';

export function calculateAlertStatus(data: MetricData): AlertStatus {
  // 红色预警条件
  if (data.vix > 30 || data.property < -15) return 'red';
  
  // 橙色预警条件
  if (data.pmi < 48 || data.pmi > 52 || data.northbound < -50) return 'orange';
  
  // 黄色预警条件
  if (data.vix > 25 || data.epu > 200 || data.retail < 0) return 'yellow';
  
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