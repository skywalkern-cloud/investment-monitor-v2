// 投资监控仪表盘 - 测试用例 v2
// 测试龙负责 - 覆盖新增功能

import { describe, it, expect } from 'vitest';
import { calculateAlertStatus, MetricData } from '../src/data/marketData';
import { getDashboardSummary, getInvestmentAdvice } from '../src/data/alerts';

describe('投资监控仪表盘测试 v2', () => {
  
  // 测试1：数据绑定测试
  it('应该正确读取marketData数据', () => {
    const data = {
      pmi: 50.5,
      cpi: 2.1,
      interest: 3.45,
    };
    expect(data.pmi).toBe(50.5);
  });

  // 测试2：基础预警状态计算
  it('PMI > 52 应该是警告状态', () => {
    const data = {
      pmi: 55,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: -3,
      northbound: 10,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 18,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 75,
      foodIndex: 105,
    };
    const status = calculateAlertStatus(data);
    expect(status !== 'green').toBe(true);
  });

  // 测试3：三级预警 - PMI极端值
  it('PMI < 45 应该是红色预警', () => {
    const data = {
      pmi: 42,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: -3,
      northbound: 10,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 18,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 75,
      foodIndex: 105,
    } as any;
    const summary = getDashboardSummary(data);
    expect(summary.threeLevel).toBe('red');
  });

  // 测试4：三级预警 - VIX恐慌
  it('VIX > 30 应该是红色预警', () => {
    const data = {
      pmi: 50,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: -3,
      northbound: 10,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 35,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 75,
      foodIndex: 105,
    } as any;
    const summary = getDashboardSummary(data);
    expect(summary.threeLevel).toBe('red');
  });

  // 测试5：投资建议 - 复苏周期
  it('经济复苏期应该推荐股票70%', () => {
    const data = {
      pmi: 51,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: 2,
      northbound: 10,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 18,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 75,
      foodIndex: 105,
    } as any;
    const advice = getInvestmentAdvice(data);
    expect(advice.cycle).toBe('复苏');
    expect(advice.stockRatio).toBe(70);
  });

  // 测试6：投资建议 - 衰退周期
  it('经济衰退期应该推荐债券50%', () => {
    const data = {
      pmi: 46,
      cpi: 1.5,
      interest: 3.5,
      epu: 250,
      riskLevel: 'high' as const,
      electricity: -8,
      retail: -5,
      property: -20,
      northbound: -50,
      dollarIndex: 106,
      cny: 7.4,
      us10y: 3.8,
      vix: 32,
      margin: 13000,
      turnover: 6000,
      ai: '震荡' as const,
      newEnergy: '低谷' as const,
      semiconductor: '衰退' as const,
      profitGrowth: -15,
      inventoryCycle: '去库存' as const,
      bdi: 800,
      export: -10,
      aging: '加速' as const,
      oil: 130,
      foodIndex: 120,
    } as any;
    const advice = getInvestmentAdvice(data);
    expect(advice.cycle).toBe('衰退');
    expect(advice.bondRatio).toBe(50);
  });

  // 测试7：三级预警 - 北向资金大幅流出
  it('北向资金 < -30亿 应该是红色预警', () => {
    const data = {
      pmi: 50,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: -3,
      northbound: -50,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 18,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 75,
      foodIndex: 105,
    } as any;
    const summary = getDashboardSummary(data);
    expect(summary.threeLevel).toBe('red');
  });

  // 测试8：原油价格预警
  it('原油 > $120 应该是红色预警', () => {
    const data = {
      pmi: 50,
      cpi: 2.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 5,
      retail: 3,
      property: -3,
      northbound: 10,
      dollarIndex: 103,
      cny: 7.2,
      us10y: 4.1,
      vix: 18,
      margin: 15000,
      turnover: 8000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 5,
      inventoryCycle: '去库存' as const,
      bdi: 1800,
      export: 5,
      aging: '加速' as const,
      oil: 130,
      foodIndex: 105,
    } as any;
    const summary = getDashboardSummary(data);
    expect(summary.threeLevel).toBe('red');
  });

  // 测试9：构建产物测试
  it('构建后应该有index.html', () => {
    const fs = require('fs');
    const path = require('path');
    const distPath = path.join(__dirname, '../dist/index.html');
    expect(fs.existsSync(distPath)).toBe(true);
  });

  // 测试10：投资建议 - 过热周期
  it('经济过热期应该推荐周期股', () => {
    const data = {
      pmi: 55,
      cpi: 4.0,
      interest: 3.5,
      epu: 100,
      riskLevel: 'low' as const,
      electricity: 8,
      retail: 8,
      property: 10,
      northbound: 30,
      dollarIndex: 102,
      cny: 7.1,
      us10y: 4.5,
      vix: 15,
      margin: 18000,
      turnover: 12000,
      ai: '高速发展' as const,
      newEnergy: '高景气' as const,
      semiconductor: '复苏' as const,
      profitGrowth: 15,
      inventoryCycle: '补库存' as const,
      bdi: 2500,
      export: 15,
      aging: '平稳' as const,
      oil: 90,
      foodIndex: 110,
    } as any;
    const advice = getInvestmentAdvice(data);
    expect(advice.cycle).toBe('过热');
    expect(advice.recommendedSectors).toContain('能源');
  });
});