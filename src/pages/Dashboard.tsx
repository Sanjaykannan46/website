import React, { useMemo } from 'react';
import { DashboardStats } from '../components/DashboardStats';
import { TaskList } from '../components/TaskList';
import { Task, TaskFilter, TaskPriority } from '../types/Task';
import { getLocalDateString, isTaskOverdue } from '../utils/dateHelpers';
import { calculateDashboardMetrics, sortTasks } from '../utils/taskHelpers';

interface DashboardProps {
  tasks: Task[];
  categories: string[];
  searchQuery: string;
  onSelectStat: (filter: TaskFilter) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  tasks,
  categories,
  searchQuery,
  onSelectStat,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
}) => {
  const todayStr = getLocalDateString();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleTasks = useMemo(() => {
    if (!normalizedQuery) return tasks;
    return tasks.filter((t) =>
      t.title.toLowerCase().includes(normalizedQuery)
    );
  }, [tasks, normalizedQuery]);

  const metrics = useMemo(
    () => calculateDashboardMetrics(visibleTasks, todayStr),
    [visibleTasks, todayStr]
  );

  const overdueTasks = useMemo(
    () => sortTasks(visibleTasks.filter((t) => isTaskOverdue(t, todayStr))),
    [visibleTasks, todayStr]
  );

  const priorityBreakdown = useMemo(() => {
    const pending = visibleTasks.filter((t) => !t.completed);
    return {
      high: pending.filter((t) => t.priority === 'high').length,
      medium: pending.filter((t) => t.priority === 'medium').length,
      low: pending.filter((t) => t.priority === 'low').length,
    };
  }, [visibleTasks]);

  const categoryBreakdown = useMemo(() => {
    return categories
      .map((cat) => {
        const list = visibleTasks.filter((t) => t.category === cat);
        return {
          name: cat,
          total: list.length,
          completed: list.filter((t) => t.completed).length,
        };
      })
      .filter((item) => item.total > 0);
  }, [categories, visibleTasks]);

  return (
    <div className="space-y-8">
      <DashboardStats metrics={metrics} onSelectStat={onSelectStat} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Pending Priority Breakdown */}
        <section className="rounded-md border border-[#E5E5E5] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#171717]">
            Pending by Priority
          </h2>
          <p className="mt-0.5 text-xs text-[#737373]">
            Active workload distribution across priority levels.
          </p>

          <div className="mt-4 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
            <div className="flex items-center justify-between py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 text-[#171717]">
                <span className="h-2 w-2 rounded-full bg-[#171717]" />
                High Priority
              </span>
              <span className="font-medium tabular-nums text-[#171717]">
                {priorityBreakdown.high}
              </span>
            </div>
            <div className="flex items-center justify-between py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 text-[#525252]">
                <span className="h-2 w-2 rounded-full bg-[#737373]" />
                Medium Priority
              </span>
              <span className="font-medium tabular-nums text-[#171717]">
                {priorityBreakdown.medium}
              </span>
            </div>
            <div className="flex items-center justify-between py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 text-[#737373]">
                <span className="h-2 w-2 rounded-full border border-[#A3A3A3] bg-white" />
                Low Priority
              </span>
              <span className="font-medium tabular-nums text-[#171717]">
                {priorityBreakdown.low}
              </span>
            </div>
          </div>
        </section>

        {/* Category Overview */}
        <section className="rounded-md border border-[#E5E5E5] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#171717]">
            Tasks by Category
          </h2>
          <p className="mt-0.5 text-xs text-[#737373]">
            Completion ratio calculated from saved tasks.
          </p>

          {categoryBreakdown.length === 0 ? (
            <p className="mt-4 border-t border-[#E5E5E5] pt-4 text-xs text-[#737373]">
              No tasks recorded across categories yet.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
              {categoryBreakdown.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center justify-between py-2.5 text-xs"
                >
                  <span className="font-medium text-[#171717]">{cat.name}</span>
                  <span className="tabular-nums text-[#737373]">
                    {cat.completed} / {cat.total} done
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Overdue Tasks Section (only shown when overdue items exist) */}
      {overdueTasks.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#171717]">
              Overdue Tasks ({overdueTasks.length})
            </h2>
          </div>
          <TaskList
            tasks={overdueTasks}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
            onChangePriority={onChangePriority}
          />
        </section>
      )}
    </div>
  );
};
