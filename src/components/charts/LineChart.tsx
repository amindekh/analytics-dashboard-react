/**
 * Line Chart component using Recharts
 */

import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDarkMode } from '../../hooks/useDarkMode';
import type { ChartData } from '../../types';

interface LineChartProps {
  data: ChartData;
}

export default function LineChart({ data }: LineChartProps) {
  const isDark = useDarkMode();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-300">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {data.title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsLineChart data={data.data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis 
            dataKey="date" 
            tickFormatter={formatDate}
            className="text-gray-600 dark:text-gray-400"
          />
          <YAxis className="text-gray-600 dark:text-gray-400" />
          <Tooltip 
            contentStyle={{
              backgroundColor: isDark 
                ? 'rgba(31, 41, 55, 0.95)' 
                : 'rgba(255, 255, 255, 0.95)',
              border: isDark
                ? '1px solid #374151'
                : '1px solid #e5e7eb',
              borderRadius: '0.5rem',
              color: isDark ? '#f3f4f6' : '#374151',
            }}
            labelStyle={{ 
              color: isDark ? '#f3f4f6' : '#374151',
              fontWeight: '600',
            }}
            itemStyle={{
              color: isDark ? '#d1d5db' : '#4b5563',
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={data.color || '#3b82f6'} 
            strokeWidth={2}
            dot={{ fill: data.color || '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}

