import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { TaskModal } from './components/TaskModal';
import { CalendarPage } from './pages/Calendar';
import { Categories } from './pages/Categories';
import { Completed } from './pages/Completed';
import { Dashboard } from './pages/Dashboard';
import { Home } from './pages/Home';
import { MyTasks } from './pages/MyTasks';
import { Settings } from './pages/Settings';
import { Today } from './pages/Today';
import { Upcoming } from './pages/Upcoming';
import {
  AppSettings,
  NavSection,
  Task,
  TaskFilter,
  TaskFormData,
  TaskPriority,
} from './types/Task';
import {
  addDaysToDateString,
  getLocalDateString,
  getTimeBasedGreeting,
  isTodayDate,
  isUpcomingDate,
} from './utils/dateHelpers';
import {
  loadCategories,
  loadSettings,
  loadTasks,
  saveCategories,
  saveSettings,
  saveTasks,
} from './utils/localStorage';
import {
  createSeedTasks,
  DEFAULT_CATEGORIES,
  generateUniqueTaskId,
} from './utils/taskHelpers';

const PAGE_HEADINGS: Record<Exclude<NavSection, 'home'>, string> = {
  dashboard: 'Dashboard',
  tasks: 'My Tasks',
  today: 'Today',
  upcoming: 'Upcoming',
  completed: 'Completed',
  categories: 'Categories',
  calendar: 'Calendar',
  settings: 'Settings',
};

