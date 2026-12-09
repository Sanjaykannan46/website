import React, { useMemo } from 'react';
import { CalendarView } from '../components/CalendarView';
import { Task, TaskPriority } from '../types/Task';

interface CalendarPageProps {
  tasks: Task[];
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onAddTaskForDate: (dateStr: string) => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({
  tasks,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onAddTaskForDate,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleTasks = useMemo(() => {
    if (!normalizedQuery) return tasks;
    return tasks.filter((t) =>
      t.title.toLowerCase().includes(normalizedQuery)
    );
  }, [tasks, normalizedQuery]);

  return (
    <CalendarView
      tasks={visibleTasks}
      onToggleComplete={onToggleComplete}
      onEdit={onEdit}
      onDelete={onDelete}
      onChangePriority={onChangePriority}
      onAddTaskForDate={onAddTaskForDate}
    />
  );
};
