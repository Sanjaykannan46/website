import React from 'react';
import { CheckSquare, Plus } from 'lucide-react';
import { Task, TaskPriority } from '../types/Task';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  onAddNew?: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  emptyTitle = 'No tasks found',
  emptyDescription = 'Add a task or adjust your filters to view tasks.',
  onAddNew,
}) => {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-[#E5E5E5] bg-white px-6 py-10 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] bg-white text-[#737373]">
          <CheckSquare className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <h3 className="mt-3 text-sm font-medium text-[#171717]">
          {emptyTitle}
        </h3>
        {emptyDescription && (
          <p className="mt-1 max-w-xs text-xs text-[#737373]">
            {emptyDescription}
          </p>
        )}
        {onAddNew && (
          <button
            type="button"
            onClick={onAddNew}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E]"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Add Task</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onChangePriority={onChangePriority}
        />
      ))}
    </div>
  );
};
