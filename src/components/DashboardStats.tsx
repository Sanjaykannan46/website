import React from 'react';
import { DashboardMetrics, TaskFilter } from '../types/Task';

interface DashboardStatsProps {
  metrics: DashboardMetrics;
  onSelectStat?: (filter: TaskFilter) => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  metrics,
  onSelectStat,
}) => {
  const cards: Array<{
    label: string;
    value: number;
    helper: string;
    filter: TaskFilter;
    indicatorColor?: string;
  }> = [
    {
      label: 'Total Tasks',
      value: metrics.total,
      helper: 'All saved tasks',
      filter: 'all',
    },
    {
      label: 'Completed Tasks',
      value: metrics.completed,
      helper: 'Finished items',
      filter: 'completed',
      indicatorColor: 'bg-[#2E7D32]',
    },
    {
      label: 'Pending Tasks',
      value: metrics.pending,
      helper: 'Remaining items',
      filter: 'pending',
    },
    {
      label: 'Overdue Tasks',
      value: metrics.overdue,
      helper: metrics.overdue > 0 ? 'Past due date' : 'All up to date',
      filter: 'overdue',
      indicatorColor: metrics.overdue > 0 ? 'bg-[#171717]' : 'bg-[#D4D4D4]',
    },
  ];

  return (
    <section aria-label="Task statistics overview">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <button
            key={card.label}
            type="button"
            onClick={() => onSelectStat?.(card.filter)}
            className="flex flex-col justify-between rounded-md border border-[#E5E5E5] bg-white p-4 text-left transition-colors hover:bg-[#F5F5F5]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717]"
          >
            <div className="flex w-full items-center justify-between">
              <span className="text-xs font-medium text-[#737373]">
                {card.label}
              </span>
              {card.indicatorColor && (
                <span
                  className={`h-2 w-2 rounded-full ${card.indicatorColor}`}
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="mt-3">
              <span className="text-2xl font-semibold tabular-nums tracking-tight text-[#171717]">
                {card.value}
              </span>
              <p className="mt-1 text-xs text-[#737373]">{card.helper}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
