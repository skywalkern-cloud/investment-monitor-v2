// 投资监控仪表盘 - 数据层 v4
// 龙六负责 - 完整55指标体系2.0

// 国家标签类型
export type CountryTag = '🇨🇳' | '🇺🇸' | '🌐';

// 技术指标 - 带数值和国家标签
export interface TechMetric {
  value: number | "NA";
  country: CountryTag;
}

// 通用带国家标签的指标
export interface LabeledMetric {
  value: number | string | "NA";
  country: CountryTag;
}

// 完整55个指标数据结构
export interface MetricData {
  // 实时行情（A股指数）
  shanghai: LabeledMetric;      // 上证指数
  szindex: LabeledMetric;       // 深证成指
  chinese: LabeledMetric;       // 创业板指
  
  // 维度1: 宏观经济（11个）
  gdp: LabeledMetric;           // 1. GDP增速 % 🇨🇳
  pmi: LabeledMetric;           // 2. 制造业PMI 🇨🇳
  servicePmi: LabeledMetric;   // 3. 服务业PMI 🇨🇳
  cpi: LabeledMetric;           // 4. CPI同比 % 🇨🇳
  ppi: LabeledMetric;           // 5. PPI % 🇨🇳
  unemployment: LabeledMetric; // 6. 失业率 % 🇨🇳
  nonfarm: LabeledMetric;       // 7. 非农就业 万人 🇺🇸
  corePCE: LabeledMetric;       // 8. 核心PCE % 🇺🇸
  m2: LabeledMetric;           // 9. M2增速 % 🇨🇳
  socialFinance: LabeledMetric;// 10. 社融增速 % 🇨🇳
  interest: LabeledMetric;      // 11. LPR利率 % 🇨🇳
  
  // 维度2: 地缘政治（4个）
  epu: LabeledMetric;           // 12. EPU指数 🌐
  riskLevel: LabeledMetric;     // 13. 风险等级 🌐
  regionalConflict: LabeledMetric; // 14. 区域冲突 🌐
  tariffPolicy: LabeledMetric;  // 15. 关税动态 🌐
  
  // 维度3: 生产生活（3个）
  electricity: LabeledMetric;  // 16. 工业用电量 % 🇨🇳
  retail: LabeledMetric;       // 17. 社会零售 % 🇨🇳
  property: LabeledMetric;     // 18. 房地产销售 % 🇨🇳
  
  // 维度4: 流动性（6个）
  northbound: LabeledMetric;    // 19. 北向资金 亿 🇨🇳
  southbound: LabeledMetric;    // 20. 南向资金 亿 🇨🇳
  fedBalance: LabeledMetric;    // 21. 美联储资产负债表 万亿$ 🇺🇸
  dollarIndex: LabeledMetric;   // 22. 美元指数 🌐
  cny: LabeledMetric;          // 23. 离岸人民币 🇨🇳
  us10y: LabeledMetric;        // 24. 10年美债收益率 % 🇺🇸
  
  // 维度5: 情绪（5个）
  vix: LabeledMetric;          // 25. VIX恐慌指数 🇺🇸
  margin: LabeledMetric;       // 26. 融资余额 亿 🇨🇳
  turnover: LabeledMetric;     // 27. 两市成交额 亿 🇨🇳
  fundPosition: LabeledMetric; // 28. 机构仓位 % 🇨🇳
  etfFlow: LabeledMetric;     // 29. ETF申赎 亿 🇨🇳
  
  // 维度6: 技术创新（10个）
  aiRdRatio: LabeledMetric;     // 30. AI研发投入占比 % 🇨🇳
  aiPatentCount: LabeledMetric; // 31. AI发明专利数 件 🇨🇳
  aiNewProductCount: LabeledMetric; // 32. AI新产品项目数 个 🇨🇳
  neRevenueGrowth: LabeledMetric; // 33. 新能源营收增速 % 🇨🇳
  neRdPersonnelRatio: LabeledMetric; // 34. 新能源研发人员占比 % 🇨🇳
  neNewProductRatio: LabeledMetric; // 35. 新能源新产品收入占比 % 🇨🇳
  semCapexGrowth: LabeledMetric; // 36. 半导体资本开支增速 % 🇨🇳🇺🇸
  semCapacityUtilization: LabeledMetric; // 37. 半导体产能利用率 % 🌐
  semDomesticReplacement: LabeledMetric; // 38. 半导体国产替代率 % 🇨🇳
  rdInvestment: LabeledMetric;  // 39. 研发投入增速 % 🇨🇳
  
