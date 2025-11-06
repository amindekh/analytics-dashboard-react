/**
 * Core TypeScript interfaces and types for the Analytics Dashboard
 * This file centralizes all data structures used throughout the application
 */

// ============================================================================
// Dashboard Data Types
// ============================================================================

/**
 * Represents a single data point in time series data
 */
export interface DataPoint {
  date: string;
  value: number;
  label?: string;
}

/**
 * Represents a metric card with key performance indicators
 */
export interface MetricCard {
  id: string;
  title: string;
  value: string | number;
  change: number; // Percentage change (can be negative)
  trend: 'up' | 'down' | 'neutral';
  icon?: string;
  description?: string;
}

/**
 * Represents a chart configuration
 */
export interface ChartData {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'area';
  data: DataPoint[];
  color?: string;
}

/**
 * Represents a table row in the data table
 */
export interface TableRow {
  id: string;
  [key: string]: string | number | boolean;
}

/**
 * Represents a column definition for the data table
 */
export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  type?: 'string' | 'number' | 'date' | 'boolean';
}

/**
 * Filter options for the data table
 */
export interface FilterOption {
  key: string;
  value: string | number;
  label: string;
}

/**
 * Date range filter
 */
export interface DateRange {
  start: Date | null;
  end: Date | null;
}

/**
 * Active filters state
 */
export interface Filters {
  search: string;
  dateRange: DateRange;
  selectedColumns: string[];
  sortBy?: {
    column: string;
    direction: 'asc' | 'desc';
  };
}

/**
 * Theme mode
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Dashboard configuration
 */
export interface DashboardConfig {
  title: string;
  description?: string;
  refreshInterval?: number; // in milliseconds
}

