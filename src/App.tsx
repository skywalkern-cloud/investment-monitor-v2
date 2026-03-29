// 投资监控仪表盘 - 入口文件
// 龙五负责

import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { MetricData, defaultData, CountryTag } from './data/marketData';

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
          // 合并默认数据和实时数据
          setData({ ...defaultData, ...formatApiData(apiData) } as MetricData);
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
    const formatApiData = (apiData: any): Partial<MetricData> => {
      const formatted: any = {};
      
      // 定义所有可用的字段映射
      const fieldMap: {[key: string]: string} = {
        'shanghai': 'shanghai',
        'szindex': 'szindex',
        'chinese': 'chinese',
        'gdp': 'gdp',
        'cpi': 'cpi',
        'pmi': 'pmi',
        'interest': 'interest',
        'cny': 'cny',
        'oil': 'oil'
      };
      
      // 遍历所有字段
      Object.keys(fieldMap).forEach(key => {
        if (apiData[key] !== undefined && apiData[key] !== null && apiData[key] !== "NA") {
          // 根据指标类型确定国家标签
          let country: CountryTag = '🇨🇳';
          if (['oil'].includes(key)) country = '🌐';
          formatted[key] = { value: apiData[key], country };
        } else {
          // 未获取到的数据显示NA
          let country: CountryTag = '🇨🇳';
          if (['oil'].includes(key)) country = '🌐';
          formatted[key] = { value: "NA" as any, country };
        }
      });
      
      return formatted;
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
