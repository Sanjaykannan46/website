import React, { useMemo } from 'react';
import { FilterTabs } from '../components/FilterTabs';
import { TaskList } from '../components/TaskList';
import { Task, TaskFilter, TaskPriority } from '../types/Task';
import {
  getLocalDateString,
  isTaskOverdue,
  isTodayDate,
  isUpcomingDate,
} from '../utils/dateHelpers';
import { filterAndSortTasks } from '../utils/taskHelpers';

interface MyTasksProps {
  tasks: Task[];
  categories: string[];
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onOpenAddModal: () => void;
}

export const MyTasks: React.FC<MyTasksProps> = ({
  tasks,
  categories,
  activeFilter,
  onFilterChange,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onOpenAddModal,
}) => {
  const todayStr = getLocalDateString();

  const filterCounts = useMemo<Record<TaskFilter, number>>(() => {
    return {
      all: tasks.length,
      today: tasks.filter((t) => isTodayDate(t.dueDate, todayStr)).length,
      upcoming: tasks.filter(
        (t) => isUpcomingDate(t.dueDate, todayStr) && !t.completed
      ).length,
      completed: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length,
      high: tasks.filter((t) => t.priority === 'high' && !t.completed).length,
      overdue: tasks.filter((t) => isTaskOverdue(t, todayStr)).length,
    };
  }, [tasks, todayStr]);

  const filteredTasks = useMemo(
    () =>
      filterAndSortTasks(tasks, {
        filter: activeFilter,
        searchQuery,
        categoryFilter: selectedCategory,
      }),
    [tasks, activeFilter, searchQuery, selectedCategory]
  );

  return (
    <div className="space-y-5">
      <FilterTabs
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
        counts={filterCounts}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />

      <TaskList
        tasks={filteredTasks}
        onToggleComplete={onToggleComplete}
        onEdit={onEdit}
        onDelete={onDelete}
        onChangePriority={onChangePriority}
        emptyTitle="No matching tasks"
        emptyDescription="Try switching filters, clearing your search, or creating a new task."
        onAddNew={onOpenAddModal}
      />
    </div>
  );
};
