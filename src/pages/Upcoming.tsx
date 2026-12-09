import React, { useMemo } from 'react';
import { TaskList } from '../components/TaskList';
import { Task, TaskPriority } from '../types/Task';
import { filterAndSortTasks } from '../utils/taskHelpers';

interface UpcomingProps {
  tasks: Task[];
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onOpenAddModal: () => void;
}

export const Upcoming: React.FC<UpcomingProps> = ({
  tasks,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onOpenAddModal,
}) => {
  const upcomingTasks = useMemo(
    () => filterAndSortTasks(tasks, { filter: 'upcoming', searchQuery }),
    [tasks, searchQuery]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
        <p className="text-xs text-[#737373]">
          Scheduled tasks due after today, sorted chronologically.
        </p>
        <span className="text-xs tabular-nums text-[#737373]">
          {upcomingTasks.length} scheduled
        </span>
      </div>

      <TaskList
        tasks={upcomingTasks}
        onToggleComplete={onToggleComplete}
        onEdit={onEdit}
        onDelete={onDelete}
        onChangePriority={onChangePriority}
        emptyTitle="No upcoming tasks"
        emptyDescription="Schedule tasks for future dates to plan ahead."
        onAddNew={onOpenAddModal}
      />
    </div>
  );
};
