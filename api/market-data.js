// 投资监控仪表盘 - 市场数据API
// 用于Vercel/Cloudflare边缘计算环境

export default async function handler(req, res) {
  try {
    // 执行Python脚本获取数据
    const { execSync } = require('child_process');
    
    // 获取数据
    const output = execSync('python3 /Users/vincentnie/.openclaw/workspace/scripts/get-market-data.py', {
      encoding: 'utf8',
      timeout: 30000
    });
    
    const marketData = JSON.parse(output);
    
    // 返回CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // 返回数据
    res.status(200).json(marketData);
  } catch (error) {
    console.error('获取市场数据失败:', error);
    
    // 返回默认数据
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).json({
      timestamp: new Date().toISOString(),
      data: {
        pmi: 50.8,
        cpi: 2.1,
        ppi: 3.2,
        corePCE: 2.8,
        interest: 3.45,
        gdp: 5.2,
        unemployment: 5.3,
        nonfarm: 25,
        m2: 7.8,
        socialFinance: 9.2,
        epu: 125,
        riskLevel: 'low',
        regionalConflict: '无',
        tariffPolicy: '稳定',
        electricity: 5.2,
        retail: 3.1,
        property: -8.5,
        northbound: 12.5,
        southbound: 8.3,
        dollarIndex: 103.2,
        cny: 7.28,
        us10y: 4.15,
        fedBalance: 7.2,
        vix: 18.5,
        margin: 15200,
        turnover: 8200,
        fundPosition: 65,
        etfFlow: 5.2,
        ai: '高速发展',
        newEnergy: '高景气',
        semiconductor: '复苏',
        rdInvestment: 12.5,
        profitGrowth: 8,
        inventoryCycle: '去库存',
        bdi: 1850,
        export: 5.2,
        industryTransfer: '稳定',
        keyMinerals: '充足',
        aging: '加速',
        birthRate: 6.8,
        leverageRate: 62.5,
        oil: 78,
        foodIndex: 105,
        esgRegulation: '稳定',
        blackSwan: '无'
      },
      source: 'default (API error)'
    });
  }
}