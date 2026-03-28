// 投资监控仪表盘 - 主面板组件 v4
// 龙六负责 - 完整55指标体系2.0 + 三级预警

import React from 'react';
import { motion } from 'framer-motion';
import { 
  DimensionCard, 
  ProgressBar, 
  StatusBadge,
  LabeledMetricRow 
} from './DimensionCard';
import { MetricData, calculateAlertStatus, getDimensionStatus } from '../data/marketData';
import { getDashboardSummary } from '../data/alerts';

interface DashboardProps {
  data: MetricData;
  lastUpdate?: string;
}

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

  // 辅助函数：获取数值
  const getNum = (metric: { value: number | string | "NA" }): number => {
    const v = metric.value;
    return typeof v === 'number' ? v : 0;
  };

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
          {' '}仪表盘 <span className="text-lg text-[#8B949E]">v2.0</span>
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
        {/* 维度1: 宏观经济（11个）🇨🇳/🇺🇸 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="宏观经济" icon="📈" alertStatus={getDimensionStatus(data, 'macro')}>
            <LabeledMetricRow label="1.GDP增速" value={data.gdp.value} country={data.gdp.country} unit="%" trend={getNum(data.gdp) > 5 ? 'up' : 'down'} />
            <LabeledMetricRow label="2.制造业PMI" value={data.pmi.value} country={data.pmi.country} trend={getNum(data.pmi) > 50 ? 'up' : 'down'} />
            <LabeledMetricRow label="3.服务业PMI" value={data.servicePmi.value} country={data.servicePmi.country} trend={getNum(data.servicePmi) > 50 ? 'up' : 'down'} />
            <LabeledMetricRow label="4.CPI同比" value={data.cpi.value} country={data.cpi.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="5.PPI" value={data.ppi.value} country={data.ppi.country} unit="%" trend={getNum(data.ppi) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="6.失业率" value={data.unemployment.value} country={data.unemployment.country} unit="%" trend={getNum(data.unemployment) > 6 ? 'down' : 'up'} />
            <LabeledMetricRow label="7.非农就业" value={data.nonfarm.value} country={data.nonfarm.country} unit="万" trend={getNum(data.nonfarm) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="8.核心PCE" value={data.corePCE.value} country={data.corePCE.country} unit="%" trend={getNum(data.corePCE) > 2 ? 'down' : 'up'} />
            <LabeledMetricRow label="9.M2增速" value={data.m2.value} country={data.m2.country} unit="%" trend={getNum(data.m2) > 8 ? 'up' : 'down'} />
            <LabeledMetricRow label="10.社融增速" value={data.socialFinance.value} country={data.socialFinance.country} unit="%" trend={getNum(data.socialFinance) > 10 ? 'up' : 'down'} />
            <LabeledMetricRow label="11.LPR利率" value={data.interest.value} country={data.interest.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度2: 地缘政治（4个）🌐 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="地缘政治" icon="🌍" alertStatus={getDimensionStatus(data, 'geo')}>
            <LabeledMetricRow label="12.EPU指数" value={data.epu.value} country={data.epu.country} trend="neutral" />
            <ProgressBar value={getNum(data.epu)} max={400} status={getDimensionStatus(data, 'geo')} />
            <LabeledMetricRow label="13.风险等级" value={data.riskLevel.value} country={data.riskLevel.country} trend="neutral" />
            <LabeledMetricRow label="14.区域冲突" value={data.regionalConflict.value} country={data.regionalConflict.country} trend="neutral" />
            <LabeledMetricRow label="15.关税动态" value={data.tariffPolicy.value} country={data.tariffPolicy.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度3: 生产生活（3个）🇨🇳 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="生产生活" icon="🏭" alertStatus={getDimensionStatus(data, 'production')}>
            <LabeledMetricRow label="16.工业用电量" value={data.electricity.value} country={data.electricity.country} unit="%" trend={getNum(data.electricity) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="17.社会零售" value={data.retail.value} country={data.retail.country} unit="%" trend={getNum(data.retail) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="18.房地产销售" value={data.property.value} country={data.property.country} unit="%" trend={getNum(data.property) > 0 ? 'up' : 'down'} />
          </DimensionCard>
        </motion.div>

        {/* 维度4: 流动性（6个）💰 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="全球流动性" icon="💰" alertStatus={getDimensionStatus(data, 'liquidity')}>
            <LabeledMetricRow label="19.北向资金" value={data.northbound.value} country={data.northbound.country} unit="亿" trend={getNum(data.northbound) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="20.南向资金" value={data.southbound.value} country={data.southbound.country} unit="亿" trend={getNum(data.southbound) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="21.美联储资产负债表" value={data.fedBalance.value} country={data.fedBalance.country} unit="万亿$" trend="neutral" />
            <LabeledMetricRow label="22.美元指数" value={data.dollarIndex.value} country={data.dollarIndex.country} trend="neutral" />
            <LabeledMetricRow label="23.离岸人民币" value={data.cny.value} country={data.cny.country} trend="neutral" />
            <LabeledMetricRow label="24.10年美债" value={data.us10y.value} country={data.us10y.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度5: 情绪（5个）😤 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="市场情绪" icon="😤" alertStatus={getDimensionStatus(data, 'sentiment')}>
            <LabeledMetricRow label="25.VIX恐慌指数" value={data.vix.value} country={data.vix.country} trend="neutral" />
            <ProgressBar value={getNum(data.vix)} max={40} status={getDimensionStatus(data, 'sentiment')} />
            <LabeledMetricRow label="26.融资余额" value={data.margin.value} country={data.margin.country} unit="亿" trend="neutral" />
            <LabeledMetricRow label="27.两市成交额" value={data.turnover.value} country={data.turnover.country} unit="亿" trend="neutral" />
            <LabeledMetricRow label="28.机构仓位" value={data.fundPosition.value} country={data.fundPosition.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="29.ETF申赎" value={data.etfFlow.value} country={data.etfFlow.country} unit="亿" trend={getNum(data.etfFlow) > 0 ? 'up' : 'down'} />
          </DimensionCard>
        </motion.div>

        {/* 维度6: 技术创新（10个）🚀 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="技术创新" icon="🚀" alertStatus={getDimensionStatus(data, 'tech')}>
            {/* AI 指标 */}
            <div className="text-xs text-[#8B949E] mb-1">🤖 AI（30-32）</div>
            <LabeledMetricRow label="30.AI研发投入占比" value={data.aiRdRatio.value} country={data.aiRdRatio.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="31.AI发明专利数" value={data.aiPatentCount.value} country={data.aiPatentCount.country} unit="件" trend="neutral" />
            <LabeledMetricRow label="32.AI新产品项目数" value={data.aiNewProductCount.value} country={data.aiNewProductCount.country} unit="项" trend="neutral" />
            
            {/* 新能源 指标 */}
            <div className="text-xs text-[#8B949E] mt-2 mb-1">⚡ 新能源（33-35）</div>
            <LabeledMetricRow label="33.新能源营收增速" value={data.neRevenueGrowth.value} country={data.neRevenueGrowth.country} unit="%" trend={getNum(data.neRevenueGrowth) > 20 ? 'up' : 'down'} />
            <LabeledMetricRow label="34.新能源研发人员占比" value={data.neRdPersonnelRatio.value} country={data.neRdPersonnelRatio.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="35.新能源新产品收入占比" value={data.neNewProductRatio.value} country={data.neNewProductRatio.country} unit="%" trend="neutral" />
            
            {/* 半导体 指标 */}
            <div className="text-xs text-[#8B949E] mt-2 mb-1">🔵 半导体（36-38）</div>
            <LabeledMetricRow label="36.半导体资本开支增速" value={data.semCapexGrowth.value} country={data.semCapexGrowth.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="37.半导体产能利用率" value={data.semCapacityUtilization.value} country={data.semCapacityUtilization.country} unit="%" trend="neutral" />
            <LabeledMetricRow label="38.半导体国产替代率" value={data.semDomesticReplacement.value} country={data.semDomesticReplacement.country} unit="%" trend="neutral" />
            
            {/* 研发投入 */}
            <div className="text-xs text-[#8B949E] mt-2 mb-1">💡 研发（39）</div>
            <LabeledMetricRow label="39.研发投入增速" value={data.rdInvestment.value} country={data.rdInvestment.country} unit="%" trend={getNum(data.rdInvestment) > 15 ? 'up' : 'down'} />
          </DimensionCard>
        </motion.div>

        {/* 维度7: 企业微观（2个）🏢 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="企业微观" icon="🏢" alertStatus={getDimensionStatus(data, 'corporate')}>
            <LabeledMetricRow label="40.A股盈利增速" value={data.profitGrowth.value} country={data.profitGrowth.country} unit="%" trend={getNum(data.profitGrowth) > 0 ? 'up' : 'down'} />
            <ProgressBar value={Math.max(0, getNum(data.profitGrowth) + 20)} max={40} status={getDimensionStatus(data, 'corporate')} />
            <LabeledMetricRow label="41.库存销售比" value={data.inventorySalesRatio.value} country={data.inventorySalesRatio.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度8: 供应链（4个）🚢 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="供应链" icon="🚢" alertStatus={getDimensionStatus(data, 'supply')}>
            <LabeledMetricRow label="42.BDI指数" value={data.bdi.value} country={data.bdi.country} trend="neutral" />
            <ProgressBar value={getNum(data.bdi)} max={3000} status={getDimensionStatus(data, 'supply')} />
            <LabeledMetricRow label="43.中国出口" value={data.export.value} country={data.export.country} unit="%" trend={getNum(data.export) > 0 ? 'up' : 'down'} />
            <LabeledMetricRow label="44.产业链转移" value={data.industryTransfer.value} country={data.industryTransfer.country} trend="neutral" />
            <LabeledMetricRow label="45.关键矿产" value={data.keyMinerals.value} country={data.keyMinerals.country} trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度9: 人口结构（3个）👥 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="人口结构" icon="👥" alertStatus={getDimensionStatus(data, 'population')}>
            <LabeledMetricRow label="46.老龄化率" value={data.agingRate.value} country={data.agingRate.country} trend="neutral" />
            <LabeledMetricRow label="47.出生率" value={data.birthRate.value} country={data.birthRate.country} unit="‰" trend="neutral" />
            <LabeledMetricRow label="48.居民杠杆率" value={data.leverageRate.value} country={data.leverageRate.country} unit="%" trend="neutral" />
          </DimensionCard>
        </motion.div>

        {/* 维度10: 尾部风险（4个）⚠️ */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="尾部风险" icon="⚠️" alertStatus={getDimensionStatus(data, 'tail')}>
            <LabeledMetricRow label="49.原油价格" value={data.oil.value} country={data.oil.country} unit="$" trend="neutral" />
            <ProgressBar value={getNum(data.oil)} max={150} status={getDimensionStatus(data, 'tail')} />
            <LabeledMetricRow label="50.粮食价格指数" value={data.foodIndex.value} country={data.foodIndex.country} trend="neutral" />
            <LabeledMetricRow label="51.ESG监管" value={data.esgRegulation.value} country={data.esgRegulation.country} trend="neutral" />
            <LabeledMetricRow label="52.黑天鹅事件" value={data.blackSwan.value} country={data.blackSwan.country} trend="neutral" />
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
