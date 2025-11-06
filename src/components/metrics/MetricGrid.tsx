/**
 * Grid layout for metric cards
 */

import MetricCard from './MetricCard';
import type { MetricCard as MetricCardType } from '../../types';

interface MetricGridProps {
  metrics: MetricCardType[];
}

export default function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metrics.map((metric) => (
        <MetricCard key={metric.id} metric={metric} />
      ))}
    </div>
  );
}

