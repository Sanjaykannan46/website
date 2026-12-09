import React, { useMemo } from 'react';
import { DailyProgress } from '../components/DailyProgress';
import { TaskList } from '../components/TaskList';
import { Task, TaskPriority } from '../types/Task';
import { getLocalDateString } from '../utils/dateHelpers';
import {
  calculateDailyProgress,
  filterAndSortTasks,
} from '../utils/taskHelpers';

interface TodayProps {
  tasks: Task[];
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onOpenAddModal: () => void;
}

export const Today: React.FC<TodayProps> = ({
  tasks,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onOpenAddModal,
}) => {
  const todayStr = getLocalDateString();

  const dailyProgress = useMemo(
    () => calculateDailyProgress(tasks, todayStr),
    [tasks, todayStr]
  );

  const todaysTasks = useMemo(
    () => filterAndSortTasks(tasks, { filter: 'today', searchQuery }),
    [tasks, searchQuery]
  );

  return (
    <div className="space-y-5">
      <DailyProgress progress={dailyProgress} />

      <TaskList
        tasks={todaysTasks}
        onToggleComplete={onToggleComplete}
        onEdit={onEdit}
        onDelete={onDelete}
        onChangePriority={onChangePriority}
        emptyTitle={
          searchQuery.trim()
            ? 'No matching tasks for today'
            : 'Your day is clear. Add a task to get started.'
        }
        emptyDescription=""
        onAddNew={onOpenAddModal}
      />
    </div>
  );
};
