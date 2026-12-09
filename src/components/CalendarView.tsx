import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Task, TaskPriority } from '../types/Task';
import {
  formatDueTime,
  formatFullLocalDate,
  formatShortDate,
  getLocalDateString,
  getMonthGridDays,
  isTaskOverdue,
  parseLocalDate,
} from '../utils/dateHelpers';
import { sortTasks } from '../utils/taskHelpers';
import { TaskList } from './TaskList';

interface CalendarViewProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onAddTaskForDate: (dateStr: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onAddTaskForDate,
}) => {
  const todayStr = getLocalDateString();
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number }>(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });

  const cells = useMemo(
    () => getMonthGridDays(viewMonth.year, viewMonth.month),
    [viewMonth.year, viewMonth.month]
  );

  const tasksByDate = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const task of tasks) {
      if (!task.dueDate) continue;
      const existing = map.get(task.dueDate) ?? [];
      existing.push(task);
      map.set(task.dueDate, existing);
    }
    return map;
  }, [tasks]);

  const selectedDateTasks = useMemo(
    () => sortTasks(tasksByDate.get(selectedDate) ?? []),
    [tasksByDate, selectedDate]
  );

  const upcomingDeadlines = useMemo(() => {
    return sortTasks(
      tasks.filter((t) => !t.completed && t.dueDate >= todayStr)
    ).slice(0, 6);
  }, [tasks, todayStr]);

  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(viewMonth.year, viewMonth.month, 1));

  const goToPreviousMonth = () => {
    setViewMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const goToNextMonth = () => {
    setViewMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  const goToToday = () => {
    const now = new Date();
    setViewMonth({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedDate(getLocalDateString(now));
  };

  const jumpToDate = (dateStr: string) => {
    const parsed = parseLocalDate(dateStr);
    setViewMonth({ year: parsed.getFullYear(), month: parsed.getMonth() });
    setSelectedDate(dateStr);
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      {/* Monthly Grid */}
      <div className="rounded-md border border-[#E5E5E5] bg-white xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E5] px-4 py-3.5 sm:px-5">
          <h2 className="text-base font-semibold text-[#171717]">
            {monthLabel}
          </h2>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goToToday}
              className="h-8 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5]"
            >
              Today
            </button>
            <button
              type="button"
              onClick={goToPreviousMonth}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E5E5] bg-white text-[#171717] transition-colors hover:bg-[#F5F5F5]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={goToNextMonth}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E5E5] bg-white text-[#171717] transition-colors hover:bg-[#F5F5F5]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Weekday Header */}
        <div className="grid grid-cols-7 border-b border-[#E5E5E5] bg-[#FAFAFA]">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-[11px] font-medium uppercase tracking-wider text-[#737373]"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Cells */}
        <div className="grid grid-cols-7 divide-x divide-y divide-[#E5E5E5]">
          {cells.map((cell) => {
            const dayTasks = tasksByDate.get(cell.dateStr) ?? [];
            const isSelected = cell.dateStr === selectedDate;
            const isToday = cell.dateStr === todayStr;
            const pendingCount = dayTasks.filter((t) => !t.completed).length;

            return (
              <button
                key={cell.dateStr}
                type="button"
                onClick={() => setSelectedDate(cell.dateStr)}
                className={`flex min-h-[76px] flex-col items-stretch justify-between p-1.5 text-left transition-colors sm:min-h-[92px] sm:p-2 ${
                  isSelected
                    ? 'bg-[#F5F5F5] ring-1 ring-inset ring-[#171717]'
                    : 'bg-white hover:bg-[#FAFAFA]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-sm text-xs tabular-nums ${
                      isToday
                        ? 'bg-[#171717] font-semibold text-white'
                        : cell.inCurrentMonth
                        ? 'font-medium text-[#171717]'
                        : 'text-[#A3A3A3]'
                    }`}
                  >
                    {cell.dayNumber}
                  </span>

                  {pendingCount > 0 && (
                    <span className="text-[10px] font-medium tabular-nums text-[#737373] sm:hidden">
                      {pendingCount}
                    </span>
                  )}
                </div>

                {/* Desktop Task Chips */}
                <div className="mt-1 hidden space-y-1 sm:block">
                  {dayTasks.slice(0, 2).map((task) => {
                    const overdue = isTaskOverdue(task, todayStr);
                    return (
                      <div
                        key={task.id}
                        className={`flex items-center gap-1 truncate rounded px-1 py-0.5 text-[10px] leading-tight ${
                          task.completed
                            ? 'bg-[#F5F5F5] text-[#737373] line-through'
                            : 'border border-[#E5E5E5] bg-white text-[#171717]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            task.completed
                              ? 'bg-[#2E7D32]'
                              : overdue
                              ? 'bg-[#171717]'
                              : 'bg-[#737373]'
                          }`}
                        />
                        <span className="truncate">{task.title}</span>
                      </div>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <div className="px-1 text-[10px] tabular-nums text-[#737373]">
                      +{dayTasks.length - 2} more
                    </div>
                  )}
                </div>

                {/* Mobile Indicators */}
                {dayTasks.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-0.5 sm:hidden">
                    {dayTasks.slice(0, 4).map((task) => (
                      <span
                        key={task.id}
                        className={`h-1.5 w-1.5 rounded-full ${
                          task.completed ? 'bg-[#2E7D32]' : 'bg-[#171717]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        <section className="rounded-md border border-[#E5E5E5] bg-white p-4">
          <div className="mb-4 flex items-start justify-between gap-3 border-b border-[#E5E5E5] pb-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                Selected Date
              </p>
              <h3 className="mt-0.5 text-sm font-semibold text-[#171717]">
                {formatFullLocalDate(selectedDate)}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onAddTaskForDate(selectedDate)}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md bg-[#171717] px-2.5 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Add</span>
            </button>
          </div>

          <TaskList
            tasks={selectedDateTasks}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
            onChangePriority={onChangePriority}
            emptyTitle="No tasks on this date"
            emptyDescription="Schedule a task for this day."
            onAddNew={() => onAddTaskForDate(selectedDate)}
          />
        </section>

        <section className="rounded-md border border-[#E5E5E5] bg-white p-4">
          <div className="mb-3 flex items-center justify-between border-b border-[#E5E5E5] pb-2.5">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-[#737373]" strokeWidth={1.75} />
              <h3 className="text-sm font-semibold text-[#171717]">
                Upcoming Deadlines
              </h3>
            </div>
            <span className="text-xs tabular-nums text-[#737373]">
              {upcomingDeadlines.length}
            </span>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <p className="py-4 text-center text-xs text-[#737373]">
              No upcoming pending deadlines.
            </p>
          ) : (
            <ul className="divide-y divide-[#E5E5E5]">
              {upcomingDeadlines.map((task) => {
                const timeText = formatDueTime(task.dueTime);
                return (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => jumpToDate(task.dueDate)}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[#FAFAFA]"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-[#171717]">
                          {task.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#737373]">
                          {task.category} ·{' '}
                          {task.priority.charAt(0).toUpperCase() +
                            task.priority.slice(1)}
                          {timeText ? ` · ${timeText}` : ''}
                        </p>
                      </div>
                      <span className="shrink-0 rounded border border-[#E5E5E5] bg-white px-2 py-0.5 text-[11px] tabular-nums text-[#171717]">
                        {formatShortDate(task.dueDate, todayStr)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
