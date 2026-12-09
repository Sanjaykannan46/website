import React from 'react';
import { Calendar, Check, Clock, Pencil, Trash2 } from 'lucide-react';
import { Task, TaskPriority } from '../types/Task';
import {
  formatDueTime,
  formatShortDate,
  isTaskOverdue,
} from '../utils/dateHelpers';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
}

const PRIORITY_DOT_CLASSES: Record<TaskPriority, string> = {
  high: 'bg-[#171717]',
  medium: 'bg-[#737373]',
  low: 'border border-[#A3A3A3] bg-white',
};

const PRIORITY_TEXT_CLASSES: Record<TaskPriority, string> = {
  high: 'border-[#D4D4D4] bg-[#F5F5F5] font-medium text-[#171717]',
  medium: 'border-[#E5E5E5] bg-white text-[#525252]',
  low: 'border-[#E5E5E5] bg-white text-[#737373]',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
}) => {
  const overdue = isTaskOverdue(task);
  const formattedDue = formatShortDate(task.dueDate);
  const formattedTime = formatDueTime(task.dueTime);

  return (
    <div
      className={`group flex items-start justify-between gap-3 rounded-md border border-[#E5E5E5] px-4 py-3.5 transition-colors ${
        task.completed ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]'
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        {/* Completion Checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] ${
            task.completed
              ? 'border-[#2E7D32] bg-[#2E7D32] text-white'
              : 'border-[#D4D4D4] bg-white hover:border-[#171717]'
          }`}
        >
          {task.completed && <Check className="h-3 w-3" strokeWidth={2.5} />}
        </button>

        {/* Task Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-sm font-medium leading-snug ${
                task.completed
                  ? 'text-[#737373] line-through'
                  : 'text-[#171717]'
              }`}
            >
              {task.title}
            </h3>
            {task.completed && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2E7D32]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D32]" />
                Completed
              </span>
            )}
          </div>

          {task.description && (
            <p
              className={`mt-1 text-xs leading-relaxed ${
                task.completed ? 'text-[#A3A3A3]' : 'text-[#737373]'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Metadata Row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            {/* Inline Priority Selector */}
            <div
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 ${
                PRIORITY_TEXT_CLASSES[task.priority]
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  PRIORITY_DOT_CLASSES[task.priority]
                }`}
                aria-hidden="true"
              />
              <select
                aria-label={`Priority for ${task.title}`}
                value={task.priority}
                onChange={(e) =>
                  onChangePriority(task.id, e.target.value as TaskPriority)
                }
                className="cursor-pointer bg-transparent text-[11px] focus:outline-none"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            {/* Category Tag */}
            <span className="rounded border border-[#E5E5E5] bg-white px-2 py-0.5 text-[11px] text-[#737373]">
              {task.category}
            </span>

            {/* Due Date */}
            <span
              className={`inline-flex items-center gap-1 tabular-nums text-[11px] ${
                overdue ? 'font-medium text-[#171717]' : 'text-[#737373]'
              }`}
            >
              <Calendar className="h-3 w-3" strokeWidth={1.75} />
              <span>{formattedDue}</span>
              {overdue && (
                <span className="rounded border border-[#D4D4D4] bg-[#F5F5F5] px-1.5 py-0 text-[10px] font-medium text-[#171717]">
                  Overdue
                </span>
              )}
            </span>

            {/* Due Time */}
            {formattedTime && (
              <span className="inline-flex items-center gap-1 tabular-nums text-[11px] text-[#737373]">
                <Clock className="h-3 w-3" strokeWidth={1.75} />
                <span>{formattedTime}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          className="rounded p-1.5 text-[#737373] transition-colors hover:bg-[#F5F5F5] hover:text-[#171717]"
        >
          <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete "${task.title}"`}
          className="rounded p-1.5 text-[#737373] transition-colors hover:bg-[#F5F5F5] hover:text-[#171717]"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
};
