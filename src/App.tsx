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
        // 从静态JSON文件获取数据（可由GitHub Actions定时更新）
        const response = await fetch('/data/market-data.json');
        const result = await response.json();
        
        if (result.data) {
          // 将API数据格式转换为组件期望的格式
          const apiData = result.data;
          // 用真实数据替换全部字段（真实数据覆盖，否则为NA）
          setData(formatApiData(apiData));
          setLastUpdate(result.timestamp || new Date().toLocaleString());
        }
      } catch (error) {
        console.error('获取数据失败:', error);
        // 使用默认数据
      } finally {
        setLoading(false);
      }
    };

    // 格式化API数据为组件格式
    // 关键：先设置所有字段为NA，再只覆盖有真实数据的字段
    const formatApiData = (apiData: any): MetricData => {
      // 从defaultData深拷贝
      const result = JSON.parse(JSON.stringify(defaultData));
      
      // 真实数据源的字段
      const realDataFields = ['gdp', 'cpi', 'pmi', 'interest', 'cny', 'oil'];
      
      // 首先将所有字段设置为NA（遍历result的所有key）
      Object.keys(result).forEach(key => {
        (result as any)[key] = { value: "NA", country: (result as any)[key].country };
      });
      
      // 然后用真实数据覆盖
      realDataFields.forEach(key => {
        if (apiData[key] !== undefined && apiData[key] !== null && apiData[key] !== "NA") {
          (result as any)[key] = { value: apiData[key], country: key === 'oil' ? '🌐' : '🇨🇳' };
        }
      });
      
      return result;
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
