import React from 'react';
import { DailyProgressStats } from '../types/Task';

interface DailyProgressProps {
  progress: DailyProgressStats;
}

export const DailyProgress: React.FC<DailyProgressProps> = ({ progress }) => {
  return (
    <section
      aria-label="Daily completion progress"
      className="rounded-md border border-[#E5E5E5] bg-white p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
          <span className="font-medium text-[#171717]">Daily Progress</span>
          <span className="tabular-nums text-[#737373]">
            Total: <strong className="font-medium text-[#171717]">{progress.total}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums text-[#737373]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D32]" />
            Completed:{' '}
            <strong className="font-medium text-[#171717]">
              {progress.completed}
            </strong>
          </span>
          <span className="tabular-nums text-[#737373]">
            Pending:{' '}
            <strong className="font-medium text-[#171717]">
              {progress.pending}
            </strong>
          </span>
        </div>

        <span className="text-xs font-semibold tabular-nums text-[#171717]">
          {progress.percentage}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress.percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#F5F5F5]"
      >
        <div
          className="h-full rounded-full bg-[#2E7D32] transition-all duration-300"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>
    </section>
  );
};
