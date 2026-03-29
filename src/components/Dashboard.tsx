// 投资监控仪表盘 - 主面板组件 v5
// 龙六负责 - 按国家分类显示 + NA正确显示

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

// 格式化数值为显示字符串，NA正确显示
// 正确处理：数字→显示数值, "NA"→"NA", undefined/null→"NA"
const formatValue = (value: number | string | "NA" | undefined | null): string => {
  if (value === undefined || value === null) return "NA";
  if (value === "NA") return "NA";
  if (typeof value === 'string') return value;
  return String(value);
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

  // 辅助函数：获取数值，处理undefined/null情况
  const getNum = (metric: { value: number | string | "NA" | undefined | null }): number => {
    const v = metric.value;
    if (v === undefined || v === null) return 0;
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
          <DimensionCard title="A股实时行情" icon="📊" alertStatus={getDimensionStatus(data, 'market')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 A股指数</div>
              <LabeledMetricRow label="上证指数" value={formatValue(data.shanghai.value)} country={data.shanghai.country} trend={getNum(data.shanghai) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="深证成指" value={formatValue(data.szindex.value)} country={data.szindex.country} trend={getNum(data.szindex) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="创业板指" value={formatValue(data.chinese.value)} country={data.chinese.country} trend={getNum(data.chinese) > 0 ? 'up' : 'down'} />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度2: 宏观经济（11个）🇨🇳/🇺🇸 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="宏观经济" icon="📈" alertStatus={getDimensionStatus(data, 'macro')}>
            {/* 🇨🇳 中国指标 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="GDP增速" value={formatValue(data.gdp.value)} country={data.gdp.country} unit="%" trend={getNum(data.gdp) > 5 ? 'up' : 'down'} />
              <LabeledMetricRow label="制造业PMI" value={formatValue(data.pmi.value)} country={data.pmi.country} trend={getNum(data.pmi) > 50 ? 'up' : 'down'} />
              <LabeledMetricRow label="服务业PMI" value={formatValue(data.servicePmi.value)} country={data.servicePmi.country} trend={getNum(data.servicePmi) > 50 ? 'up' : 'down'} />
              <LabeledMetricRow label="CPI同比" value={formatValue(data.cpi.value)} country={data.cpi.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="PPI" value={formatValue(data.ppi.value)} country={data.ppi.country} unit="%" trend={getNum(data.ppi) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="失业率" value={formatValue(data.unemployment.value)} country={data.unemployment.country} unit="%" trend={getNum(data.unemployment) > 6 ? 'down' : 'up'} />
              <LabeledMetricRow label="M2增速" value={formatValue(data.m2.value)} country={data.m2.country} unit="%" trend={getNum(data.m2) > 8 ? 'up' : 'down'} />
              <LabeledMetricRow label="社融增速" value={formatValue(data.socialFinance.value)} country={data.socialFinance.country} unit="%" trend={getNum(data.socialFinance) > 10 ? 'up' : 'down'} />
              <LabeledMetricRow label="LPR利率" value={formatValue(data.interest.value)} country={data.interest.country} unit="%" trend="neutral" />
            </div>
            {/* 🇺🇸 美国指标 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇺🇸 美国</div>
              <LabeledMetricRow label="非农就业" value={formatValue(data.nonfarm.value)} country={data.nonfarm.country} unit="万" trend={getNum(data.nonfarm) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="核心PCE" value={formatValue(data.corePCE.value)} country={data.corePCE.country} unit="%" trend={getNum(data.corePCE) > 2 ? 'down' : 'up'} />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度2: 地缘政治（4个）🌐 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="地缘政治" icon="🌍" alertStatus={getDimensionStatus(data, 'geo')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🌐 全球</div>
              <LabeledMetricRow label="EPU指数" value={formatValue(data.epu.value)} country={data.epu.country} trend="neutral" />
              <ProgressBar value={getNum(data.epu)} max={400} status={getDimensionStatus(data, 'geo')} />
              <LabeledMetricRow label="风险等级" value={formatValue(data.riskLevel.value)} country={data.riskLevel.country} trend="neutral" />
              <LabeledMetricRow label="区域冲突" value={formatValue(data.regionalConflict.value)} country={data.regionalConflict.country} trend="neutral" />
              <LabeledMetricRow label="关税动态" value={formatValue(data.tariffPolicy.value)} country={data.tariffPolicy.country} trend="neutral" />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度3: 生产生活（3个）🇨🇳 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="生产生活" icon="🏭" alertStatus={getDimensionStatus(data, 'production')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="工业用电量" value={formatValue(data.electricity.value)} country={data.electricity.country} unit="%" trend={getNum(data.electricity) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="社会零售" value={formatValue(data.retail.value)} country={data.retail.country} unit="%" trend={getNum(data.retail) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="房地产销售" value={formatValue(data.property.value)} country={data.property.country} unit="%" trend={getNum(data.property) > 0 ? 'up' : 'down'} />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度4: 流动性（6个）💰 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="全球流动性" icon="💰" alertStatus={getDimensionStatus(data, 'liquidity')}>
            {/* 🇨🇳 中国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="北向资金" value={formatValue(data.northbound.value)} country={data.northbound.country} unit="亿" trend={getNum(data.northbound) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="南向资金" value={formatValue(data.southbound.value)} country={data.southbound.country} unit="亿" trend={getNum(data.southbound) > 0 ? 'up' : 'down'} />
              <LabeledMetricRow label="离岸人民币" value={formatValue(data.cny.value)} country={data.cny.country} trend="neutral" />
            </div>
            {/* 🇺🇸 美国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇺🇸 美国</div>
              <LabeledMetricRow label="美联储资产负债表" value={formatValue(data.fedBalance.value)} country={data.fedBalance.country} unit="万亿$" trend="neutral" />
              <LabeledMetricRow label="10年美债" value={formatValue(data.us10y.value)} country={data.us10y.country} unit="%" trend="neutral" />
            </div>
            {/* 🌐 全球 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🌐 全球</div>
              <LabeledMetricRow label="美元指数" value={formatValue(data.dollarIndex.value)} country={data.dollarIndex.country} trend="neutral" />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度5: 情绪（5个）😤 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="市场情绪" icon="😤" alertStatus={getDimensionStatus(data, 'sentiment')}>
            {/* 🇨🇳 中国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="融资余额" value={formatValue(data.margin.value)} country={data.margin.country} unit="亿" trend="neutral" />
              <LabeledMetricRow label="两市成交额" value={formatValue(data.turnover.value)} country={data.turnover.country} unit="亿" trend="neutral" />
              <LabeledMetricRow label="机构仓位" value={formatValue(data.fundPosition.value)} country={data.fundPosition.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="ETF申赎" value={formatValue(data.etfFlow.value)} country={data.etfFlow.country} unit="亿" trend={getNum(data.etfFlow) > 0 ? 'up' : 'down'} />
            </div>
            {/* 🇺🇸 美国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇺🇸 美国</div>
              <LabeledMetricRow label="VIX恐慌指数" value={formatValue(data.vix.value)} country={data.vix.country} trend="neutral" />
              <ProgressBar value={getNum(data.vix)} max={40} status={getDimensionStatus(data, 'sentiment')} />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度6: 技术创新（10个）🚀 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="技术创新" icon="🚀" alertStatus={getDimensionStatus(data, 'tech')}>
            {/* 🇨🇳 中国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              {/* AI 指标 */}
              <div className="text-xs text-[#8B949E] mb-1 ml-2">🤖 AI</div>
              <LabeledMetricRow label="AI研发投入占比" value={formatValue(data.aiRdRatio.value)} country={data.aiRdRatio.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="AI发明专利数" value={formatValue(data.aiPatentCount.value)} country={data.aiPatentCount.country} unit="件" trend="neutral" />
              <LabeledMetricRow label="AI新产品项目数" value={formatValue(data.aiNewProductCount.value)} country={data.aiNewProductCount.country} unit="项" trend="neutral" />
              
              {/* 新能源 指标 */}
              <div className="text-xs text-[#8B949E] mb-1 ml-2 mt-2">⚡ 新能源</div>
              <LabeledMetricRow label="新能源营收增速" value={formatValue(data.neRevenueGrowth.value)} country={data.neRevenueGrowth.country} unit="%" trend={getNum(data.neRevenueGrowth) > 20 ? 'up' : 'down'} />
              <LabeledMetricRow label="新能源研发人员占比" value={formatValue(data.neRdPersonnelRatio.value)} country={data.neRdPersonnelRatio.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="新能源新产品收入占比" value={formatValue(data.neNewProductRatio.value)} country={data.neNewProductRatio.country} unit="%" trend="neutral" />
              
              {/* 半导体 指标 */}
              <div className="text-xs text-[#8B949E] mb-1 ml-2 mt-2">🔵 半导体</div>
              <LabeledMetricRow label="半导体资本开支增速" value={formatValue(data.semCapexGrowth.value)} country={data.semCapexGrowth.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="半导体产能利用率" value={formatValue(data.semCapacityUtilization.value)} country={data.semCapacityUtilization.country} unit="%" trend="neutral" />
              <LabeledMetricRow label="半导体国产替代率" value={formatValue(data.semDomesticReplacement.value)} country={data.semDomesticReplacement.country} unit="%" trend="neutral" />
              
              {/* 研发投入 */}
              <div className="text-xs text-[#8B949E] mb-1 ml-2 mt-2">💡 研发</div>
              <LabeledMetricRow label="研发投入增速" value={formatValue(data.rdInvestment.value)} country={data.rdInvestment.country} unit="%" trend={getNum(data.rdInvestment) > 15 ? 'up' : 'down'} />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度7: 企业微观（2个）🏢 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="企业微观" icon="🏢" alertStatus={getDimensionStatus(data, 'corporate')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="A股盈利增速" value={formatValue(data.profitGrowth.value)} country={data.profitGrowth.country} unit="%" trend={getNum(data.profitGrowth) > 0 ? 'up' : 'down'} />
              <ProgressBar value={Math.max(0, getNum(data.profitGrowth) + 20)} max={40} status={getDimensionStatus(data, 'corporate')} />
              <LabeledMetricRow label="库存销售比" value={formatValue(data.inventorySalesRatio.value)} country={data.inventorySalesRatio.country} trend="neutral" />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度8: 供应链（4个）🚢 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="供应链" icon="🚢" alertStatus={getDimensionStatus(data, 'supply')}>
            {/* 🇨🇳 中国 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="中国出口" value={formatValue(data.export.value)} country={data.export.country} unit="%" trend={getNum(data.export) > 0 ? 'up' : 'down'} />
            </div>
            {/* 🌐 全球 */}
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🌐 全球</div>
              <LabeledMetricRow label="BDI指数" value={formatValue(data.bdi.value)} country={data.bdi.country} trend="neutral" />
              <ProgressBar value={getNum(data.bdi)} max={3000} status={getDimensionStatus(data, 'supply')} />
              <LabeledMetricRow label="产业链转移" value={formatValue(data.industryTransfer.value)} country={data.industryTransfer.country} trend="neutral" />
              <LabeledMetricRow label="关键矿产" value={formatValue(data.keyMinerals.value)} country={data.keyMinerals.country} trend="neutral" />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度9: 人口结构（3个）👥 */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="人口结构" icon="👥" alertStatus={getDimensionStatus(data, 'population')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🇨🇳 中国</div>
              <LabeledMetricRow label="老龄化率" value={formatValue(data.agingRate.value)} country={data.agingRate.country} trend="neutral" />
              <LabeledMetricRow label="出生率" value={formatValue(data.birthRate.value)} country={data.birthRate.country} unit="‰" trend="neutral" />
              <LabeledMetricRow label="居民杠杆率" value={formatValue(data.leverageRate.value)} country={data.leverageRate.country} unit="%" trend="neutral" />
            </div>
          </DimensionCard>
        </motion.div>

        {/* 维度10: 尾部风险（4个）⚠️ */}
        <motion.div variants={itemVariants}>
          <DimensionCard title="尾部风险" icon="⚠️" alertStatus={getDimensionStatus(data, 'tail')}>
            <div className="ml-2 mb-2">
              <div className="text-xs text-[#8B949E] mb-1 font-medium">🌐 全球</div>
              <LabeledMetricRow label="原油价格" value={formatValue(data.oil.value)} country={data.oil.country} unit="$" trend="neutral" />
              <ProgressBar value={getNum(data.oil)} max={150} status={getDimensionStatus(data, 'tail')} />
              <LabeledMetricRow label="粮食价格指数" value={formatValue(data.foodIndex.value)} country={data.foodIndex.country} trend="neutral" />
              <LabeledMetricRow label="ESG监管" value={formatValue(data.esgRegulation.value)} country={data.esgRegulation.country} trend="neutral" />
              <LabeledMetricRow label="黑天鹅事件" value={formatValue(data.blackSwan.value)} country={data.blackSwan.country} trend="neutral" />
            </div>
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
