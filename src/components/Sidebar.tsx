import React from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  Folder,
  Home,
  LayoutDashboard,
  type LucideIcon,
  Settings,
  X,
} from 'lucide-react';
import { NavSection } from '../types/Task';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  counts: {
    allPending: number;
    todayPending: number;
    upcomingPending: number;
    completed: number;
    total: number;
  };
}

interface NavItemConfig {
  id: NavSection;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
  counts,
}) => {
  const primaryItems: NavItemConfig[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckSquare, badge: counts.allPending },
    { id: 'today', label: 'Today', icon: Clock, badge: counts.todayPending },
    { id: 'upcoming', label: 'Upcoming', icon: ArrowUpRight, badge: counts.upcomingPending },
    { id: 'completed', label: 'Completed', icon: CheckCircle2, badge: counts.completed },
    { id: 'categories', label: 'Categories', icon: Folder },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const completionPercent =
    counts.total > 0 ? Math.round((counts.completed / counts.total) * 100) : 0;

  const handleSelect = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5">
      <div className="space-y-6">
        {/* Brand Logo */}
        <div className="flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#171717] text-white">
              <CheckSquare className="h-4 w-4" strokeWidth={2} />
            </div>
            <span className="text-base font-semibold tracking-tight text-[#171717]">
              TaskFlow
            </span>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-md p-1 text-[#737373] hover:bg-[#F5F5F5] hover:text-[#171717] lg:hidden"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Main navigation" className="space-y-1">
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#F5F5F5] font-medium text-[#171717]'
                    : 'font-normal text-[#737373] hover:bg-[#F5F5F5]/70 hover:text-[#171717]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? 'text-[#171717]' : 'text-[#737373]'
                    }`}
                    strokeWidth={1.75}
                  />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`tabular-nums text-xs ${
                      isActive ? 'font-medium text-[#171717]' : 'text-[#737373]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Overall Completion Summary */}
      <div className="border-t border-[#E5E5E5] pt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-[#737373]">Overall Progress</span>
          <span className="font-medium tabular-nums text-[#171717]">
            {completionPercent}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F5F5F5]">
          <div
            className="h-full rounded-full bg-[#2E7D32] transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] tabular-nums text-[#737373]">
          {counts.completed} of {counts.total} tasks completed
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#E5E5E5] bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile & Tablet Collapsible Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/25"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] border-r border-[#E5E5E5] bg-white">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
