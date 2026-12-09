import React, { useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import { TaskList } from '../components/TaskList';
import { Task, TaskPriority } from '../types/Task';
import { filterAndSortTasks } from '../utils/taskHelpers';

interface CompletedProps {
  tasks: Task[];
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onClearCompleted: () => void;
}

export const Completed: React.FC<CompletedProps> = ({
  tasks,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onClearCompleted,
}) => {
  const completedTasks = useMemo(
    () => filterAndSortTasks(tasks, { filter: 'completed', searchQuery }),
    [tasks, searchQuery]
  );

  const totalCompletedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
        <p className="text-xs text-[#737373]">
          {completedTasks.length} completed{' '}
          {completedTasks.length === 1 ? 'task' : 'tasks'}
        </p>
        {totalCompletedCount > 0 && (
          <button
            type="button"
            onClick={onClearCompleted}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5]"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Clear Completed</span>
          </button>
        )}
      </div>

      <TaskList
        tasks={completedTasks}
        onToggleComplete={onToggleComplete}
        onEdit={onEdit}
        onDelete={onDelete}
        onChangePriority={onChangePriority}
        emptyTitle="No completed tasks"
        emptyDescription="Tasks you mark as done will appear here."
      />
    </div>
  );
};
