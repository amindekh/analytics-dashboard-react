/**
 * Metric Card component for displaying key performance indicators
 * Shows a title, value, change percentage, and trend indicator
 */

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { MetricCard as MetricCardType } from '../../types';

interface MetricCardProps {
  metric: MetricCardType;
}

export default function MetricCard({ metric }: MetricCardProps) {
  const getTrendIcon = () => {
    switch (metric.trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />;
      case 'down':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getTrendColor = () => {
    switch (metric.trend) {
      case 'up':
        return 'text-green-600 dark:text-green-400';
      case 'down':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {metric.title}
        </h3>
        {metric.icon && (
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <span className="text-blue-600 dark:text-blue-400">{metric.icon}</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {metric.value}
        </p>
      </div>

      {/* Change and Description */}
      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-1 ${getTrendColor()}`}>
          {getTrendIcon()}
          <span className="text-sm font-medium">
            {Math.abs(metric.change)}%
          </span>
        </div>
        {metric.description && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {metric.description}
          </span>
        )}
      </div>
    </div>
  );
}

