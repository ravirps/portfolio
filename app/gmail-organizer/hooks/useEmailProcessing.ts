import { useState } from 'react';
import { toast } from 'react-toastify';
import { signOut } from 'next-auth/react';
import { runAutoRules } from '../lib/api';
import { Category } from '../types';

export interface ProcessResult {
  success: boolean;
  totalProcessed: number;
  categories: {
    label: string;
    count: number;
  }[];
}

interface UseEmailProcessingProps {
  isAuthError: (error: string) => boolean;
  handleAuthError: () => Promise<void>;
}

export function useEmailProcessing({ isAuthError, handleAuthError }: UseEmailProcessingProps) {
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessResult | null>(null);

  const processEmails = async (
    accessToken: string | undefined,
    dateRange: { from: string; to: string },
    categories: Category[],
    onSuccess: () => void
  ) => {
    if (categories.length === 0) {
      toast.error('Please add at least one category');
      return;
    }

    setProcessing(true);
    setProgress(0);

    // Simulate processing with progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 300);

    try {
      const query = `after:${dateRange.from} before:${dateRange.to}`;
      const rules = categories.map(cat => ({
        id: cat.id,
        condition: 'subject' as const,
        value: cat.description,
        labelId: cat.label,
        labelName: cat.label,
      }));

      if (accessToken) {
        const apiResult = await runAutoRules(accessToken, query, rules);
        
        clearInterval(interval);
        setProgress(100);

        if (apiResult.success && apiResult.data) {
          // Map API response details to categories using ruleId/category id
          const categoryCountMap = new Map(
            apiResult.data.details?.map(detail => [detail.ruleId, detail.applied]) || []
          );
          
          setResult({
            success: true,
            totalProcessed: apiResult.data.totalProcessed,
            categories: categories.map(cat => ({
              label: cat.label,
              count: categoryCountMap.get(cat.id) || 0, // Use actual count from API
            })),
          });
          onSuccess();
        } else {
          const error = apiResult.error || 'Failed to process emails';
          if (isAuthError(error)) {
            clearInterval(interval);
            await handleAuthError();
            return;
          }
          throw new Error(error);
        }
      } else {
        // Mock mode
        setTimeout(() => {
          clearInterval(interval);
          setProgress(100);
          
          setResult({
            success: true,
            totalProcessed: Math.floor(Math.random() * 100) + 50,
            categories: categories.map(cat => ({
              label: cat.label,
              count: Math.floor(Math.random() * 20) + 5,
            })),
          });
          onSuccess();
        }, 2000);
      }
    } catch (error) {
      clearInterval(interval);
      setProcessing(false);
      const errorMessage = error instanceof Error ? error.message : 'Failed to process emails';
      
      if (isAuthError(errorMessage)) {
        await handleAuthError();
        return;
      }
      
      toast.error(errorMessage);
      throw error;
    } finally {
      setProcessing(false);
    }
  };

  const resetProcessing = () => {
    setResult(null);
    setProgress(0);
    setProcessing(false);
  };

  return {
    processing,
    progress,
    result,
    processEmails,
    resetProcessing,
  };
}