  // 维度7: 企业微观（2个）
  profitGrowth: LabeledMetric;  // 40. A股盈利增速 % 🇨🇳
  inventorySalesRatio: LabeledMetric; // 41. 库存销售比 🇨🇳
  
  // 维度8: 供应链（4个）
  bdi: LabeledMetric;           // 42. BDI指数 🌐
  export: LabeledMetric;       // 43. 中国出口 % 🇨🇳
  industryTransfer: LabeledMetric; // 44. 产业链转移 🌐
  keyMinerals: LabeledMetric;  // 45. 关键矿产 🌐
  
  // 维度9: 人口结构（3个）
  agingRate: LabeledMetric;     // 46. 老龄化率 🇨🇳
  birthRate: LabeledMetric;     // 47. 出生率 ‰ 🇨🇳
  leverageRate: LabeledMetric;  // 48. 居民杠杆率 % 🇨🇳
  
  // 维度10: 尾部风险（4个）
  oil: LabeledMetric;           // 49. 原油价格 $ 🌐
  foodIndex: LabeledMetric;     // 50. 粮食价格指数 🌐
  esgRegulation: LabeledMetric; // 51. ESG监管 🇨🇳🇺🇸
  blackSwan: LabeledMetric;     // 52. 黑天鹅事件 🌐
}

// 完整55指标默认数据
export const defaultData: MetricData = {
  // 实时行情（A股指数）
  shanghai: { value: "NA", country: '🇨🇳' },
  szindex: { value: "NA", country: '🇨🇳' },
  chinese: { value: "NA", country: '🇨🇳' },
  
  // 维度1: 宏观经济（11个）
  gdp: { value: 5.0, country: '🇨🇳' },
  pmi: { value: 50.6, country: '🇨🇳' },
  servicePmi: { value: 51.0, country: '🇨🇳' },
  cpi: { value: 0.8, country: '🇨🇳' },
  ppi: { value: -2.5, country: '🇨🇳' },
  unemployment: { value: 5.3, country: '🇨🇳' },
  nonfarm: { value: 25, country: '🇺🇸' },
  corePCE: { value: 2.8, country: '🇺🇸' },
  m2: { value: 7.2, country: '🇨🇳' },
  socialFinance: { value: 9.2, country: '🇨🇳' },
  interest: { value: 3.45, country: '🇨🇳' },
  
  // 维度2: 地缘政治（4个）
  epu: { value: 125, country: '🌐' },
  riskLevel: { value: '低', country: '🌐' },
  regionalConflict: { value: '无', country: '🌐' },
  tariffPolicy: { value: '稳定', country: '🌐' },
  
  // 维度3: 生产生活（3个）
  electricity: { value: 5.2, country: '🇨🇳' },
  retail: { value: 3.1, country: '🇨🇳' },
  property: { value: -8.5, country: '🇨🇳' },
  
  // 维度4: 流动性（6个）
  northbound: { value: 15.2, country: '🇨🇳' },
  southbound: { value: 8.3, country: '🇨🇳' },
  fedBalance: { value: 7.2, country: '🇺🇸' },
  dollarIndex: { value: 104.5, country: '🌐' },
  cny: { value: 7.28, country: '🇨🇳' },
  us10y: { value: 4.15, country: '🇺🇸' },
  
  // 维度5: 情绪（5个）
  vix: { value: 18.5, country: '🇺🇸' },
  margin: { value: 15200, country: '🇨🇳' },
  turnover: { value: 8200, country: '🇨🇳' },
  fundPosition: { value: 65, country: '🇨🇳' },
  etfFlow: { value: 5.2, country: '🇨🇳' },
  
  // 维度6: 技术创新（10个）
  aiRdRatio: { value: 8.5, country: '🇨🇳' },
  aiPatentCount: { value: 85000, country: '🇨🇳' },
  aiNewProductCount: { value: 120, country: '🇨🇳' },
  neRevenueGrowth: { value: 18.5, country: '🇨🇳' },
  neRdPersonnelRatio: { value: 15.2, country: '🇨🇳' },
  neNewProductRatio: { value: 35.8, country: '🇨🇳' },
  semCapexGrowth: { value: 12.5, country: '🇨🇳' },
  semCapacityUtilization: { value: 78, country: '🌐' },
  semDomesticReplacement: { value: 28.5, country: '🇨🇳' },
  rdInvestment: { value: 12.5, country: '🇨🇳' },
  
  // 维度7: 企业微观（2个）
  profitGrowth: { value: 8, country: '🇨🇳' },
  inventorySalesRatio: { value: 1.2, country: '🇨🇳' },
  
  // 维度8: 供应链（4个）
  bdi: { value: 1850, country: '🌐' },
  export: { value: 5.2, country: '🇨🇳' },
  industryTransfer: { value: '稳定', country: '🌐' },
  keyMinerals: { value: '充足', country: '🌐' },
  
  // 维度9: 人口结构（3个）
  agingRate: { value: '加速', country: '🇨🇳' },
  birthRate: { value: 6.8, country: '🇨🇳' },
  leverageRate: { value: 62.5, country: '🇨🇳' },
  
  // 维度10: 尾部风险（4个）
  oil: { value: 78.5, country: '🌐' },
  foodIndex: { value: 105, country: '🌐' },
  esgRegulation: { value: '稳定', country: '🌐' },
  blackSwan: { value: '无', country: '🌐' },
};

