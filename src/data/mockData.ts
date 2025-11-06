/**
 * Mock data for the Analytics Dashboard
 * In a real application, this would come from an API
 */

import type { MetricCard, ChartData, TableRow, TableColumn } from '../types';

// ============================================================================
// Mock Metric Cards
// ============================================================================

export const mockMetrics: MetricCard[] = [
  {
    id: '1',
    title: 'Total Revenue',
    value: '$45,231',
    change: 12.5,
    trend: 'up',
    description: 'vs last month',
  },
  {
    id: '2',
    title: 'Active Users',
    value: '2,350',
    change: 8.2,
    trend: 'up',
    description: 'vs last week',
  },
  {
    id: '3',
    title: 'Conversion Rate',
    value: '3.2%',
    change: -2.1,
    trend: 'down',
    description: 'vs last month',
  },
  {
    id: '4',
    title: 'Avg. Session Duration',
    value: '4m 32s',
    change: 5.7,
    trend: 'up',
    description: 'vs last week',
  },
];

// ============================================================================
// Mock Chart Data
// ============================================================================

export const mockRevenueData: ChartData = {
  id: 'revenue',
  title: 'Revenue Overview',
  type: 'line',
  data: [
    { date: '2024-01-01', value: 12000 },
    { date: '2024-01-02', value: 15000 },
    { date: '2024-01-03', value: 18000 },
    { date: '2024-01-04', value: 14000 },
    { date: '2024-01-05', value: 22000 },
    { date: '2024-01-06', value: 25000 },
    { date: '2024-01-07', value: 28000 },
    { date: '2024-01-08', value: 30000 },
    { date: '2024-01-09', value: 27000 },
    { date: '2024-01-10', value: 32000 },
    { date: '2024-01-11', value: 35000 },
    { date: '2024-01-12', value: 38000 },
    { date: '2024-01-13', value: 34000 },
    { date: '2024-01-14', value: 40000 },
    { date: '2024-01-15', value: 45000 },
  ],
  color: '#3b82f6',
};

export const mockUserActivityData: ChartData = {
  id: 'users',
  title: 'User Activity',
  type: 'bar',
  data: [
    { date: 'Mon', value: 400, label: 'Monday' },
    { date: 'Tue', value: 300, label: 'Tuesday' },
    { date: 'Wed', value: 500, label: 'Wednesday' },
    { date: 'Thu', value: 450, label: 'Thursday' },
    { date: 'Fri', value: 600, label: 'Friday' },
    { date: 'Sat', value: 550, label: 'Saturday' },
    { date: 'Sun', value: 480, label: 'Sunday' },
  ],
  color: '#10b981',
};

export const mockCategoryData: ChartData = {
  id: 'categories',
  title: 'Sales by Category',
  type: 'pie',
  data: [
    { date: 'Electronics', value: 45000, label: 'Electronics' },
    { date: 'Clothing', value: 28000, label: 'Clothing' },
    { date: 'Food', value: 32000, label: 'Food' },
    { date: 'Books', value: 15000, label: 'Books' },
    { date: 'Other', value: 12000, label: 'Other' },
  ],
  color: '#8b5cf6',
};

export const mockChartData: ChartData[] = [
  mockRevenueData,
  mockUserActivityData,
  mockCategoryData,
];

// ============================================================================
// Mock Table Data
// ============================================================================

export const mockTableColumns: TableColumn[] = [
  { key: 'id', label: 'ID', type: 'string', sortable: true },
  { key: 'product', label: 'Product', type: 'string', sortable: true, filterable: true },
  { key: 'category', label: 'Category', type: 'string', sortable: true, filterable: true },
  { key: 'price', label: 'Price', type: 'number', sortable: true },
  { key: 'sales', label: 'Sales', type: 'number', sortable: true },
  { key: 'stock', label: 'Stock', type: 'number', sortable: true },
  { key: 'status', label: 'Status', type: 'string', filterable: true },
  { key: 'date', label: 'Date', type: 'date', sortable: true },
];

export const mockTableData: TableRow[] = [
  {
    id: '1',
    product: 'Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    sales: 1250,
    stock: 45,
    status: 'In Stock',
    date: '2024-01-15',
  },
  {
    id: '2',
    product: 'Cotton T-Shirt',
    category: 'Clothing',
    price: 29.99,
    sales: 3200,
    stock: 120,
    status: 'In Stock',
    date: '2024-01-14',
  },
  {
    id: '3',
    product: 'Laptop Stand',
    category: 'Electronics',
    price: 79.99,
    sales: 850,
    stock: 12,
    status: 'Low Stock',
    date: '2024-01-13',
  },
  {
    id: '4',
    product: 'Coffee Maker',
    category: 'Food',
    price: 149.99,
    sales: 2100,
    stock: 0,
    status: 'Out of Stock',
    date: '2024-01-12',
  },
  {
    id: '5',
    product: 'JavaScript Book',
    category: 'Books',
    price: 39.99,
    sales: 580,
    stock: 85,
    status: 'In Stock',
    date: '2024-01-11',
  },
  {
    id: '6',
    product: 'Running Shoes',
    category: 'Clothing',
    price: 129.99,
    sales: 1750,
    stock: 30,
    status: 'In Stock',
    date: '2024-01-10',
  },
  {
    id: '7',
    product: 'Smart Watch',
    category: 'Electronics',
    price: 299.99,
    sales: 920,
    stock: 8,
    status: 'Low Stock',
    date: '2024-01-09',
  },
  {
    id: '8',
    product: 'Desk Chair',
    category: 'Other',
    price: 249.99,
    sales: 450,
    stock: 15,
    status: 'In Stock',
    date: '2024-01-08',
  },
];

