// 投资监控仪表盘 - 维度卡片组件 v3
// 龙五负责 - 增加炫酷效果 + 技术指标国家标签

import React from 'react';
import { motion } from 'framer-motion';
import { AlertStatus } from '../data/marketData';

interface DimensionCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
  alertStatus: AlertStatus;
}

const statusConfig = {
  green: {
    border: 'border-l-green-500',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.2)]',
    hoverGlow: 'hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]',
    hoverBorder: 'hover:border-green-500',
    badge: 'bg-green-500/20 text-green-400 border-green-500/30',
    badgeText: '正常',
  },
  yellow: {
    border: 'border-l-yellow-500',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.2)]',
    hoverGlow: 'hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]',
    hoverBorder: 'hover:border-yellow-500',
    badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    badgeText: '关注',
  },
  orange: {
    border: 'border-l-orange-500',
    glow: 'shadow-[0_0_20px_rgba(249,115,22,0.2)]',
    hoverGlow: 'hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]',
    hoverBorder: 'hover:border-orange-500',
    badge: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    badgeText: '警告',
  },
  red: {
    border: 'border-l-red-500',
    glow: 'shadow-[0_0_20px_rgba(239,68,68,0.2)]',
    hoverGlow: 'hover:shadow-[0_0_40px_rgba(239,68,68,0.4)]',
    hoverBorder: 'hover:border-red-500',
    badge: 'bg-red-500/20 text-red-400 border-red-500/30',
    badgeText: '危险',
  },
};

export const DimensionCard: React.FC<DimensionCardProps> = ({
  title,
  icon,
  children,
  alertStatus,
}) => {
  const config = statusConfig[alertStatus];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`
        bg-[#161B22] border border-[#30363D] rounded-lg p-4
        ${config.border} ${config.glow} ${config.hoverGlow} ${config.hoverBorder}
        transition-all duration-300
      `}
    >
      {/* 卡片头部 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <motion.span 
            className="text-2xl"
            whileHover={{ scale: 1.2, rotate: 5 }}
          >
            {icon}
          </motion.span>
          <h3 className="text-[#E6EDF3] font-semibold text-lg">{title}</h3>
        </div>
        <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${config.badge}`}>
          {config.badgeText}
        </span>
      </div>
      
      {/* 卡片内容 */}
      <div className="text-[#8B949E]">
        {children}
      </div>
    </motion.div>
  );
};

// 指标行组件
interface MetricRowProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export const MetricRow: React.FC<MetricRowProps> = ({
  label,
  value,
  unit = '',
  trend,
}) => {
  const trendStyles = {
    up: { icon: '↑', color: 'text-green-400' },
    down: { icon: '↓', color: 'text-red-400' },
    neutral: { icon: '', color: 'text-[#8B949E]' },
  };
  
  const trendStyle = trend ? trendStyles[trend] : trendStyles.neutral;
  
  return (
    <div className="flex justify-between items-center py-2 border-b border-[#30363D] last:border-0 hover:bg-[#1C2128]/50 px-1 -mx-1 rounded transition-colors">
      <span className="text-[#8B949E] text-sm">{label}</span>
      <div className="flex items-center gap-1">
        {trend !== 'neutral' && trend && (
          <motion.span 
            className={`text-sm ${trendStyle.color}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {trendStyle.icon}
          </motion.span>
        )}
        <span className="font-mono font-semibold text-[#E6EDF3]">
          {value}{unit}
        </span>
      </div>
    </div>
  );
};

// 进度条组件
interface ProgressBarProps {
  value: number;
  max?: number;
  status?: AlertStatus;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  status = 'green',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const statusGradients = {
    green: 'from-green-500 to-emerald-400',
    yellow: 'from-yellow-500 to-amber-400',
    orange: 'from-orange-500 to-red-400',
    red: 'from-red-500 to-pink-400',
  };

  return (
    <div className="w-full h-2 bg-[#30363D] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`h-full bg-gradient-to-r ${statusGradients[status]} rounded-full`}
      />
    </div>
  );
};

// 状态标签组件
interface StatusBadgeProps {
  status: AlertStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusConfig[status].badge}`}>
      {statusConfig[status].badgeText}
    </span>
  );
};

// 通用带国家标签的指标行组件
interface LabeledMetricRowProps {
  label: string;
  value: number | string | "NA";
  country: '🇨🇳' | '🇺🇸' | '🌐';
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export const LabeledMetricRow: React.FC<LabeledMetricRowProps> = ({
  label,
  value,
  country,
  unit = '',
  trend,
}) => {
  const trendStyles = {
    up: { icon: '↑', color: 'text-green-400' },
    down: { icon: '↓', color: 'text-red-400' },
    neutral: { icon: '', color: 'text-[#8B949E]' },
  };
  
  const trendStyle = trend ? trendStyles[trend] : trendStyles.neutral;
  
  return (
    <div className="flex justify-between items-center py-2 border-b border-[#30363D] last:border-0 hover:bg-[#1C2128]/50 px-1 -mx-1 rounded transition-colors">
      <div className="flex items-center gap-2">
        <span className="text-[#8B949E] text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {trend !== 'neutral' && trend && (
          <motion.span 
            className={`text-sm ${trendStyle.color}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {trendStyle.icon}
          </motion.span>
        )}
        <span className="font-mono font-semibold text-[#E6EDF3]">
          {value}{unit}
        </span>
        <span className="text-sm">{country}</span>
      </div>
    </div>
  );
};

// 技术指标行组件（带国家标签）
interface TechMetricRowProps {
  label: string;
  value: number | "NA";
  country: '🇨🇳' | '🇺🇸' | '🌐';
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export const TechMetricRow: React.FC<TechMetricRowProps> = ({
  label,
  value,
  country,
  unit = '',
  trend,
}) => {
  const trendStyles = {
    up: { icon: '↑', color: 'text-green-400' },
    down: { icon: '↓', color: 'text-red-400' },
    neutral: { icon: '', color: 'text-[#8B949E]' },
  };
  
  const trendStyle = trend ? trendStyles[trend] : trendStyles.neutral;
  
  // 格式化显示值
  const displayValue = value === "NA" ? "NA" : (typeof value === 'number' ? value : value);
  
  return (
    <div className="flex justify-between items-center py-2 border-b border-[#30363D] last:border-0 hover:bg-[#1C2128]/50 px-1 -mx-1 rounded transition-colors">
      <span className="text-[#8B949E] text-sm">{label}</span>
      <div className="flex items-center gap-2">
        {trend !== 'neutral' && trend && (
          <motion.span 
            className={`text-sm ${trendStyle.color}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {trendStyle.icon}
          </motion.span>
        )}
        <span className="font-mono font-semibold text-[#E6EDF3]">
          {displayValue}{unit}
        </span>
        <span className="text-sm">{country}</span>
      </div>
    </div>
  );
};
