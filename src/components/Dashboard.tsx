// 投资监控仪表盘 - 主面板组件 v3
// 龙七负责 - 增加预警阈值 + 三级预警 + 投资建议 + 国家标签

import React from 'react';
import { motion } from 'framer-motion';
import { 
  DimensionCard, 
  ProgressBar, 
  StatusBadge,
  TechMetricRow,
  LabeledMetricRow 
} from './DimensionCard';
import { MetricData, calculateAlertStatus, AlertStatus } from '../data/marketData';
import { getDashboardSummary } from '../data/alerts';

interface DashboardProps {
  data: MetricData;
  lastUpdate?: string;
}

// 根据每个维度的指标计算预警状态
const getDimensionStatus = (data: MetricData, dimension: string): AlertStatus => {
  // 辅助函数：获取LabeledMetric的数值
  const getNum = (metric: { value: number | string | "NA" }): number => {
    const v = metric.value;
    return typeof v === 'number' ? v : 0;
  };
  
  switch (dimension) {
    case 'macro':
      // 宏观经济: PMI < 48 或 > 52 警告
      const pmiVal = getNum(data.pmi);
      if (pmiVal < 45 || pmiVal > 55) return 'red';
      if (pmiVal < 48 || pmiVal > 52) return 'orange';
      return 'green';
    
    case 'geo':
      // 地缘政治: EPU > 200 警告
      const epuVal = getNum(data.epu);
      if (epuVal > 300) return 'red';
      if (epuVal > 200) return 'orange';
      if (epuVal > 150) return 'yellow';
      return data.riskLevel.value === 'low' ? 'green' : 'yellow';
    
    case 'production':
      // 生产生活: 房地产销售 < -15 危险
      const propVal = getNum(data.property);
      if (propVal < -15) return 'red';
      if (propVal < -10) return 'orange';
      if (propVal < 0) return 'yellow';
      return 'green';
    
    case 'liquidity':
      // 流动性: 北向资金大幅流出警告
      const nbVal = getNum(data.northbound);
      if (nbVal < -30) return 'red';
      if (nbVal < -10) return 'orange';
      if (nbVal < 0) return 'yellow';
      return 'green';
    
    case 'sentiment':
      // 市场情绪: VIX > 25 警告
      const vixVal = getNum(data.vix);
      if (vixVal > 30) return 'red';
      if (vixVal > 25) return 'orange';
      if (vixVal > 20) return 'yellow';
      return 'green';
    
    case 'tech':
      return 'green'; // 技术创新暂无预警规则
    
    case 'corporate':
      // 企业微观: 盈利负增长警告
      const profitVal = getNum(data.profitGrowth);
      if (profitVal < -10) return 'red';
      if (profitVal < 0) return 'orange';
      return 'green';
    
    case 'supply':
      // 供应链
      const bdiVal = getNum(data.bdi);
      const exportVal = getNum(data.export);
      if (bdiVal < 1000) return 'orange';
      if (exportVal < 0) return 'yellow';
      return 'green';
    
    case 'population':
      return 'yellow'; // 老龄化持续关注
    
    case 'tail':
      // 尾部风险: 原油 > 100 危险
      const oilVal = getNum(data.oil);
      if (oilVal > 120) return 'red';
      if (oilVal > 100) return 'orange';
      if (oilVal > 85) return 'yellow';
      return 'green';
    
    default:
      return 'green';
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Dashboard: React.FC<DashboardProps> = ({ data, lastUpdate }) => {
  const overallStatus = calculateAlertStatus(data);

  return (
    <div className="min-h-screen bg-[#0D1117] p-6">
      {/* 头部 */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-[#E6EDF3] mb-2">
          <motion.span 
            className="text-[#00D4FF]"
            animate={{ textShadow: ['0 0 10px #00D4FF', '0 0 20px #00D4FF', '0 0 10px #00D4FF'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            投资监控
          </motion.span>
          {' '}仪表盘
        </h1>
        <div className="flex items-center gap-4 text-[#8B949E] text-sm">
          <span>更新时间: {lastUpdate || new Date().toLocaleString()}</span>
          <StatusBadge status={overallStatus} />
        </div>
      </motion.header>

      {/* 10维度卡片网格 */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* 维度1: 宏观经济 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="宏观经济" icon="📈" alertStatus={getDimensionStatus(data, 'macro')}>
            <LabeledMetricRow label="GDP增速" value={data.gdp.value} country={data.gdp.country} unit="%" trend={Number(data.gdp.value) > 5 ? 'up' : 'down'} />
            <LabeledMetricRow label="中国PMI" value={data.pmi.value} country={data.pmi.country} trend={Number(data.pmi.value) > 50 ? 'up' : 'down'} />
            <LabeledMetricRow label="PPI" value={data.ppi.value} country={data.ppi.country} unit="%" trend={Number(data.ppi.value) > 3 ? 'up' : 'down'} />
            <LabeledMetricRow label="CPI同比" value={data.cpi.value} country={data.cpi.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="核心PCE" value={data.corePCE.value} country={data.corePCE.country} unit="%" trend={Number(data.corePCE.value) > 2 ? 'up' : 'down'} />
            <LabeledMetricRow label="失业率" value={data.unemployment.value} country={data.unemployment.country} unit="%" trend={Number(data.unemployment.value) > 6 ? 'down' : 'up'} />
            <LabeledMetricRow label="非农就业" value={data.nonfarm.value} country={data.nonfarm.country} unit="万" trend="neutral" />
            <LabeledMetricRow label="M2增速" value={data.m2.value} country={data.m2.country} unit="%" trend={Number(data.m2.value) > 8 ? 'up' : 'down'} />
            <LabeledMetricRow label="社融增速" value={data.socialFinance.value} country={data.socialFinance.country} unit="%" trend={Number(data.socialFinance.value) > 10 ? 'up' : 'down'} />
            <LabeledMetricRow label="LPR利率" value={data.interest.value} country={data.interest.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度2: 地缘政治 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="地缘政治" icon="🌍" alertStatus={getDimensionStatus(data, 'geo')}>
            <LabeledMetricRow label="EPU指数" value={data.epu.value} country={data.epu.country} trend="neutral" />
            <ProgressBar value={Number(data.epu.value) || 0} max={400} status={getDimensionStatus(data, 'geo')} />
            <LabeledMetricRow label="风险等级" value={data.riskLevel.value} country={data.riskLevel.country} trend="neutral" />
            <LabeledMetricRow label="区域冲突" value={data.regionalConflict.value} country={data.regionalConflict.country} trend="neutral" />
            <LabeledMetricRow label="关税动态" value={data.tariffPolicy.value} country={data.tariffPolicy.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度3: 生产生活 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="生产生活" icon="🏭" alertStatus={getDimensionStatus(data, 'production')}>
            <LabeledMetricRow label="工业用电" value={data.electricity.value} country={data.electricity.country} unit="%" trend={Number(data.electricity.value) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="社会零售" value={data.retail.value} country={data.retail.country} unit="%" trend={Number(data.retail.value) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="房地产销售" value={data.property.value} country={data.property.country} unit="%" trend={Number(data.property.value) > 0 ? 'up' : 'down'} />
          </DimensionCard>
        </motion.div>

        {/* 维度4: 全球流动性 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="全球流动性" icon="💰" alertStatus={getDimensionStatus(data, 'liquidity')}>
            <LabeledMetricRow label="北向资金" value={data.northbound.value} country={data.northbound.country} unit="亿" trend={Number(data.northbound.value) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="南向资金" value={data.southbound.value} country={data.southbound.country} unit="亿" trend={Number(data.southbound.value) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="美联储资产负债表" value={data.fedBalance.value} country={data.fedBalance.country} unit="万亿$" trend="neutral" />
            <LabeledMetricRow label="美元指数" value={data.dollarIndex.value} country={data.dollarIndex.country} trend="neutral" />
            <LabeledMetricRow label="离岸人民币" value={data.cny.value} country={data.cny.country} trend="neutral" />
            <LabeledMetricRow label="10年美债" value={data.us10y.value} country={data.us10y.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度5: 市场情绪 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="市场情绪" icon="😤" alertStatus={getDimensionStatus(data, 'sentiment')}>
            <LabeledMetricRow label="VIX恐慌指数" value={data.vix.value} country={data.vix.country} trend="neutral" />
            <ProgressBar value={Number(data.vix.value) || 0} max={40} status={getDimensionStatus(data, 'sentiment')} />
            <LabeledMetricRow label="融资余额" value={data.margin.value} country={data.margin.country} unit="亿" trend="neutral" />
            <LabeledMetricRow label="两市成交额" value={data.turnover.value} country={data.turnover.country} unit="亿" trend="neutral" />
            <LabeledMetricRow label="机构仓位" value={data.fundPosition.value} country={data.fundPosition.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="ETF申赎" value={data.etfFlow.value} country={data.etfFlow.country} unit="亿" trend={Number(data.etfFlow.value) > 0 ? 'up' : 'down'} />
          </DimensionCard>
        </motion.div>

        {/* 维度6: 技术创新 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="技术创新" icon="🚀" alertStatus={getDimensionStatus(data, 'tech')}>
            {/* AI 指标 */}
            <div className="text-xs text-[#8B949E] mb-1">🤖 AI</div>
            <TechMetricRow label="研发投入占比" value={data.aiRdRatio.value} country={data.aiRdRatio.country} unit="%" trend="neutral" />
            <TechMetricRow label="发明专利数" value={data.aiPatentCount.value} country={data.aiPatentCount.country} unit="件" trend="neutral" />
            <TechMetricRow label="新产品项目数" value={data.aiNewProductCount.value} country={data.aiNewProductCount.country} unit="项" trend="neutral" />
            
            {/* 新能源 指标 */}
            <div className="text-xs text-[#8B949E] mt-3 mb-1">⚡ 新能源</div>
            <TechMetricRow label="研发人员占比" value={data.neRdPersonnelRatio.value} country={data.neRdPersonnelRatio.country} unit="%" trend="neutral" />
            <TechMetricRow label="营收增速" value={data.neRevenueGrowth.value} country={data.neRevenueGrowth.country} unit="%" trend="neutral" />
            <TechMetricRow label="新产品收入占比" value={data.neNewProductRatio.value} country={data.neNewProductRatio.country} unit="%" trend="neutral" />
            
            {/* 半导体 指标 */}
            <div className="text-xs text-[#8B949E] mt-3 mb-1">🔵 半导体</div>
            <TechMetricRow label="资本开支增速" value={data.semCapexGrowth.value} country={data.semCapexGrowth.country} unit="%" trend="neutral" />
            <TechMetricRow label="产能利用率" value={data.semCapacityUtilization.value} country={data.semCapacityUtilization.country} unit="%" trend="neutral" />
            <TechMetricRow label="国产替代率" value={data.semDomesticReplacement.value} country={data.semDomesticReplacement.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度7: 企业微观 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="企业微观" icon="🏢" alertStatus={getDimensionStatus(data, 'corporate')}>
            <LabeledMetricRow label="A股盈利增速" value={data.profitGrowth.value} country={data.profitGrowth.country} unit="%" trend={Number(data.profitGrowth.value) > 0 ? 'up' : 'down'} />
            <ProgressBar value={(Number(data.profitGrowth.value) || 0) + 20} max={40} status={getDimensionStatus(data, 'corporate')} />
            <LabeledMetricRow label="库存周期" value={data.inventoryCycle.value} country={data.inventoryCycle.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度8: 供应链 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="供应链" icon="🚢" alertStatus={getDimensionStatus(data, 'supply')}>
            <LabeledMetricRow label="BDI指数" value={data.bdi.value} country={data.bdi.country} trend="neutral" />
            <ProgressBar value={Number(data.bdi.value) || 0} max={3000} status={getDimensionStatus(data, 'supply')} />
            <LabeledMetricRow label="中国出口" value={data.export.value} country={data.export.country} unit="%" trend={Number(data.export.value) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="产业链转移" value={data.industryTransfer.value} country={data.industryTransfer.country} trend="neutral" />
            <LabeledMetricRow label="关键矿产" value={data.keyMinerals.value} country={data.keyMinerals.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度9: 人口结构 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="人口结构" icon="👥" alertStatus={getDimensionStatus(data, 'population')}>
            <LabeledMetricRow label="老龄化" value={data.aging.value} country={data.aging.country} trend="neutral" />
            <LabeledMetricRow label="出生率" value={data.birthRate.value} country={data.birthRate.country} unit="‰" trend="neutral" />
            <LabeledMetricRow label="居民杠杆率" value={data.leverageRate.value} country={data.leverageRate.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度10: 尾部风险 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="尾部风险" icon="⚠️" alertStatus={getDimensionStatus(data, 'tail')}>
            <LabeledMetricRow label="原油价格" value={data.oil.value} country={data.oil.country} unit="$" trend="neutral" />
            <ProgressBar value={Number(data.oil.value) || 0} max={150} status={getDimensionStatus(data, 'tail')} />
            <LabeledMetricRow label="粮食价格指数" value={data.foodIndex.value} country={data.foodIndex.country} trend="neutral" />
            <LabeledMetricRow label="ESG监管" value={data.esgRegulation.value} country={data.esgRegulation.country} trend="neutral" />
            <LabeledMetricRow label="黑天鹅" value={data.blackSwan.value} country={data.blackSwan.country} trend="neutral" />
          </DimensionCard>
        </motion.div>
      </motion.div>

      {/* 投资建议面板 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-[#161B22] border border-[#30363D] rounded-lg p-6"
      >
        <h2 className="text-xl font-bold text-[#E6EDF3] mb-4">📊 投资建议</h2>
        {(() => {
          const summary = getDashboardSummary(data);
          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#0D1117] p-4 rounded-lg">
                <div className="text-[#8B949E] text-sm mb-2">当前周期</div>
                <div className={`text-2xl font-bold ${
                  summary.cycle === '复苏' ? 'text-green-400' :
                  summary.cycle === '过热' ? 'text-red-400' :
                  summary.cycle === '滞胀' ? 'text-orange-400' :
                  summary.cycle === '衰退' ? 'text-red-400' :
                  'text-yellow-400'
                }`}>{summary.cycle}</div>
              </div>
              <div className="bg-[#0D1117] p-4 rounded-lg">
                <div className="text-[#8B949E] text-sm mb-2">资产配置</div>
                <div className="text-[#E6EDF3]">
                  <div>股票 {summary.advice.stockRatio}% / 债券 {summary.advice.bondRatio}% / 现金 {summary.advice.cashRatio}%</div>
                </div>
              </div>
              <div className="bg-[#0D1117] p-4 rounded-lg">
                <div className="text-[#8B949E] text-sm mb-2">推荐行业</div>
                <div className="text-[#E6EDF3] text-sm">
                  {summary.advice.recommendedSectors.join('、')}
                </div>
              </div>
            </div>
          );
        })()}
      </motion.div>
    </div>
  );
};

export default Dashboard;
