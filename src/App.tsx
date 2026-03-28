// 投资监控仪表盘 - 入口文件
// 龙五负责

import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { MetricData, defaultData } from './data/marketData';

function App() {
  const [data] = useState<MetricData>(defaultData);
  const [lastUpdate] = useState<string>(new Date().toLocaleString());

  // 每小时自动刷新数据
  useEffect(() => {
    const interval = setInterval(() => {
      // 这里可以接入龙六的数据更新逻辑
      // 暂时使用默认数据
    }, 3600000); // 每小时刷新一次

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0D1117] min-h-screen">
      <Dashboard data={data} lastUpdate={lastUpdate} />
    </div>
  );
}

export default App;
