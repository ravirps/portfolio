import { useState, useEffect, useRef, useCallback } from 'react';
import { toast } from 'react-toastify';
import { runAutoRules, getJobStatus, connectJobStream } from '../lib/api';
import { Category } from '../types';

export type ProcessingPhase = 'queued' | 'fetching' | 'categorizing' | 'applying' | 'completed' | 'failed';

export interface ProcessResult {
  success: boolean;
  totalProcessed: number;
  categories: {
    label: string;
    color: string;
    count: number;
  }[];
}

interface StoredJob {
  jobId: string;
  categories: { id: string; label: string; color: string }[];
  startedAt: number;
}

const STORAGE_KEY = 'gmail-organizer-active-job';

function saveJob(data: StoredJob) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function loadJob(): StoredJob | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function clearJob() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

interface UseEmailProcessingProps {
  isAuthError: (error: string) => boolean;
  handleAuthError: () => Promise<void>;
}

export function useEmailProcessing({ isAuthError, handleAuthError }: UseEmailProcessingProps) {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<ProcessingPhase>('queued');
  const [phaseDetail, setPhaseDetail] = useState({ processed: 0, total: 0 });
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [activeJobId, setActiveJobId] = useState<string | null>(null);

  const eventSourceRef = useRef<EventSource | null>(null);
  const recoveredRef = useRef(false);

  const closeSSE = useCallback(() => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
  }, []);

  const computeProgress = useCallback((jobPhase: ProcessingPhase, processed: number, total: number): number => {
    if (jobPhase === 'completed') return 100;
    if (jobPhase === 'failed') return 0;
    if (jobPhase === 'queued') return 2;
    if (jobPhase === 'fetching') return 5;
    if (jobPhase === 'applying') return 95;
    // categorizing: 10-90 scaled by processed/total
    if (total === 0) return 10;
    return Math.round(10 + (processed / total) * 80);
  }, []);

  const handleJobUpdate = useCallback((job: any, storedCategories: { id: string; label: string; color: string }[]) => {
    const p = job.progress || {};
    const jobPhase: ProcessingPhase = p.phase || 'queued';
    setPhase(jobPhase);
    setPhaseDetail({ processed: p.processed || 0, total: p.total || 0 });
    setProgress(computeProgress(jobPhase, p.processed || 0, p.total || 0));

    if (job.status === 'completed') {
      setProcessing(false);
      closeSSE();

      const details = (job.result?.details || []) as { ruleId: string; applied?: number }[];
      const categoryCountMap = new Map<string, number>(
        details.map((d) => [d.ruleId, d.applied ?? 0])
      );

      setResult({
        success: true,
        totalProcessed: job.result?.totalProcessed || 0,
        categories: storedCategories.map(cat => ({
          label: cat.label,
          color: cat.color,
          count: categoryCountMap.get(cat.id) ?? 0,
        })),
      });
      clearJob();
    } else if (job.status === 'failed') {
      setProcessing(false);
      closeSSE();
      clearJob();
      toast.error(job.error || 'Email categorization failed');
    }
  }, [closeSSE, computeProgress]);

  const subscribeToJob = useCallback((jobId: string, categories: { id: string; label: string; color: string }[]) => {
    closeSSE();
    const es = connectJobStream(jobId);
    eventSourceRef.current = es;

    es.onmessage = (event) => {
      try {
        const job = JSON.parse(event.data);
        handleJobUpdate(job, categories);
      } catch {}
    };

    es.onerror = () => {
      // SSE reconnects automatically; if it permanently fails, fall back to polling
      closeSSE();
      pollJobOnce(jobId, categories);
    };
  }, [closeSSE, handleJobUpdate]);

  const pollJobOnce = useCallback(async (jobId: string, categories: { id: string; label: string; color: string }[]) => {
    const res = await getJobStatus(jobId);
    if (!res.success || !res.data) {
      setProcessing(false);
      clearJob();
      return;
    }
    handleJobUpdate(res.data, categories);
    if (res.data.status === 'processing') {
      subscribeToJob(jobId, categories);
    }
  }, [handleJobUpdate, subscribeToJob]);

  // Recover active job on mount
  useEffect(() => {
    if (recoveredRef.current) return;
    recoveredRef.current = true;

    const stored = loadJob();
    if (!stored) return;

    // Job older than 30 minutes is stale
    if (Date.now() - stored.startedAt > 30 * 60 * 1000) {
      clearJob();
      return;
    }

    setProcessing(true);
    setActiveJobId(stored.jobId);
    pollJobOnce(stored.jobId, stored.categories);
  }, [pollJobOnce]);

  // Cleanup on unmount
  useEffect(() => {
    return () => closeSSE();
  }, [closeSSE]);

  const processEmails = async (
    accessToken: string | undefined,
    dateRange: { from: string; to: string },
    categories: Category[],
    emailCount: number,
    onSuccess: () => void
  ) => {
    if (categories.length === 0) {
      toast.error('Please add at least one category');
      return;
    }

    setProcessing(true);
    setProgress(2);
    setPhase('queued');
    setResult(null);

    try {
      // Inbox only, newest-first (Gmail list order); includes read and unread — not is:unread
      const g = (d: string) => d.replace(/-/g, '/');
      const query = `in:inbox after:${g(dateRange.from)} before:${g(dateRange.to)}`;
      const rules = categories.map(cat => ({
        id: cat.id,
        condition: 'subject' as const,
        value: cat.description,
        labelId: cat.label,
        labelName: cat.label,
        color: cat.color,
      }));

      if (accessToken) {
        const apiResult = await runAutoRules(accessToken, query, rules, emailCount);

        if (apiResult.success && apiResult.data?.jobId) {
          const jobId = apiResult.data.jobId;
          setActiveJobId(jobId);

          const storedCats = categories.map(c => ({ id: c.id, label: c.label, color: c.color }));
          saveJob({ jobId, categories: storedCats, startedAt: Date.now() });

          subscribeToJob(jobId, storedCats);
          onSuccess();
        } else {
          const error = apiResult.error || 'Failed to start processing';
          if (isAuthError(error)) {
            await handleAuthError();
            return;
          }
          throw new Error(error);
        }
      } else {
        // Mock mode for development without auth
        setTimeout(() => {
          setProgress(100);
          setPhase('completed');
          setResult({
            success: true,
            totalProcessed: Math.floor(Math.random() * 100) + 50,
            categories: categories.map(cat => ({
              label: cat.label,
              color: cat.color,
              count: Math.floor(Math.random() * 20) + 5,
            })),
          });
          setProcessing(false);
          onSuccess();
        }, 2000);
      }
    } catch (error) {
      setProcessing(false);
      const errorMessage = error instanceof Error ? error.message : 'Failed to process emails';

      if (isAuthError(errorMessage)) {
        await handleAuthError();
        return;
      }

      toast.error(errorMessage);
      throw error;
    }
  };

  const resetProcessing = () => {
    closeSSE();
    clearJob();
    setResult(null);
    setProgress(0);
    setPhase('queued');
    setPhaseDetail({ processed: 0, total: 0 });
    setProcessing(false);
    setActiveJobId(null);
  };

  return {
    processing,
    progress,
    phase,
    phaseDetail,
    result,
    activeJobId,
    processEmails,
    resetProcessing,
  };
}
