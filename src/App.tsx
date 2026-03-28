// 投资监控仪表盘 - 入口文件
// 龙五负责

import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { MetricData, defaultData } from './data/marketData';

function App() {
  const [data, setData] = useState<MetricData>(defaultData);
  const [lastUpdate, setLastUpdate] = useState<string>(new Date().toLocaleString());
  const [loading, setLoading] = useState<boolean>(true);

  // 获取实时数据
  useEffect(() => {
    const fetchData = async () => {
      try {
        // 开发环境用本地脚本，生产环境用API
        const isDev = window.location.hostname === 'localhost' || window.location.hostname.includes('127.0.0.1');
        
        let marketData;
        
        if (isDev) {
          // 开发环境：直接运行Python脚本（这里用模拟数据演示API调用）
          marketData = defaultData;
        } else {
          // 生产环境：从API获取
          const response = await fetch('/api/market-data');
          const result = await response.json();
          marketData = result.data;
        }
        
        if (marketData) {
          setData({ ...defaultData, ...marketData } as MetricData);
          setLastUpdate(new Date().toLocaleString());
        }
      } catch (error) {
        console.error('获取数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // 每小时自动刷新数据
    const interval = setInterval(fetchData, 3600000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0D1117] min-h-screen">
      {loading ? (
        <div className="flex items-center justify-center h-screen">
          <div className="text-[#8B949E]">加载中...</div>
        </div>
      ) : (
        <Dashboard data={data} lastUpdate={lastUpdate} />
      )}
    </div>
  );
}

export default App;
