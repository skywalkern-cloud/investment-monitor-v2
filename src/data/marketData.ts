// 投资监控仪表盘 - 数据层
// 龙六负责

export interface MetricData {
  // 维度1: 宏观经济
  pmi: number;           // 中国PMI
  cpi: number;           // 中国CPI %
  interest: number;      // LPR利率 %
  
  // 维度2: 地缘政治
  epu: number;           // 全球EPU指数
  riskLevel: 'low' | 'medium' | 'high';
  
  // 维度3: 生产生活
  electricity: number;  // 工业用电量同比 %
  retail: number;       // 社会零售同比 %
  property: number;      // 房地产销售同比 %
  
  // 维度4: 流动性
  northbound: number;    // 北向资金（亿）
  dollarIndex: number;    // 美元指数
  cny: number;           // 离岸人民币
  us10y: number;         // 10年美债收益率 %
  
  // 维度5: 情绪
  vix: number;           // VIX指数
  margin: number;        // 融资余额（亿）
  turnover: number;      // 两市成交额（亿）
  
  // 维度6: 技术
  ai: '高速发展' | '稳健' | '震荡';
  newEnergy: '高景气' | '复苏' | '低谷';
  semiconductor: ' ' | '复苏' | '衰退';
  
  // 维度7: 企业
  profitGrowth: number;  // A股盈利增速 %
  inventoryCycle: '去库存' | '筑底' | '补库存';
  
  // 维度8: 供应链
  bdi: number;           // 波罗的海指数
  export: number;        // 中国出口同比 %
  
  // 维度9: 人口
  aging: '加速' | '平稳' | '放缓';
  
  // 维度10: 风险
  oil: number;           // 原油价格 $
  foodIndex: number;     // 粮食价格指数
}

// 默认模拟数据
export const defaultData: MetricData = {
  // 维度1: 宏观经济
  pmi: 50.8,
  cpi: 2.1,
  interest: 3.45,
  
  // 维度2: 地缘政治
  epu: 125,
  riskLevel: 'low',
  
  // 维度3: 生产生活
  electricity: 5.2,
  retail: 3.1,
  property: -8.5,
  
  // 维度4: 流动性
  northbound: 12.5,
  dollarIndex: 103.2,
  cny: 7.28,
  us10y: 4.15,
  
  // 维度5: 情绪
  vix: 18.5,
  margin: 15200,
  turnover: 8200,
  
  // 维度6: 技术
  ai: '高速发展',
  newEnergy: '高景气',
  semiconductor: '复苏',
  
  // 维度7: 企业
  profitGrowth: 8,
  inventoryCycle: '去库存',
  
  // 维度8: 供应链
  bdi: 1850,
  export: 5.2,
  
  // 维度9: 人口
  aging: '加速',
  
  // 维度10: 风险
  oil: 78,
  foodIndex: 105,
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