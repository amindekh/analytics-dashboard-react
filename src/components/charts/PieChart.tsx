/**
 * Pie Chart component using Recharts
 */

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useDarkMode } from '../../hooks/useDarkMode';
import type { ChartData } from '../../types';

interface PieChartProps {
  data: ChartData;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function PieChart({ data }: PieChartProps) {
  const isDark = useDarkMode();
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-300">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {data.title}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsPieChart>
          <Pie
            data={data.data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ label, percent }) => `${label}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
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
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

