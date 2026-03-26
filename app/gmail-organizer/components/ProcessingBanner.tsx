"use client";

import { Progress } from '@/components/ui/progress';
import { Loader2 } from 'lucide-react';
import { ProcessingPhase } from '../hooks/useEmailProcessing';

interface ProcessingBannerProps {
  progress: number;
  phase: ProcessingPhase;
  phaseDetail: { processed: number; total: number };
  onClick: () => void;
}

function getShortPhaseText(phase: ProcessingPhase, detail: { processed: number; total: number }): string {
  switch (phase) {
    case 'queued': return 'Starting...';
    case 'fetching': return 'Fetching emails...';
    case 'categorizing': return detail.total > 0 ? `Categorizing (${detail.processed}/${detail.total})` : 'Categorizing...';
    case 'applying': return 'Applying labels...';
    default: return 'Processing...';
  }
}

export function ProcessingBanner({ progress, phase, phaseDetail, onClick }: ProcessingBannerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 w-80 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 cursor-pointer hover:shadow-3xl transition-shadow"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
          <Loader2 className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-spin" />
        </div>
        <div className="flex-1 text-left">
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {getShortPhaseText(phase, phaseDetail)}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Click to view details
          </div>
        </div>
        <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
          {progress}%
        </span>
      </div>
      <Progress value={isNaN(progress) ? 0 : progress} className="h-1.5" />
    </button>
  );
}
