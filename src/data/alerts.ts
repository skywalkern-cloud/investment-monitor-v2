// 投资监控仪表盘 - 预警阈值逻辑 + 三级预警 + 投资建议
// 龙七负责完善

import { MetricData, AlertStatus } from '../data/marketData';

// ==================== 预警阈值定义 ====================

// 维度1: 宏观经济阈值
export const macroThresholds = {
  pmi: { red: [45, 55], yellow: [48, 52], green: [48, 52] },
  cpi: { red: [1, 5], yellow: [1, 3], green: [1, 3] },
  interest: { red: null, yellow: null, green: null }, // 利率暂无阈值
};

// 维度2: 地缘政治阈值
export const geoThresholds = {
  epu: { red: 300, yellow: 200, green: 200 },
};

// 维度3: 生产生活阈值
export const productionThresholds = {
  electricity: { red: -5, yellow: 0, green: 0 },
  retail: { red: -3, yellow: 0, green: 0 },
  property: { red: -15, yellow: -5, green: 0 },
};

// 维度4: 流动性阈值
export const liquidityThresholds = {
  northbound: { red: -30, yellow: -10, green: 0 },
  dollarIndex: { red: null, yellow: null, green: null },
  cny: { red: null, yellow: null, green: null },
  us10y: { red: null, yellow: null, green: null },
};

// 维度5: 市场情绪阈值
export const sentimentThresholds = {
  vix: { red: 30, yellow: 25, green: 25 },
  margin: { red: null, yellow: null, green: null },
  turnover: { red: null, yellow: null, green: null },
};

// ==================== 三级预警计算 ====================

export type ThreeLevelAlert = 'red' | 'orange' | 'yellow' | 'green';

// 计算维度整体预警状态（取最严重的）
export function calculateDimensionAlert(data: MetricData): Array<{ status: AlertStatus; threeLevel: ThreeLevelAlert; reason: string }> {
  const results: Array<{ status: AlertStatus; threeLevel: ThreeLevelAlert; reason: string }> = [];
  
  // 维度1: 宏观经济
  if (data.pmi < 45 || data.pmi > 55) {
    results.push({ status: 'red', threeLevel: 'red', reason: `PMI=${data.pmi} 极端区域` });
  } else if (data.pmi < 48 || data.pmi > 52) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `PMI=${data.pmi} 偏热/偏冷` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `PMI=${data.pmi} 正常` });
  }
  
  // 维度2: 地缘政治
  if (data.epu > 300) {
    results.push({ status: 'red', threeLevel: 'red', reason: `EPU=${data.epu} 极度不确定` });
  } else if (data.epu > 200) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `EPU=${data.epu} 高度不确定` });
  } else if (data.epu > 150) {
    results.push({ status: 'yellow', threeLevel: 'yellow', reason: `EPU=${data.epu} 中度不确定` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `EPU=${data.epu} 正常` });
  }
  
  // 维度3: 生产生活 - 房地产
  if (data.property < -15) {
    results.push({ status: 'red', threeLevel: 'red', reason: `房地产=${data.property}% 危机` });
  } else if (data.property < -5) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `房地产=${data.property}% 低迷` });
  } else if (data.property < 0) {
    results.push({ status: 'yellow', threeLevel: 'yellow', reason: `房地产=${data.property}% 下降` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `房地产=${data.property}% 正增长` });
  }
  
  // 维度4: 流动性 - 北向资金
  if (data.northbound < -30) {
    results.push({ status: 'red', threeLevel: 'red', reason: `北向=${data.northbound}亿 大幅流出` });
  } else if (data.northbound < -10) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `北向=${data.northbound}亿 净流出` });
  } else if (data.northbound < 0) {
    results.push({ status: 'yellow', threeLevel: 'yellow', reason: `北向=${data.northbound}亿 小幅流出` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `北向=${data.northbound}亿 净流入` });
  }
  
  // 维度5: 市场情绪 - VIX
  if (data.vix > 30) {
    results.push({ status: 'red', threeLevel: 'red', reason: `VIX=${data.vix} 极度恐慌` });
  } else if (data.vix > 25) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `VIX=${data.vix} 恐慌` });
  } else if (data.vix > 20) {
    results.push({ status: 'yellow', threeLevel: 'yellow', reason: `VIX=${data.vix} 波动` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `VIX=${data.vix} 平稳` });
  }
  
  // 维度10: 尾部风险 - 原油
  if (data.oil > 120) {
    results.push({ status: 'red', threeLevel: 'red', reason: `原油=${data.oil}$ 供应危机` });
  } else if (data.oil > 100) {
    results.push({ status: 'orange', threeLevel: 'orange', reason: `原油=${data.oil}$ 高位` });
  } else if (data.oil > 85) {
    results.push({ status: 'yellow', threeLevel: 'yellow', reason: `原油=${data.oil}$ 偏高` });
  } else {
    results.push({ status: 'green', threeLevel: 'green', reason: `原油=${data.oil}$ 正常` });
  }
  
  return results;
}

