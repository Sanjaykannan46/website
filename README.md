# TaskFlow — Minimalist Personal To-Do Management

A minimalist, commercial-grade personal To-Do list and daily task planner built with **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and **LocalStorage** persistence.

## Features

- **Home Screen (Daily Planner)**: Dynamic time-aware greeting (*Good morning / Good afternoon / Good evening*), current date, daily completion progress bar, instant Quick Add task input (`Enter` to add for today), today's task list, and upcoming tasks preview.
- **Dashboard**: Clean statistical summary (*Total Tasks*, *Completed Tasks*, *Pending Tasks*, *Overdue Tasks*) with priority and category breakdowns.
- **Full Task CRUD**: Create, read, edit, complete, delete (with Undo), filter, search by title, set due date and due time, assign categories, and adjust priorities (*High*, *Medium*, *Low*).
- **Filters & Search**: Filter across *All Tasks*, *Today*, *Upcoming*, *Completed*, *Pending*, *High Priority*, and *Overdue*, combined with live title search and category filtering.
- **Calendar View**: Interactive monthly calendar showing task dots/chips, upcoming deadlines, date inspection, and one-click task creation per selected date.
- **Categories & Settings**: Manage custom categories alongside defaults (*Personal*, *Work*, *Study*, *Shopping*, *Health*, *Other*), customize workspace defaults, and export/clear LocalStorage backups.
- **Responsive Design**: Fixed sidebar on desktop, collapsible slide-out drawer on mobile and tablet.

## Project Structure

```text
taskflow/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── types/
    │   └── Task.ts
    ├── utils/
    │   ├── dateHelpers.ts
    │   ├── localStorage.ts
    │   └── taskHelpers.ts
    ├── components/
    │   ├── CalendarView.tsx
    │   ├── DailyProgress.tsx
    │   ├── DashboardStats.tsx
    │   ├── FilterTabs.tsx
    │   ├── Header.tsx
    │   ├── SearchBar.tsx
    │   ├── Sidebar.tsx
    │   ├── TaskCard.tsx
    │   ├── TaskList.tsx
    │   └── TaskModal.tsx
    ├── pages/
    │   ├── Calendar.tsx
    │   ├── Categories.tsx
    │   ├── Completed.tsx
    │   ├── Dashboard.tsx
    │   ├── Home.tsx
    │   ├── MyTasks.tsx
    │   ├── Settings.tsx
    │   ├── Today.tsx
    │   └── Upcoming.tsx
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Running Locally

Requires **Node.js 18+** and **npm**.

```bash
cd taskflow
npm install
npm run dev
```

Build for production & run type-checking:

```bash
npm run typecheck
npm run build
```
