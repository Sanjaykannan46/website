import React, { useMemo, useState } from 'react';
import { Folder, Plus, Trash2 } from 'lucide-react';
import { TaskList } from '../components/TaskList';
import { Task, TaskPriority } from '../types/Task';
import { sortTasks } from '../utils/taskHelpers';

interface CategoriesProps {
  tasks: Task[];
  categories: string[];
  searchQuery: string;
  onAddCategory: (name: string) => { ok: boolean; error?: string };
  onDeleteCategory: (name: string) => void;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onChangePriority: (id: string, priority: TaskPriority) => void;
  onOpenAddModal: () => void;
}

export const Categories: React.FC<CategoriesProps> = ({
  tasks,
  categories,
  searchQuery,
  onAddCategory,
  onDeleteCategory,
  onToggleComplete,
  onEdit,
  onDelete,
  onChangePriority,
  onOpenAddModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categories[0] ?? 'Personal'
  );
  const [newCategoryName, setNewCategoryName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : categories[0] ?? '';

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryStats = useMemo(() => {
    return categories.map((cat) => {
      const catTasks = tasks.filter((t) => t.category === cat);
      const completed = catTasks.filter((t) => t.completed).length;
      return {
        name: cat,
        total: catTasks.length,
        completed,
        pending: catTasks.length - completed,
      };
    });
  }, [categories, tasks]);

  const activeCategoryTasks = useMemo(() => {
    return sortTasks(
      tasks.filter((t) => {
        if (t.category !== activeCategory) return false;
        if (
          normalizedQuery &&
          !t.title.toLowerCase().includes(normalizedQuery)
        ) {
          return false;
        }
        return true;
      })
    );
  }, [tasks, activeCategory, normalizedQuery]);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onAddCategory(newCategoryName);
    if (!res.ok) {
      setError(res.error ?? 'Could not create category.');
      return;
    }
    setSelectedCategory(newCategoryName.trim());
    setNewCategoryName('');
    setError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-md border border-[#E5E5E5] bg-white p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[#171717]">
            Manage Categories
          </h2>
          <p className="mt-0.5 text-xs text-[#737373]">
            Group tasks cleanly across personal and professional focus areas.
          </p>
        </div>

        <form
          onSubmit={handleCreateCategory}
          className="flex flex-col gap-1 sm:items-end"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => {
                setNewCategoryName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="New category name"
              aria-label="New category name"
              className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-3 text-sm text-[#171717] placeholder-[#737373] focus:border-[#171717] focus:outline-none sm:w-48"
            />
            <button
              type="submit"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-[#171717] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Add</span>
            </button>
          </div>
          {error && <p className="text-xs text-[#171717]">{error}</p>}
        </form>
      </div>

      {/* Category Cards Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categoryStats.map((cat) => {
          const isSelected = cat.name === activeCategory;
          const pct =
            cat.total > 0 ? Math.round((cat.completed / cat.total) * 100) : 0;

          return (
            <div
              key={cat.name}
              className={`flex flex-col justify-between rounded-md border p-4 transition-colors ${
                isSelected
                  ? 'border-[#171717] bg-[#FAFAFA]'
                  : 'border-[#E5E5E5] bg-white hover:bg-[#FAFAFA]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className="flex flex-1 items-center gap-2.5 text-left"
                >
                  <Folder
                    className="h-4 w-4 shrink-0 text-[#737373]"
                    strokeWidth={1.75}
                  />
                  <div>
                    <h3 className="text-sm font-medium text-[#171717]">
                      {cat.name}
                    </h3>
                    <p className="text-xs tabular-nums text-[#737373]">
                      {cat.pending} pending · {cat.completed} done
                    </p>
                  </div>
                </button>

                {categories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onDeleteCategory(cat.name)}
                    aria-label={`Delete category ${cat.name}`}
                    className="rounded p-1 text-[#737373] transition-colors hover:bg-[#E5E5E5]/60 hover:text-[#171717]"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className="mt-4 block w-full text-left"
              >
                <div className="h-1 w-full overflow-hidden rounded-full bg-[#F5F5F5]">
                  <div
                    className="h-full rounded-full bg-[#2E7D32] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Category Tasks */}
      {activeCategory && (
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-2">
            <h3 className="text-sm font-semibold text-[#171717]">
              {activeCategory} Tasks ({activeCategoryTasks.length})
            </h3>
          </div>
          <TaskList
            tasks={activeCategoryTasks}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
            onChangePriority={onChangePriority}
            emptyTitle={`No tasks in ${activeCategory}`}
            emptyDescription="Assign tasks to this category when adding or editing."
            onAddNew={onOpenAddModal}
          />
        </section>
      )}
    </div>
  );
};
