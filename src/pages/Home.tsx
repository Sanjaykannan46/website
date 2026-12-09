import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, Plus } from 'lucide-react';
import { DailyProgress } from '../components/DailyProgress';
import { TaskList } from '../components/TaskList';
import { NavSection, Task, TaskPriority } from '../types/Task';
import {
  formatDueTime,
  formatShortDate,
  getLocalDateString,
  isTodayDate,
  isUpcomingDate,
} from '../utils/dateHelpers';
import { calculateDailyProgress, sortTasks } from '../utils/taskHelpers';

interface HomeProps {
  tasks: Task[];
  searchQuery: string;
  onQuickAdd: (title: string) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onOpenAddModal: () => void;
  onNavigate: (section: NavSection) => void;
}

const PRIORITY_DOT: Record<TaskPriority, string> = {
  high: 'bg-[#171717]',
  medium: 'bg-[#737373]',
  low: 'border border-[#A3A3A3] bg-white',
};

export const Home: React.FC<HomeProps> = ({
  tasks,
  searchQuery,
  onQuickAdd,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onOpenAddModal,
  onNavigate,
}) => {
  const [quickTitle, setQuickTitle] = useState('');
  const todayStr = getLocalDateString();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const dailyProgress = useMemo(
    () => calculateDailyProgress(tasks, todayStr),
    [tasks, todayStr]
  );

  const todaysTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (!isTodayDate(task.dueDate, todayStr)) return false;
      if (normalizedQuery && !task.title.toLowerCase().includes(normalizedQuery)) {
        return false;
      }
      return true;
    });
    return sortTasks(filtered);
  }, [tasks, todayStr, normalizedQuery]);

  const upcomingPreview = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (task.completed || !isUpcomingDate(task.dueDate, todayStr)) {
        return false;
      }
      if (normalizedQuery && !task.title.toLowerCase().includes(normalizedQuery)) {
        return false;
      }
      return true;
    });
    return sortTasks(filtered).slice(0, 5);
  }, [tasks, todayStr, normalizedQuery]);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickTitle.trim();
    if (!trimmed) return;
    onQuickAdd(trimmed);
    setQuickTitle('');
  };

  return (
    <div className="space-y-8">
      {/* Today's Planner Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#171717]">
            Your Tasks for Today
          </h2>
          <span className="text-xs tabular-nums text-[#737373]">
            {todaysTasks.length} {todaysTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        {/* Daily Progress Bar */}
        <DailyProgress progress={dailyProgress} />

        {/* Quick Add Input */}
        <form
          onSubmit={handleQuickSubmit}
          className="flex items-center gap-2 rounded-md border border-[#E5E5E5] bg-white p-1.5 focus-within:border-[#171717]"
        >
          <input
            type="text"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder="Quick add a task for today (press Enter)..."
            aria-label="Quick add a task for today"
            className="h-8 flex-1 bg-transparent px-2.5 text-sm text-[#171717] placeholder-[#737373] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!quickTitle.trim()}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded bg-[#171717] px-3 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Add</span>
          </button>
        </form>

        {/* Today's To-Do List */}
        <TaskList
          tasks={todaysTasks}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onChangePriority={onChangePriority}
          emptyTitle={
            normalizedQuery
              ? 'No matching tasks for today'
              : 'Your day is clear. Add a task to get started.'
          }
          emptyDescription=""
          onAddNew={onOpenAddModal}
        />
      </section>

      {/* Upcoming Tasks Preview */}
      <section className="space-y-3 border-t border-[#E5E5E5] pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#171717]">
            Upcoming Tasks
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('upcoming')}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#737373] transition-colors hover:text-[#171717]"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>

        {upcomingPreview.length === 0 ? (
          <div className="rounded-md border border-[#E5E5E5] bg-white px-4 py-6 text-center text-xs text-[#737373]">
            {normalizedQuery
              ? 'No upcoming tasks match your search.'
              : 'No upcoming tasks scheduled.'}
          </div>
        ) : (
          <div className="divide-y divide-[#E5E5E5] rounded-md border border-[#E5E5E5] bg-white">
            {upcomingPreview.map((task) => {
              const dueTimeText = formatDueTime(task.dueTime);
              return (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-[#FAFAFA]"
                >
                  <button
                    type="button"
                    onClick={() => onEdit(task)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate text-sm font-medium text-[#171717]">
                      {task.title}
                    </p>
                  </button>

                  <div className="flex shrink-0 items-center gap-3 text-xs text-[#737373]">
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#E5E5E5] bg-white px-2 py-0.5 text-[11px] text-[#525252]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          PRIORITY_DOT[task.priority]
                        }`}
                      />
                      <span className="capitalize">{task.priority}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 tabular-nums text-[11px]">
                      <Calendar className="h-3 w-3" strokeWidth={1.75} />
                      <span>{formatShortDate(task.dueDate, todayStr)}</span>
                    </span>

                    {dueTimeText && (
                      <span className="hidden items-center gap-1 tabular-nums text-[11px] sm:inline-flex">
                        <Clock className="h-3 w-3" strokeWidth={1.75} />
                        <span>{dueTimeText}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
