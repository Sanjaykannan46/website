# TaskFlow — Minimalist Personal To-Do Management Website

TaskFlow is a clean, distraction-free personal To-Do list and daily productivity web application built with **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and browser **LocalStorage** persistence.

Designed around a monochrome, editorial SaaS aesthetic (`#FFFFFF` surfaces, `#171717` ink, `#E5E5E5` hairline borders, `#2E7D32` muted completion indicators), TaskFlow prioritizes your daily plan immediately on launch—without decorative clutter, gradients, or unnecessary charts.

---

## Website & Repository Links

- **Live Website (GitHub Pages):** [https://sanjaykannan46.github.io/website/](https://sanjaykannan46.github.io/website/)
- **Source Repository:** [https://github.com/Sanjaykannan46/website](https://github.com/Sanjaykannan46/website)
- **Local Development URL:** [http://localhost:5173/](http://localhost:5173/)

> **Note:** To activate the live GitHub Pages URL, open your repository **Settings → Pages** and set **Source** to **GitHub Actions**. Any push to `main` automatically builds and deploys the site via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

---

## Design Philosophy

- **Pure White Canvas:** Clean `#FFFFFF` workspace with subtle `#F5F5F5` hover states and crisp `1px solid #E5E5E5` dividers.
- **Readable Typography:** High-contrast `#171717` primary text and `#737373` secondary metadata using `Inter` with tabular numerals for dates and task counts.
- **Calm Visual Hierarchy:** Subtle monochrome indicators for priority levels (`High`, `Medium`, `Low`) and muted green (`#2E7D32`) checkmarks for completed items.
- **Distraction-Free Workflow:** Opens directly on **Home (Your Tasks for Today)** instead of an overloaded analytics screen.

---

## Key Features

### 1. Home Screen — Daily Planner (Default Landing Page)
- **Time-Aware Greeting:** Displays *Good morning*, *Good afternoon*, or *Good evening* alongside the current day and date.
- **Quick Add Task:** Type a task title directly on the Home screen and press `Enter` to add it for today with default `Medium` priority.
- **Daily Progress Bar:** Tracks total, completed, pending tasks, and live completion percentage for today.
- **Today's To-Do List:** Lists all tasks due today with completion checkboxes, strikethrough styling on done items, inline priority switching, due times, and quick edit/delete controls.
- **Upcoming Tasks Preview:** Displays your next scheduled tasks in chronological order right below today's list.
- **Clean Empty State:** Displays *"Your day is clear. Add a task to get started."* with a direct **Add Task** action when today's list is empty.

### 2. Dashboard
- Real-time task metrics calculated directly from saved tasks:
  - **Total Tasks**
  - **Completed Tasks**
  - **Pending Tasks**
  - **Overdue Tasks**
- Clicking any stat card jumps directly to **My Tasks** pre-filtered to that status.
- Displays pending priority distribution, category completion ratios, and overdue task attention items.

### 3. Full Task Management (CRUD)
Every task stores:
- Unique collision-free ID (`crypto.randomUUID()` with fallback)
- Title & optional description
- Priority (`High`, `Medium`, `Low`)
- Category (`Personal`, `Work`, `Study`, `Shopping`, `Health`, `Other`, plus custom categories)
- Due date (`YYYY-MM-DD` local time, avoiding UTC date shifts) & optional due time (`HH:mm`)
- Completion status & creation/completion timestamps
- Quick Undo toast banner when deleting tasks

### 4. Search & 7 Task Filters
- Search tasks live by title from the persistent header search bar across views.
- Filter tasks in **My Tasks** by:
  - `All Tasks`
  - `Today`
  - `Upcoming`
  - `Completed`
  - `Pending`
  - `High Priority`
  - `Overdue`
- Combine filters cleanly with category filtering and search.

### 5. Interactive Calendar View
- Monthly grid with `Previous`, `Today`, and `Next` month navigation.
- Displays tasks per calendar cell with completion and overdue indicators.
- Clicking any date highlights it and lists that day's tasks in the adjacent panel, with a one-click button to schedule a task for that selected date.
- Shows an **Upcoming Deadlines** list to jump straight to upcoming due dates.

### 6. Categories & Settings
- **Categories:** View completion progress per category, add custom categories, or remove unused ones cleanly.
- **Settings:** Configure optional display name for greetings, default priority, and default category. Includes one-click **JSON backup export**, **Clear Completed**, **Restore Sample Data**, and **Delete All Tasks** controls.

### 7. LocalStorage Persistence & Responsive Design
- All tasks, custom categories, and settings persist automatically across page refreshes via browser `LocalStorage`.
- Responsive across desktop, laptop, tablet, and mobile—with a fixed sidebar on wide screens and a collapsible slide-out drawer on smaller viewports.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 18 |
| **Language** | TypeScript 5 (Strict mode) |
| **Styling** | Tailwind CSS 3 |
| **Icons** | Lucide React |
| **Build Tool** | Vite 5 |
| **Persistence** | Browser `LocalStorage` API |
| **Deployment** | GitHub Actions → GitHub Pages |

---

## Project Structure

```text
taskflow/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages automated build & deploy
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── types/
    │   └── Task.ts             # Core TypeScript interfaces and types
    ├── utils/
    │   ├── dateHelpers.ts      # Local timezone-safe date & greeting helpers
    │   ├── localStorage.ts     # Persistent storage read/write & normalization
    │   └── taskHelpers.ts      # ID generation, filtering, sorting, metrics
    ├── components/
    │   ├── CalendarView.tsx    # Interactive monthly calendar & deadlines
    │   ├── DailyProgress.tsx   # Daily progress bar and counters
    │   ├── DashboardStats.tsx  # 4-card overview statistics grid
    │   ├── FilterTabs.tsx      # 7-state task filter tabs & category select
    │   ├── Header.tsx          # Greeting/title, date, search, Add Task
    │   ├── SearchBar.tsx       # Live title search input
    │   ├── Sidebar.tsx         # Desktop fixed sidebar & mobile drawer
    │   ├── TaskCard.tsx        # Individual task row with inline controls
    │   ├── TaskList.tsx        # Reusable task list with empty states
    │   └── TaskModal.tsx       # Validated Add / Edit task modal dialog
    ├── pages/
    │   ├── Calendar.tsx
    │   ├── Categories.tsx
    │   ├── Completed.tsx
    │   ├── Dashboard.tsx
    │   ├── Home.tsx            # Default daily planner landing page
    │   ├── MyTasks.tsx
    │   ├── Settings.tsx
    │   ├── Today.tsx
    │   └── Upcoming.tsx
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

---

## Running Locally

### Prerequisites
- **Node.js 18+** and **npm**

### Setup & Start

```bash
# Clone the repository
git clone https://github.com/Sanjaykannan46/website.git
cd website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run build` | Typecheck and generate production bundle in `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
