import {
  AppSettings,
  DailyProgressStats,
  DashboardMetrics,
  Task,
  TaskFilter,
} from '../types/Task';
import {
  addDaysToDateString,
  getLocalDateString,
  isTaskOverdue,
  isTodayDate,
  isUpcomingDate,
} from './dateHelpers';

export const DEFAULT_CATEGORIES: string[] = [
  'Personal',
  'Work',
  'Study',
  'Shopping',
  'Health',
  'Other',
];

export const DEFAULT_SETTINGS: AppSettings = {
  userName: '',
  defaultPriority: 'medium',
  defaultCategory: 'Personal',
};

/**
 * Generates a collision-free unique task ID.
 */
export function generateUniqueTaskId(existingIds: Set<string>): string {
  let candidate = '';
  do {
    if (
      typeof crypto !== 'undefined' &&
      typeof crypto.randomUUID === 'function'
    ) {
      candidate = `task-${crypto.randomUUID()}`;
    } else {
      candidate = `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    }
  } while (existingIds.has(candidate));

  return candidate;
}

export function createSeedTasks(): Task[] {
  const now = Date.now();
  const today = getLocalDateString();

  return [
    {
      id: 'task-seed-1',
      title: 'Review quarterly project proposal',
      description: 'Send final comments to the team before the afternoon sync.',
      priority: 'high',
      category: 'Work',
      dueDate: today,
      dueTime: '11:30',
      completed: false,
      createdAt: new Date(now - 3600 * 1000 * 18).toISOString(),
      completedAt: null,
    },
    {
      id: 'task-seed-2',
      title: 'Evening 30-minute run',
      description: 'Light pace along the park loop.',
      priority: 'medium',
      category: 'Health',
      dueDate: today,
      dueTime: '18:00',
      completed: false,
      createdAt: new Date(now - 3600 * 1000 * 14).toISOString(),
      completedAt: null,
    },
    {
      id: 'task-seed-3',
      title: 'Complete system design reading notes',
      description: 'Summarize chapters 4 and 5 on distributed consensus.',
      priority: 'medium',
      category: 'Study',
      dueDate: today,
      dueTime: '09:30',
      completed: true,
      createdAt: new Date(now - 3600 * 1000 * 24).toISOString(),
      completedAt: new Date(now - 3600 * 1000 * 2).toISOString(),
    },
    {
      id: 'task-seed-4',
      title: 'Pick up weekly groceries',
      description: 'Coffee beans, oats, greens, and olive oil.',
      priority: 'low',
      category: 'Shopping',
      dueDate: addDaysToDateString(1),
      dueTime: '17:30',
      completed: false,
      createdAt: new Date(now - 3600 * 1000 * 10).toISOString(),
      completedAt: null,
    },
    {
      id: 'task-seed-5',
      title: 'Prepare presentation deck for Monday briefing',
      description: 'Include updated user metrics and next-quarter milestones.',
      priority: 'high',
      category: 'Work',
      dueDate: addDaysToDateString(3),
      dueTime: '10:00',
      completed: false,
      createdAt: new Date(now - 3600 * 1000 * 8).toISOString(),
      completedAt: null,
    },
    {
      id: 'task-seed-6',
      title: 'Renew gym membership auto-pay',
      description: 'Update billing card details in the member portal.',
      priority: 'high',
      category: 'Personal',
      dueDate: addDaysToDateString(-1),
      dueTime: '12:00',
      completed: false,
      createdAt: new Date(now - 3600 * 1000 * 48).toISOString(),
      completedAt: null,
    },
  ];
}

const PRIORITY_RANK: Record<Task['priority'], number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    if (a.dueDate !== b.dueDate) {
      return a.dueDate.localeCompare(b.dueDate);
    }
    const timeA = a.dueTime || '99:99';
    const timeB = b.dueTime || '99:99';
    if (timeA !== timeB) {
      return timeA.localeCompare(timeB);
    }
    if (a.priority !== b.priority) {
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function filterAndSortTasks(
  tasks: Task[],
  options: {
    filter?: TaskFilter;
    searchQuery?: string;
    categoryFilter?: string;
  }
): Task[] {
  const todayStr = getLocalDateString();
  const normalizedQuery = (options.searchQuery ?? '').trim().toLowerCase();
  const filter = options.filter ?? 'all';
  const categoryFilter = options.categoryFilter ?? 'all';

  const filtered = tasks.filter((task) => {
    if (normalizedQuery && !task.title.toLowerCase().includes(normalizedQuery)) {
      return false;
    }
    if (categoryFilter !== 'all' && task.category !== categoryFilter) {
      return false;
    }

    switch (filter) {
      case 'today':
        return isTodayDate(task.dueDate, todayStr);
      case 'upcoming':
        return isUpcomingDate(task.dueDate, todayStr) && !task.completed;
      case 'completed':
        return task.completed;
      case 'pending':
        return !task.completed;
      case 'high':
        return task.priority === 'high' && !task.completed;
      case 'overdue':
        return isTaskOverdue(task, todayStr);
      case 'all':
      default:
        return true;
    }
  });

  return sortTasks(filtered);
}

export function calculateDashboardMetrics(
  tasks: Task[],
  todayStr: string = getLocalDateString()
): DashboardMetrics {
  let completed = 0;
  let pending = 0;
  let overdue = 0;

  for (const task of tasks) {
    if (task.completed) {
      completed += 1;
    } else {
      pending += 1;
      if (isTaskOverdue(task, todayStr)) {
        overdue += 1;
      }
    }
  }

  return {
    total: tasks.length,
    completed,
    pending,
    overdue,
  };
}

export function calculateDailyProgress(
  tasks: Task[],
  todayStr: string = getLocalDateString()
): DailyProgressStats {
  const todayTasks = tasks.filter((t) => isTodayDate(t.dueDate, todayStr));
  const total = todayTasks.length;
  const completed = todayTasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, pending, percentage };
}
