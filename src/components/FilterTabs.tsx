import React from 'react';
import { TaskFilter } from '../types/Task';

interface FilterTabsProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  counts: Record<TaskFilter, number>;
  categories?: string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

const FILTER_OPTIONS: Array<{ id: TaskFilter; label: string }> = [
  { id: 'all', label: 'All Tasks' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'Pending' },
  { id: 'high', label: 'High Priority' },
  { id: 'overdue', label: 'Overdue' },
];

export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
  counts,
  categories,
  selectedCategory = 'all',
  onCategoryChange,
}) => {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E5E5E5] pb-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="tablist"
        aria-label="Task filters"
        className="flex flex-wrap items-center gap-1.5"
      >
        {FILTER_OPTIONS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#171717] text-white'
                  : 'border border-[#E5E5E5] bg-white text-[#737373] hover:bg-[#F5F5F5] hover:text-[#171717]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`tabular-nums ${
                  isActive ? 'text-white/80' : 'text-[#737373]'
                }`}
              >
                {counts[tab.id]}
              </span>
            </button>
          );
        })}
      </div>

      {categories && onCategoryChange && (
        <div className="flex shrink-0 items-center gap-2">
          <label
            htmlFor="category-filter-select"
            className="text-xs text-[#737373]"
          >
            Category:
          </label>
          <select
            id="category-filter-select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="h-8 rounded-md border border-[#E5E5E5] bg-white px-2.5 text-xs text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};
