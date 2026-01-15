
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PORTFOLIO_HISTORY } from '../constants';

interface PortfolioChartProps {
  isDarkMode?: boolean;
}

const PortfolioChart: React.FC<PortfolioChartProps> = ({ isDarkMode = false }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold font-outfit text-black dark:text-white">Portfolio Performance</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Value of staked assets over time</p>
        </div>
        <div className="flex gap-2">
          {['1D', '1W', '1M', '1Y'].map(t => (
            <button key={t} className={`px-3 py-1 text-xs rounded-md transition-colors ${t === '1W' ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={PORTFOLIO_HISTORY}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isDarkMode ? "#ffffff" : "#000000"} stopOpacity={0.1}/>
                <stop offset="95%" stopColor={isDarkMode ? "#ffffff" : "#000000"} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#27272a" : "#e5e7eb"} />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
            <YAxis hide domain={['dataMin - 5000', 'dataMax + 5000']} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: isDarkMode ? '#18181b' : '#ffffff', 
                border: isDarkMode ? '1px solid #27272a' : '1px solid #e5e7eb', 
                borderRadius: '8px', 
                color: isDarkMode ? '#ffffff' : '#000000' 
              }}
              itemStyle={{ color: isDarkMode ? '#ffffff' : '#000000' }}
            />
            <Area type="monotone" dataKey="value" stroke={isDarkMode ? "#ffffff" : "#000000"} strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioChart;
