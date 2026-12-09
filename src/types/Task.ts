export type TaskPriority = 'high' | 'medium' | 'low';

export type NavSection =
  | 'home'
  | 'dashboard'
  | 'tasks'
  | 'today'
  | 'upcoming'
  | 'completed'
  | 'categories'
  | 'calendar'
  | 'settings';

export type TaskFilter =
  | 'all'
  | 'today'
  | 'upcoming'
  | 'completed'
  | 'pending'
  | 'high'
  | 'overdue';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  category: string;
  dueDate: string; // YYYY-MM-DD in local time
  dueTime: string; // HH:mm in 24h format, or empty string
  completed: boolean;
  createdAt: string; // ISO timestamp
  completedAt?: string | null;
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  category: string;
  dueDate: string;
  dueTime: string;
}

export interface AppSettings {
  userName: string;
  defaultPriority: TaskPriority;
  defaultCategory: string;
}

export interface DashboardMetrics {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
}

export interface DailyProgressStats {
  total: number;
  completed: number;
  pending: number;
  percentage: number;
}
