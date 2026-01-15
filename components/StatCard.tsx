
import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, change, isPositive }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl">
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold font-outfit text-black dark:text-white">{value}</h3>
        {change && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-black dark:text-white border border-gray-200 dark:border-gray-700`}>
            {isPositive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
