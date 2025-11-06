/**
 * Custom hook for managing table filters and sorting
 */

import { useState, useMemo } from 'react';
import type { Filters, TableRow, TableColumn } from '../types';

export function useFilters(data: TableRow[], columns: TableColumn[]) {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    dateRange: { start: null, end: null },
    selectedColumns: [],
    sortBy: undefined,
  });

  // Filtered and sorted data
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchLower)
        )
      );
    }

    // Apply date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      result = result.filter((row) => {
        const dateColumns = columns.filter((col) => col.type === 'date');
        if (dateColumns.length === 0) return true;

        return dateColumns.some((col) => {
          const rowDate = new Date(row[col.key] as string);
          if (filters.dateRange.start && rowDate < filters.dateRange.start) {
            return false;
          }
          if (filters.dateRange.end && rowDate > filters.dateRange.end) {
            return false;
          }
          return true;
        });
      });
    }

    // Apply column filters
    if (filters.selectedColumns.length > 0) {
      // This is a simplified version - you can expand this based on your needs
      filters.selectedColumns.forEach((columnKey) => {
        const column = columns.find((col) => col.key === columnKey);
        if (column?.filterable) {
          // Add specific column filtering logic here
        }
      });
    }

    // Apply sorting
    if (filters.sortBy) {
      result.sort((a, b) => {
        const aValue = a[filters.sortBy!.column];
        const bValue = b[filters.sortBy!.column];

        if (aValue === bValue) return 0;

        const comparison = aValue > bValue ? 1 : -1;
        return filters.sortBy!.direction === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [data, columns, filters]);

  const updateFilters = (updates: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      dateRange: { start: null, end: null },
      selectedColumns: [],
      sortBy: undefined,
    });
  };

  return {
    filters,
    filteredData,
    updateFilters,
    clearFilters,
  };
}