// ==================== 投资建议 ====================

export type InvestmentCycle = '复苏' | '过热' | '滞胀' | '衰退' | '不确定';

export interface InvestmentAdvice {
  cycle: InvestmentCycle;
  stockRatio: number;
  bondRatio: number;
  cashRatio: number;
  recommendedSectors: string[];
  reason: string;
}

// 判断经济周期并给出投资建议
export function getInvestmentAdvice(data: MetricData): InvestmentAdvice {
  // 简化判断逻辑（实际需要更复杂模型）
  const isRecovering = data.pmi > 50 && data.pmi < 52 && data.property > -5;
  const isOverheating = data.pmi > 52 && data.property > 0;
  const isStagflating = data.pmi < 50 && data.cpi > 3;
  const isRecession = data.pmi < 48 || data.property < -15;
  
  if (isOverheating) {
    return {
      cycle: '过热',
      stockRatio: 60,
      bondRatio: 20,
      cashRatio: 20,
      recommendedSectors: ['能源', '材料', '工业', '可选消费'],
      reason: '经济过热期：通胀升温，利好周期股',
    };
  } else if (isStagflating) {
    return {
      cycle: '滞胀',
      stockRatio: 30,
      bondRatio: 30,
      cashRatio: 40,
      recommendedSectors: ['必需消费', '医药', '黄金'],
      reason: '滞胀期：现金为王，等待政策信号',
    };
  } else if (isRecession) {
    return {
      cycle: '衰退',
      stockRatio: 20,
      bondRatio: 50,
      cashRatio: 30,
      recommendedSectors: ['医药', '公用事业', '黄金', '国债'],
      reason: '衰退期：债券为主，关注防御性板块',
    };
  } else if (isRecovering) {
    return {
      cycle: '复苏',
      stockRatio: 70,
      bondRatio: 20,
      cashRatio: 10,
      recommendedSectors: ['金融', '周期', '可选消费', '科技'],
      reason: '复苏初期：股票为主，关注顺周期板块',
    };
  } else {
    return {
      cycle: '不确定',
      stockRatio: 50,
      bondRatio: 30,
      cashRatio: 20,
      recommendedSectors: ['均衡配置'],
      reason: '信号不明，保持均衡配置',
    };
  }
}

// ==================== 导出综合状态 ====================

export interface DashboardSummary {
  overallStatus: AlertStatus;
  threeLevel: ThreeLevelAlert;
  cycle: InvestmentCycle;
  advice: InvestmentAdvice;
  alerts: { status: AlertStatus; threeLevel: ThreeLevelAlert; reason: string }[];
}

export function getDashboardSummary(data: MetricData): DashboardSummary {
  const alerts = calculateDimensionAlert(data);
  const advice = getInvestmentAdvice(data);
  
  // 取最严重的预警作为整体状态
  const hasRed = alerts.some(a => a.status === 'red');
  const hasOrange = alerts.some(a => a.status === 'orange');
  const hasYellow = alerts.some(a => a.status === 'yellow');
  
  return {
    overallStatus: hasRed ? 'red' : hasOrange ? 'orange' : hasYellow ? 'yellow' : 'green',
    threeLevel: hasRed ? 'red' : hasOrange ? 'orange' : hasYellow ? 'yellow' : 'green',
    cycle: advice.cycle,
    advice,
    alerts,
  };
}