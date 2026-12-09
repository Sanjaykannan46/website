import { AppSettings, Task } from '../types/Task';
import {
  createSeedTasks,
  DEFAULT_CATEGORIES,
  DEFAULT_SETTINGS,
  generateUniqueTaskId,
} from './taskHelpers';

const STORAGE_KEYS = {
  TASKS: 'taskflow_tasks_v1',
  CATEGORIES: 'taskflow_categories_v1',
  SETTINGS: 'taskflow_settings_v1',
} as const;

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or private mode storage exceptions
  }
}

function normalizeTasks(rawTasks: unknown): Task[] {
  if (!Array.isArray(rawTasks)) return [];

  const seenIds = new Set<string>();
  const normalized: Task[] = [];

  for (const item of rawTasks) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Partial<Task>;
    if (typeof record.title !== 'string' || !record.title.trim()) continue;

    let id = typeof record.id === 'string' && record.id ? record.id : '';
    if (!id || seenIds.has(id)) {
      id = generateUniqueTaskId(seenIds);
    }
    seenIds.add(id);

    const priority =
      record.priority === 'high' ||
      record.priority === 'medium' ||
      record.priority === 'low'
        ? record.priority
        : 'medium';

    normalized.push({
      id,
      title: record.title,
      description: typeof record.description === 'string' ? record.description : '',
      priority,
      category:
        typeof record.category === 'string' && record.category.trim()
          ? record.category
          : 'Personal',
      dueDate: typeof record.dueDate === 'string' ? record.dueDate : '',
      dueTime: typeof record.dueTime === 'string' ? record.dueTime : '',
      completed: Boolean(record.completed),
      createdAt:
        typeof record.createdAt === 'string'
          ? record.createdAt
          : new Date().toISOString(),
      completedAt:
        typeof record.completedAt === 'string' ? record.completedAt : null,
    });
  }

  return normalized;
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.TASKS);
    if (raw === null) {
      const seeded = createSeedTasks();
      writeJson(STORAGE_KEYS.TASKS, seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return normalizeTasks(parsed);
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  writeJson(STORAGE_KEYS.TASKS, tasks);
}

export function loadCategories(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (raw === null) {
      writeJson(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      return [...DEFAULT_CATEGORIES];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((c): c is string => typeof c === 'string' && c.trim().length > 0);
    }
    return [...DEFAULT_CATEGORIES];
  } catch {
    return [...DEFAULT_CATEGORIES];
  }
}

export function saveCategories(categories: string[]): void {
  writeJson(STORAGE_KEYS.CATEGORIES, categories);
}

export function loadSettings(): AppSettings {
  const parsed = readJson<AppSettings>(STORAGE_KEYS.SETTINGS);
  if (!parsed) return { ...DEFAULT_SETTINGS };
  return {
    userName: typeof parsed.userName === 'string' ? parsed.userName : '',
    defaultPriority:
      parsed.defaultPriority === 'high' ||
      parsed.defaultPriority === 'medium' ||
      parsed.defaultPriority === 'low'
        ? parsed.defaultPriority
        : DEFAULT_SETTINGS.defaultPriority,
    defaultCategory:
      typeof parsed.defaultCategory === 'string' && parsed.defaultCategory.trim()
        ? parsed.defaultCategory
        : DEFAULT_SETTINGS.defaultCategory,
  };
}

export function saveSettings(settings: AppSettings): void {
  writeJson(STORAGE_KEYS.SETTINGS, settings);
}