// 预警状态类型
export type AlertStatus = 'green' | 'yellow' | 'orange' | 'red';

// 辅助函数：获取LabeledMetric的数值
const getNumValue = (metric: { value: number | string | "NA" }): number => {
  const v = metric.value;
  return typeof v === 'number' ? v : 0;
};

// 根据文档计算综合预警状态
export function calculateAlertStatus(data: MetricData): AlertStatus {
  const vixVal = getNumValue(data.vix);
  const pmiVal = getNumValue(data.pmi);
  const servicePmiVal = getNumValue(data.servicePmi);
  const propertyVal = getNumValue(data.property);
  const northboundVal = getNumValue(data.northbound);
  const epuVal = getNumValue(data.epu);
  const retailVal = getNumValue(data.retail);
  const unemploymentVal = getNumValue(data.unemployment);
  const oilVal = getNumValue(data.oil);
  const profitVal = getNumValue(data.profitGrowth);
  const leverageVal = getNumValue(data.leverageRate);
  const corePCEVal = getNumValue(data.corePCE);
  
  // 红色预警条件（紧急）
  // 文档: VIX > 30, 房地产销售 < -15%, 战争爆发, 大盘涨跌 > ±3%
  if (vixVal > 30 || propertyVal < -15) return 'red';
  
  // 橙色预警条件（重要）
  // 文档: PMI < 48 或 > 52, 北向资金流出 > 50亿, 失业率 > 6%, 原油 > 120$
  if (pmiVal < 48 || pmiVal > 52 || servicePmiVal < 48 || servicePmiVal > 52 || 
      northboundVal < -50 || unemploymentVal > 6 || oilVal > 120 || corePCEVal > 4 ||
      profitVal < 0) return 'orange';
  
  // 黄色预警条件（关注）
  // 文档: VIX > 25, EPU > 200, 零售 < 0%, 居民杠杆率 > 70%
  if (vixVal > 25 || epuVal > 200 || retailVal < 0 || leverageVal > 70) return 'yellow';
  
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

// 各维度独立预警状态计算
export function getDimensionStatus(data: MetricData, dimension: string): AlertStatus {
  const getNum = (metric: { value: number | string | "NA" }): number => {
    const v = metric.value;
    return typeof v === 'number' ? v : 0;
  };
  
  switch (dimension) {
    case 'market':
      // 实时行情 - 始终绿色
      return 'green';
    case 'macro':
      // 宏观经济: PMI < 48 或 > 52 警告, CPI > 5% 高通胀, 失业率 > 6%
      const pmiVal = getNum(data.pmi);
      const servicePmiVal = getNum(data.servicePmi);
      const cpiVal = getNum(data.cpi);
      const unemploymentVal = getNum(data.unemployment);
      const corePCEVal = getNum(data.corePCE);
      
      if (pmiVal < 45 || pmiVal > 55 || servicePmiVal < 45 || servicePmiVal > 55) return 'red';
      if (pmiVal < 48 || pmiVal > 52 || servicePmiVal < 48 || servicePmiVal > 52) return 'orange';
      if (cpiVal > 5 || corePCEVal > 4) return 'orange';
      if (unemploymentVal > 6) return 'orange';
      if (cpiVal > 3 || unemploymentVal > 5.5) return 'yellow';
      return 'green';
    
    case 'geo':
      // 地缘政治: EPU > 200 警告, 风险等级高
      const epuVal = getNum(data.epu);
      if (epuVal > 300) return 'red';
      if (epuVal > 200) return 'orange';
      if (epuVal > 150) return 'yellow';
      return data.riskLevel.value === '低' ? 'green' : 'yellow';
    
    case 'production':
      // 生产生活: 房地产销售 < -15 危险, 工业用电 < -5%, 零售 < -3%
      const propVal = getNum(data.property);
      const elecVal = getNum(data.electricity);
      const retailVal = getNum(data.retail);
      
      if (propVal < -15) return 'red';
      if (elecVal < -5) return 'orange';
      if (retailVal < -3) return 'orange';
      if (propVal < -10) return 'orange';
      if (propVal < 0 || retailVal < 0) return 'yellow';
      return 'green';
    
    case 'liquidity':
      // 流动性: 北向资金大幅流出警告, 美元指数 > 110
      const nbVal = getNum(data.northbound);
      const dollarVal = getNum(data.dollarIndex);
      const cnyVal = getNum(data.cny);
      const us10yVal = getNum(data.us10y);
      
      if (nbVal < -30) return 'red';
      if (nbVal < -10) return 'orange';
      if (dollarVal > 110 || cnyVal > 7.5 || us10yVal > 5) return 'orange';
      if (nbVal < 0 || dollarVal > 105) return 'yellow';
      return 'green';
    
    case 'sentiment':
      // 市场情绪: VIX > 25 警告, 成交额 < 5000亿
      const vixVal = getNum(data.vix);
      const turnoverVal = getNum(data.turnover);
      
      if (vixVal > 30) return 'red';
      if (vixVal > 25) return 'orange';
      if (turnoverVal < 5000) return 'yellow';
      if (vixVal > 20) return 'yellow';
      return 'green';
    
    case 'tech':
      return 'green'; // 技术创新暂无硬性预警
    
    case 'corporate':
      // 企业微观: 盈利负增长警告, 库存销售比 > 1.5
      const profitVal = getNum(data.profitGrowth);
      const invRatioVal = getNum(data.inventorySalesRatio);
      
      if (profitVal < -10) return 'red';
      if (profitVal < 0) return 'orange';
      if (invRatioVal > 1.5) return 'orange';
      if (invRatioVal > 1.2) return 'yellow';
      return 'green';
    
    case 'supply':
      // 供应链: BDI < 1000, 出口 < 0
      const bdiVal = getNum(data.bdi);
      const exportVal = getNum(data.export);
      
      if (bdiVal < 500) return 'red';
      if (bdiVal < 1000) return 'orange';
      if (exportVal < 0) return 'orange';
      if (exportVal < 3) return 'yellow';
      return 'green';
    
    case 'population':
      // 人口: 老龄化加速, 出生率 < 5‰, 杠杆率 > 70%
      const leverageVal = getNum(data.leverageRate);
      const birthVal = getNum(data.birthRate);
      
      if (leverageVal > 70) return 'orange';
      if (birthVal < 5) return 'orange';
      if (leverageVal > 65) return 'yellow';
      return data.agingRate.value === '加速' ? 'yellow' : 'green';
    
    case 'tail':
      // 尾部风险: 原油 > 120 危险, 粮食 > 120
      const oilVal = getNum(data.oil);
      const foodVal = getNum(data.foodIndex);
      
      if (oilVal > 120) return 'red';
      if (oilVal > 100) return 'orange';
      if (foodVal > 120) return 'orange';
      if (oilVal > 85) return 'yellow';
      return 'green';
    
    default:
      return 'green';
  }
}
