import React from 'react';
import { Menu, Plus } from 'lucide-react';
import { formatHeaderDate } from '../utils/dateHelpers';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  heading: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenAddModal: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  heading,
  searchQuery,
  onSearchChange,
  onOpenAddModal,
  onOpenMobileMenu,
}) => {
  const currentDate = formatHeaderDate(new Date());

  return (
    <header className="border-b border-[#E5E5E5] bg-white px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="mt-0.5 rounded-md border border-[#E5E5E5] bg-white p-2 text-[#171717] transition-colors hover:bg-[#F5F5F5] lg:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[#171717] sm:text-2xl">
              {heading}
            </h1>
            <p className="mt-0.5 text-sm text-[#737373]">{currentDate}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <SearchBar value={searchQuery} onChange={onSearchChange} />

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md bg-[#171717] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-1"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>Add Task</span>
          </button>
        </div>
      </div>
    </header>
  );
};
