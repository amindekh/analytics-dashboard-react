/**
 * Main App Component - Analytics Dashboard
 * 
 * This is the root component that orchestrates all dashboard features:
 * - Metric cards displaying key performance indicators
 * - Interactive charts (line, bar, pie)
 * - Data table with sorting and filtering
 * - Dark mode support
 */

import DashboardLayout from './components/layout/DashboardLayout';
import MetricGrid from './components/metrics/MetricGrid';
import ChartRenderer from './components/charts/ChartRenderer';
import DataTable from './components/table/DataTable';
import { mockMetrics, mockChartData, mockTableData, mockTableColumns } from './data/mockData';

function App() {
  return (
    <DashboardLayout
      title="Analytics Dashboard"
      description="Real-time insights and performance metrics"
    >
      {/* Metrics Overview */}
      <MetricGrid metrics={mockMetrics} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {mockChartData.map((chart) => (
          <ChartRenderer key={chart.id} chartData={chart} />
        ))}
      </div>

      {/* Data Table Section */}
      <DataTable 
        columns={mockTableColumns} 
        data={mockTableData} 
        title="Product Sales Data"
      />
    </DashboardLayout>
  );
}

export default App;
