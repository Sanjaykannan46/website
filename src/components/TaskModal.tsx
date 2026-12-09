import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Task, TaskFormData, TaskPriority } from '../types/Task';
import { getLocalDateString } from '../utils/dateHelpers';

interface TaskModalProps {
  isOpen: boolean;
  editingTask: Task | null;
  categories: string[];
  defaultPriority: TaskPriority;
  defaultCategory: string;
  initialDueDate?: string;
  onClose: () => void;
  onSave: (data: TaskFormData, existingId?: string) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  editingTask,
  categories,
  defaultPriority,
  defaultCategory,
  initialDueDate,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [priority, setPriority] = useState<TaskPriority>(defaultPriority);
  const [dueDate, setDueDate] = useState(getLocalDateString());
  const [dueTime, setDueTime] = useState('');
  const [errors, setErrors] = useState<{
    title?: string;
    dueDate?: string;
    category?: string;
  }>({});

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate);
      setDueTime(editingTask.dueTime || '');
    } else {
      setTitle('');
      setDescription('');
      setCategory(
        categories.includes(defaultCategory)
          ? defaultCategory
          : categories[0] ?? 'Personal'
      );
      setPriority(defaultPriority);
      setDueDate(initialDueDate || getLocalDateString());
      setDueTime('');
    }
    setErrors({});
  }, [
    isOpen,
    editingTask,
    categories,
    defaultCategory,
    defaultPriority,
    initialDueDate,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const availableCategories =
    editingTask && !categories.includes(editingTask.category)
      ? [editingTask.category, ...categories]
      : categories;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: {
      title?: string;
      dueDate?: string;
      category?: string;
    } = {};

    if (!title.trim()) {
      nextErrors.title = 'Task title is required.';
    }
    if (!dueDate) {
      nextErrors.dueDate = 'Please select a due date.';
    }
    if (!category.trim()) {
      nextErrors.category = 'Please choose a category.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave(
      {
        title: title.trim(),
        description: description.trim(),
        priority,
        category,
        dueDate,
        dueTime,
      },
      editingTask?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg rounded-md border border-[#E5E5E5] bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-5 py-4">
          <h2
            id="task-modal-title"
            className="text-base font-semibold text-[#171717]"
          >
            {editingTask ? 'Edit Task' : 'Add Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded p-1 text-[#737373] transition-colors hover:bg-[#F5F5F5] hover:text-[#171717]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-5 py-5">
          <div>
            <label
              htmlFor="task-title-input"
              className="mb-1.5 block text-xs font-medium text-[#171717]"
            >
              Task Title <span className="text-[#737373]">*</span>
            </label>
            <input
              id="task-title-input"
              type="text"
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) {
                  setErrors((prev) => ({ ...prev, title: undefined }));
                }
              }}
              placeholder="e.g., Prepare weekly sprint notes"
              className={`h-9 w-full rounded-md border bg-white px-3 text-sm text-[#171717] placeholder-[#737373] focus:outline-none ${
                errors.title
                  ? 'border-[#171717] ring-1 ring-[#171717]'
                  : 'border-[#E5E5E5] focus:border-[#171717]'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-[#171717]">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-desc-input"
              className="mb-1.5 block text-xs font-medium text-[#171717]"
            >
              Description
            </label>
            <textarea
              id="task-desc-input"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional notes or details..."
              className="w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#171717] placeholder-[#737373] focus:border-[#171717] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-category-select"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Category <span className="text-[#737373]">*</span>
              </label>
              <select
                id="task-category-select"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (errors.category) {
                    setErrors((prev) => ({ ...prev, category: undefined }));
                  }
                }}
                className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-[#171717]">{errors.category}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-priority-select"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Priority <span className="text-[#737373]">*</span>
              </label>
              <select
                id="task-priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-due-input"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Due Date <span className="text-[#737373]">*</span>
              </label>
              <input
                id="task-due-input"
                type="date"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value);
                  if (errors.dueDate) {
                    setErrors((prev) => ({ ...prev, dueDate: undefined }));
                  }
                }}
                className={`h-9 w-full rounded-md border bg-white px-2.5 text-sm tabular-nums text-[#171717] focus:outline-none ${
                  errors.dueDate
                    ? 'border-[#171717] ring-1 ring-[#171717]'
                    : 'border-[#E5E5E5] focus:border-[#171717]'
                }`}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-[#171717]">{errors.dueDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-time-input"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Due Time
              </label>
              <input
                id="task-time-input"
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 text-sm tabular-nums text-[#171717] focus:border-[#171717] focus:outline-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2.5 border-t border-[#E5E5E5] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-md border border-[#E5E5E5] bg-white px-4 text-sm font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 rounded-md bg-[#171717] px-4 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E]"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
