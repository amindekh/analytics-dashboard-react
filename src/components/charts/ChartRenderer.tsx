/**
 * Chart Renderer - dynamically renders the appropriate chart type
 */

import LineChart from './LineChart';
import BarChart from './BarChart';
import PieChart from './PieChart';
import type { ChartData } from '../../types';

interface ChartRendererProps {
  chartData: ChartData;
}

export default function ChartRenderer({ chartData }: ChartRendererProps) {
  switch (chartData.type) {
    case 'line':
      return <LineChart data={chartData} />;
    case 'bar':
      return <BarChart data={chartData} />;
    case 'pie':
      return <PieChart data={chartData} />;
    default:
      return <LineChart data={chartData} />;
  }
}