export const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [categories, setCategories] = useState<string[]>(() =>
    loadCategories()
  );
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  // Home Screen is the default landing page
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Add / Edit Task Modal state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [modalInitialDate, setModalInitialDate] = useState<string | undefined>(
    undefined
  );

  // Undo notification for deleted task
  const [deletedUndo, setDeletedUndo] = useState<{
    task: Task;
    index: number;
  } | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveCategories(categories);
  }, [categories]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) {
        window.clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  const todayStr = getLocalDateString();

  const sidebarCounts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      completed,
      allPending: tasks.length - completed,
      todayPending: tasks.filter(
        (t) => isTodayDate(t.dueDate, todayStr) && !t.completed
      ).length,
      upcomingPending: tasks.filter(
        (t) => isUpcomingDate(t.dueDate, todayStr) && !t.completed
      ).length,
    };
  }, [tasks, todayStr]);

  const headerHeading =
    activeSection === 'home'
      ? getTimeBasedGreeting(settings.userName)
      : PAGE_HEADINGS[activeSection];

  const handleOpenAddModal = (presetDate?: string) => {
    setEditingTask(null);
    if (presetDate) {
      setModalInitialDate(presetDate);
    } else if (activeSection === 'upcoming') {
      setModalInitialDate(addDaysToDateString(1));
    } else {
      setModalInitialDate(todayStr);
    }
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setModalInitialDate(undefined);
    setIsModalOpen(true);
  };

  const handleQuickAdd = (title: string) => {
    setTasks((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const newTask: Task = {
        id: generateUniqueTaskId(existingIds),
        title,
        description: '',
        priority: 'medium',
        category: categories.includes(settings.defaultCategory)
          ? settings.defaultCategory
          : categories[0] ?? 'Personal',
        dueDate: getLocalDateString(),
        dueTime: '',
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
      };
      return [newTask, ...prev];
    });
  };

  const handleSaveTask = (data: TaskFormData, existingId?: string) => {
    if (existingId) {
      setTasks((prev) =>
        prev.map((t) => (t.id === existingId ? { ...t, ...data } : t))
      );
      return;
    }

    setTasks((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const newTask: Task = {
        id: generateUniqueTaskId(existingIds),
        ...data,
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null,
      };
      return [newTask, ...prev];
    });
  };

  const handleToggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : null,
        };
      })
    );
  };

  const handleChangePriority = (id: string, priority: TaskPriority) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, priority } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return;
    const removed = tasks[index];

    setTasks((prev) => prev.filter((t) => t.id !== id));

    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
    }
    setDeletedUndo({ task: removed, index });
    undoTimerRef.current = window.setTimeout(() => {
      setDeletedUndo(null);
      undoTimerRef.current = null;
    }, 5000);
  };

  const handleUndoDelete = () => {
    if (!deletedUndo) return;
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }

    const { task, index } = deletedUndo;
    setTasks((prev) => {
      if (prev.some((t) => t.id === task.id)) return prev;
      const copy = [...prev];
      copy.splice(Math.min(index, copy.length), 0, task);
      return copy;
    });
    setDeletedUndo(null);
  };

  const handleAddCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return { ok: false, error: 'Category name cannot be empty.' };
    }
    if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      return { ok: false, error: 'Category already exists.' };
    }
    setCategories((prev) => [...prev, trimmed]);
    return { ok: true };
  };

  const handleDeleteCategory = (name: string) => {
    if (categories.length <= 1) return;
    const remaining = categories.filter((c) => c !== name);
    const fallbackCategory = remaining[0] ?? 'Personal';

    setCategories(remaining);
    setTasks((prev) =>
      prev.map((t) =>
        t.category === name ? { ...t, category: fallbackCategory } : t
      )
    );
    if (categoryFilter === name) {
      setCategoryFilter('all');
    }
    if (settings.defaultCategory === name) {
      setSettings((prev) => ({ ...prev, defaultCategory: fallbackCategory }));
    }
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const handleResetSampleData = () => {
    setCategories([...DEFAULT_CATEGORIES]);
    setTasks(createSeedTasks());
  };

  const handleClearAllTasks = () => {
    setTasks([]);
  };

  const handleDashboardStatSelect = (filter: TaskFilter) => {
    setActiveFilter(filter);
    setCategoryFilter('all');
    setActiveSection('tasks');
  };

  return (
    <div className="flex min-h-screen bg-white text-[#171717]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        counts={sidebarCounts}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          heading={headerHeading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenAddModal={() => handleOpenAddModal()}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            {activeSection === 'home' && (
              <Home
                tasks={tasks}
                searchQuery={searchQuery}
                onQuickAdd={handleQuickAdd}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onOpenAddModal={() => handleOpenAddModal(todayStr)}
                onNavigate={setActiveSection}
              />
            )}

            {activeSection === 'dashboard' && (
              <Dashboard
                tasks={tasks}
                categories={categories}
                searchQuery={searchQuery}
                onSelectStat={handleDashboardStatSelect}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
              />
            )}

            {activeSection === 'tasks' && (
              <MyTasks
                tasks={tasks}
                categories={categories}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                selectedCategory={categoryFilter}
                onCategoryChange={setCategoryFilter}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onOpenAddModal={() => handleOpenAddModal()}
              />
            )}

            {activeSection === 'today' && (
              <Today
                tasks={tasks}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onOpenAddModal={() => handleOpenAddModal(todayStr)}
              />
            )}

            {activeSection === 'upcoming' && (
              <Upcoming
                tasks={tasks}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onOpenAddModal={() =>
                  handleOpenAddModal(addDaysToDateString(1))
                }
              />
            )}

            {activeSection === 'completed' && (
              <Completed
                tasks={tasks}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onClearCompleted={handleClearCompleted}
              />
            )}

            {activeSection === 'categories' && (
              <Categories
                tasks={tasks}
                categories={categories}
                searchQuery={searchQuery}
                onAddCategory={handleAddCategory}
                onDeleteCategory={handleDeleteCategory}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onOpenAddModal={() => handleOpenAddModal()}
              />
            )}

            {activeSection === 'calendar' && (
              <CalendarPage
                tasks={tasks}
                searchQuery={searchQuery}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onChangePriority={handleChangePriority}
                onAddTaskForDate={(dateStr) => handleOpenAddModal(dateStr)}
              />
            )}

            {activeSection === 'settings' && (
              <Settings
                settings={settings}
                categories={categories}
                tasks={tasks}
                onSaveSettings={setSettings}
                onClearCompleted={handleClearCompleted}
                onResetSampleData={handleResetSampleData}
                onClearAllTasks={handleClearAllTasks}
              />
            )}
          </div>
        </main>
      </div>

      {/* Add / Edit Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        editingTask={editingTask}
        categories={categories}
        defaultPriority={settings.defaultPriority}
        defaultCategory={settings.defaultCategory}
        initialDueDate={modalInitialDate}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
      />

      {/* Minimal Undo Delete Notification */}
      {deletedUndo && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 rounded-md border border-[#E5E5E5] bg-white px-4 py-2.5 text-xs text-[#171717]"
        >
          <span>Task deleted</span>
          <button
            type="button"
            onClick={handleUndoDelete}
            className="font-semibold text-[#171717] underline underline-offset-2 hover:text-[#737373]"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
