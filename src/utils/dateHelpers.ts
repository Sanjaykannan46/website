import { Task } from '../types/Task';

/**
 * Formats a Date into local YYYY-MM-DD without UTC timezone shift.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns a local YYYY-MM-DD string shifted by offsetDays from baseDate.
 */
export function addDaysToDateString(
  offsetDays: number,
  baseDate: Date = new Date()
): string {
  const copy = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate()
  );
  copy.setDate(copy.getDate() + offsetDays);
  return getLocalDateString(copy);
}

/**
 * Parses a YYYY-MM-DD string into a local Date at midnight.
 */
export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) {
    return new Date();
  }
  return new Date(year, month - 1, day);
}

/**
 * Returns a time-aware personal greeting ("Good morning", "Good afternoon", or "Good evening").
 */
export function getTimeBasedGreeting(
  userName: string = '',
  date: Date = new Date()
): string {
  const hour = date.getHours();
  let baseGreeting = 'Good morning';
  if (hour >= 12 && hour < 17) {
    baseGreeting = 'Good afternoon';
  } else if (hour >= 17 || hour < 5) {
    baseGreeting = 'Good evening';
  }

  const trimmed = userName.trim();
  return trimmed ? `${baseGreeting}, ${trimmed}` : baseGreeting;
}

export function formatHeaderDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDueTime(timeStr: string): string {
  if (!timeStr) return '';
  const [hoursRaw, minutesRaw] = timeStr.split(':').map(Number);
  if (Number.isNaN(hoursRaw) || Number.isNaN(minutesRaw)) return timeStr;

  const period = hoursRaw >= 12 ? 'PM' : 'AM';
  const hour12 = hoursRaw % 12 || 12;
  const minutes = String(minutesRaw).padStart(2, '0');
  return `${hour12}:${minutes} ${period}`;
}

export function formatShortDate(
  dateStr: string,
  todayStr: string = getLocalDateString()
): string {
  if (!dateStr) return 'No date';
  if (dateStr === todayStr) return 'Today';

  const tomorrowStr = addDaysToDateString(1, parseLocalDate(todayStr));
  if (dateStr === tomorrowStr) return 'Tomorrow';

  const yesterdayStr = addDaysToDateString(-1, parseLocalDate(todayStr));
  if (dateStr === yesterdayStr) return 'Yesterday';

  const parsed = parseLocalDate(dateStr);
  const currentYear = parseLocalDate(todayStr).getFullYear();

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    ...(parsed.getFullYear() !== currentYear ? { year: 'numeric' } : {}),
  }).format(parsed);
}

export function formatFullLocalDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(parseLocalDate(dateStr));
}

export function isTaskOverdue(
  task: Pick<Task, 'dueDate' | 'completed'>,
  todayStr: string = getLocalDateString()
): boolean {
  return !task.completed && Boolean(task.dueDate) && task.dueDate < todayStr;
}

export function isTodayDate(
  dateStr: string,
  todayStr: string = getLocalDateString()
): boolean {
  return dateStr === todayStr;
}

export function isUpcomingDate(
  dateStr: string,
  todayStr: string = getLocalDateString()
): boolean {
  return Boolean(dateStr) && dateStr > todayStr;
}

export interface CalendarCell {
  dateStr: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

/**
 * Generates a 42-cell (6 rows x 7 columns, Sunday–Saturday) calendar grid for the given month.
 */
export function getMonthGridDays(year: number, monthIndex: number): CalendarCell[] {
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const startDayOfWeek = firstDayOfMonth.getDay();
  const gridStart = new Date(year, monthIndex, 1 - startDayOfWeek);

  const cells: CalendarCell[] = [];
  for (let i = 0; i < 42; i++) {
    const cellDate = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + i
    );
    cells.push({
      dateStr: getLocalDateString(cellDate),
      dayNumber: cellDate.getDate(),
      inCurrentMonth: cellDate.getMonth() === monthIndex,
    });
  }
  return cells;
}
