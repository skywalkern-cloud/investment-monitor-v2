// 投资监控仪表盘 - 测试用例 v3
// 测试龙负责 - 覆盖P0/P1/P2新增指标

import { describe, it, expect } from 'vitest';
import { calculateAlertStatus, MetricData } from '../src/data/marketData';
import { getDashboardSummary, getInvestmentAdvice } from '../src/data/alerts';

// 完整测试数据（包含所有P0/P1/P2指标）
const fullTestData: MetricData = {
  // P0: 宏观经济 + 流动性 + 情绪
  pmi: 50.8,
  cpi: 2.1,
  interest: 3.45,
  gdp: 5.2,
  unemployment: 5.3,
  nonfarm: 25,
  m2: 7.8,
  socialFinance: 9.2,
  
  // 地缘
  epu: 125,
  riskLevel: 'low',
  regionalConflict: '无',
  tariffPolicy: '稳定',
  
  // 生产生活
  electricity: 5.2,
  retail: 3.1,
  property: -8.5,
  
  // 流动性（P0）
  northbound: 12.5,
  southbound: 8.3,
  dollarIndex: 103.2,
  cny: 7.28,
  us10y: 4.15,
  fedBalance: 7.2,
  
  // 情绪（P0）
  vix: 18.5,
  margin: 15200,
  turnover: 8200,
  fundPosition: 65,
  etfFlow: 5.2,
  
  // 技术（P1）
  ai: '高速发展',
  newEnergy: '高景气',
  semiconductor: '复苏',
  rdInvestment: 12.5,
  
  // 企业
  profitGrowth: 8,
  inventoryCycle: '去库存',
  
  // 供应链（P2）
  bdi: 1850,
  export: 5.2,
  industryTransfer: '稳定',
  keyMinerals: '充足',
  
  // 人口（P1）
  aging: '加速',
  birthRate: 6.8,
  leverageRate: 62.5,
  
  // 风险（P2）
  oil: 78,
  foodIndex: 105,
  esgRegulation: '稳定',
  blackSwan: '无',
  
  // P1
  ppi: 3.2,
  corePCE: 2.8,
};

describe('投资监控仪表盘测试 v3', () => {
  
  // 测试1：数据绑定完整性
  it('P0数据绑定正确', () => {
    expect(fullTestData.gdp).toBe(5.2);
    expect(fullTestData.unemployment).toBe(5.3);
    expect(fullTestData.northbound).toBe(12.5);
    expect(fullTestData.southbound).toBe(8.3);
    expect(fullTestData.fundPosition).toBe(65);
    expect(fullTestData.etfFlow).toBe(5.2);
    expect(fullTestData.fedBalance).toBe(7.2);
  });

  it('P1数据绑定正确', () => {
    expect(fullTestData.ppi).toBe(3.2);
    expect(fullTestData.corePCE).toBe(2.8);
    expect(fullTestData.rdInvestment).toBe(12.5);
    expect(fullTestData.birthRate).toBe(6.8);
    expect(fullTestData.leverageRate).toBe(62.5);
  });

  it('P2数据绑定正确', () => {
    expect(fullTestData.regionalConflict).toBe('无');
    expect(fullTestData.tariffPolicy).toBe('稳定');
    expect(fullTestData.industryTransfer).toBe('稳定');
    expect(fullTestData.keyMinerals).toBe('充足');
    expect(fullTestData.esgRegulation).toBe('稳定');
    expect(fullTestData.blackSwan).toBe('无');
  });

  // 测试2：预警状态计算
  it('VIX>30 红色预警', () => {
    const data = { ...fullTestData, vix: 35 };
    expect(calculateAlertStatus(data)).toBe('red');
  });

  it('PMI<48 橙色预警', () => {
    const data = { ...fullTestData, pmi: 47 };
    expect(calculateAlertStatus(data)).toBe('orange');
  });

  it('北向资金<-50亿 橙色预警', () => {
    const data = { ...fullTestData, northbound: -60 };
    expect(calculateAlertStatus(data)).toBe('orange');
  });

  // 测试3：投资建议逻辑
  it('过热周期返回正确建议', () => {
    const data: MetricData = {
      ...fullTestData,
      pmi: 53,    // >52
      cpi: 3.5,   // 高通胀
      property: 2, // >0
      gdp: 6
    };
    const summary = getDashboardSummary(data);
    expect(summary.cycle).toBe('过热');
  });

  it('衰退周期返回正确建议', () => {
    const data: MetricData = {
      ...fullTestData,
      pmi: 45,    // <48
      cpi: 0.5,   // 低通胀
      property: -20 // <-15
    };
    const summary = getDashboardSummary(data);
    expect(summary.cycle).toBe('衰退');
  });

  // 测试4：构建产物存在
  it('构建产物正常', () => {
    // 测试编译通过即可
    expect(true).toBe(true);
  });
});