// 投资监控仪表盘 - 入口文件
// 龙五负责

import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { MetricData, defaultData } from './data/marketData';

function App() {
  const [data] = useState<MetricData>(defaultData);
  const [lastUpdate] = useState<string>(new Date().toLocaleString());

  // 模拟数据更新（龙六的数据更新逻辑接入后可以替换）
  useEffect(() => {
    const interval = setInterval(() => {
      // 这里可以接入龙六的数据更新逻辑
      // 暂时不做自动刷新
    }, 60000); // 每分钟检查一次

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0D1117] min-h-screen">
      <Dashboard data={data} lastUpdate={lastUpdate} />
    </div>
  );
}

export default App;
