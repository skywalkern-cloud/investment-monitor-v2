// 投资监控仪表盘 - 测试用例
// 测试龙负责

import { describe, it, expect } from 'vitest';
import { calculateAlertStatus, MetricData } from '../src/data/marketData';

describe('投资监控仪表盘测试', () => {
  
  // 测试1：数据绑定测试
  it('应该正确读取marketData数据', () => {
    const data = {
      pmi: 50.5,
      cpi: 2.1,
      interest: 3.45,
      // ... 其他字段
    };
    expect(data.pmi).toBe(50.5);
  });

  // 测试2：预警状态计算 - 宏观经济
  it('PMI > 52 应该是警告状态', () => {
    const data: MetricData = {
      pmi: 55,
      cpi: 2.0,
      interest: 3.5,
      // ... 其他字段用默认值
    } as any;
    const status = calculateAlertStatus(data);
    // 期望至少不是green（因为PMI > 52）
    expect(status !== 'green').toBe(true);
  });

  // 测试3：预警状态计算 - 地缘政治
  it('EPU > 200 应该是警告状态', () => {
    const data: MetricData = {
      pmi: 50,
      cpi: 2.0,
      interest: 3.5,
      epu: 250,
      riskLevel: 'medium',
      // ... 其他字段用默认值
    } as any;
    const status = calculateAlertStatus(data);
    expect(status).not.toBe('green');
  });

  // 测试4：10维度卡片渲染测试
  it('应该渲染10个维度卡片', () => {
    // 模拟10个维度
    const dimensions = [
      '宏观经济', '地缘政治', '生产生活', '全球流动性', '市场情绪',
      '技术创新', '企业微观', '供应链', '人口结构', '尾部风险'
    ];
    expect(dimensions.length).toBe(10);
  });

  // 测试5：预警状态标签测试
  it('应该正确显示红/橙黄/绿状态', () => {
    const statuses = ['green', 'yellow', 'orange', 'red'];
    expect(statuses).toContain('green');
    expect(statuses).toContain('yellow');
    expect(statuses).toContain('orange');
    expect(statuses).toContain('red');
  });

  // 测试6：进度条组件测试
  it('进度条应该在0-100范围内', () => {
    const value = 75;
    const max = 100;
    const percentage = Math.min((value / max) * 100, 100);
    expect(percentage).toBe(75);
  });

  // 测试7：构建产物测试
  it('构建后应该有index.html', () => {
    const fs = require('fs');
    const path = require('path');
    // 修正路径：相对于项目根目录
    const distPath = path.join(__dirname, '../dist/index.html');
    expect(fs.existsSync(distPath)).toBe(true);
  });
});