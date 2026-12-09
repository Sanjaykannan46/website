import React, { useEffect, useState } from 'react';
import { Check, Download, RotateCcw, Trash2 } from 'lucide-react';
import { AppSettings, Task, TaskPriority } from '../types/Task';
import { getLocalDateString } from '../utils/dateHelpers';

interface SettingsProps {
  settings: AppSettings;
  categories: string[];
  tasks: Task[];
  onSaveSettings: (next: AppSettings) => void;
  onClearCompleted: () => void;
  onResetSampleData: () => void;
  onClearAllTasks: () => void;
}

export const Settings: React.FC<SettingsProps> = ({
  settings,
  categories,
  tasks,
  onSaveSettings,
  onClearCompleted,
  onResetSampleData,
  onClearAllTasks,
}) => {
  const [userName, setUserName] = useState(settings.userName);
  const [defaultPriority, setDefaultPriority] = useState<TaskPriority>(
    settings.defaultPriority
  );
  const [defaultCategory, setDefaultCategory] = useState(
    settings.defaultCategory
  );
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [confirmAction, setConfirmAction] = useState<
    'reset' | 'clearAll' | null
  >(null);

  useEffect(() => {
    setUserName(settings.userName);
    setDefaultPriority(settings.defaultPriority);
    setDefaultCategory(settings.defaultCategory);
  }, [settings]);

  const completedCount = tasks.filter((t) => t.completed).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      userName: userName.trim(),
      defaultPriority,
      defaultCategory,
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      categories,
      tasks,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taskflow-backup-${getLocalDateString()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Preferences */}
      <section className="rounded-md border border-[#E5E5E5] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#171717]">
          Workspace Preferences
        </h2>
        <p className="mt-0.5 text-xs text-[#737373]">
          Personalize your greeting and default options for new tasks.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1.5 block text-xs font-medium text-[#171717]"
            >
              Your Name (Optional)
            </label>
            <input
              id="settings-name"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g., Alex"
              className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-3 text-sm text-[#171717] placeholder-[#737373] focus:border-[#171717] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-priority"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Default Priority
              </label>
              <select
                id="settings-priority"
                value={defaultPriority}
                onChange={(e) =>
                  setDefaultPriority(e.target.value as TaskPriority)
                }
                className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="settings-category"
                className="mb-1.5 block text-xs font-medium text-[#171717]"
              >
                Default Category
              </label>
              <select
                id="settings-category"
                value={defaultCategory}
                onChange={(e) => setDefaultCategory(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E5E5E5] bg-white px-2.5 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#171717] px-4 text-xs font-medium text-white transition-colors hover:bg-[#2E2E2E]"
            >
              <span>Save Preferences</span>
            </button>
            {savedFeedback && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2E7D32]">
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                Saved
              </span>
            )}
          </div>
        </form>
      </section>

      {/* LocalStorage Management */}
      <section className="rounded-md border border-[#E5E5E5] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#171717]">
          Data Management
        </h2>
        <p className="mt-0.5 text-xs text-[#737373]">
          All changes persist automatically in browser LocalStorage.
        </p>

        <div className="mt-5 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
          <div className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-[#171717]">
                Export Tasks Backup
              </p>
              <p className="text-xs text-[#737373]">
                Download {tasks.length} tasks and categories as JSON.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Export JSON</span>
            </button>
          </div>

          <div className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-[#171717]">
                Clear Completed Tasks
              </p>
              <p className="text-xs text-[#737373]">
                Remove {completedCount} finished tasks from storage.
              </p>
            </div>
            <button
              type="button"
              disabled={completedCount === 0}
              onClick={onClearCompleted}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Clear Completed</span>
            </button>
          </div>

          <div className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-[#171717]">
                Restore Sample Data
              </p>
              <p className="text-xs text-[#737373]">
                Reset tasks and default categories to the starter planner set.
              </p>
            </div>
            {confirmAction === 'reset' ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetSampleData();
                    setConfirmAction(null);
                  }}
                  className="h-8 rounded-md bg-[#171717] px-3 text-xs font-medium text-white hover:bg-[#2E2E2E]"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction(null)}
                  className="h-8 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs text-[#737373] hover:bg-[#F5F5F5]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmAction('reset')}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Restore Demo</span>
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-[#171717]">
                Delete All Tasks
              </p>
              <p className="text-xs text-[#737373]">
                Clear all tasks to begin with an empty planner.
              </p>
            </div>
            {confirmAction === 'clearAll' ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllTasks();
                    setConfirmAction(null);
                  }}
                  className="h-8 rounded-md bg-[#171717] px-3 text-xs font-medium text-white hover:bg-[#2E2E2E]"
                >
                  Confirm Delete All
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction(null)}
                  className="h-8 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs text-[#737373] hover:bg-[#F5F5F5]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={tasks.length === 0}
                onClick={() => setConfirmAction('clearAll')}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white px-3 text-xs font-medium text-[#171717] transition-colors hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Delete All</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
