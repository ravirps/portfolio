"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Mail, Loader2 } from 'lucide-react';
import { ProcessResult, ProcessingPhase } from '../../hooks/useEmailProcessing';
import { getColorScheme } from '../../constants';

interface ProcessingStepProps {
  processing: boolean;
  progress: number;
  phase: ProcessingPhase;
  phaseDetail: { processed: number; total: number };
  result: ProcessResult | null;
  onReset: () => void;
}

function getPhaseText(phase: ProcessingPhase, detail: { processed: number; total: number }): string {
  switch (phase) {
    case 'queued': return 'Starting up...';
    case 'fetching': return detail.total > 0 ? `Fetching ${detail.total} emails...` : 'Fetching emails...';
    case 'categorizing': return detail.total > 0 ? `Categorizing emails (${detail.processed}/${detail.total})...` : 'Categorizing emails...';
    case 'applying': return 'Applying labels...';
    case 'completed': return 'Done!';
    case 'failed': return 'Processing failed';
    default: return 'Processing...';
  }
}

export function ProcessingStep({
  processing,
  progress,
  phase,
  phaseDetail,
  result,
  onReset,
}: ProcessingStepProps) {
  return (
    <Card className="border-2 shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl">
          {processing ? 'Processing Your Emails...' : 'Processing Complete!'}
        </CardTitle>
        <CardDescription>
          {processing 
            ? 'Please wait while we categorize your emails' 
            : 'Your emails have been successfully organized'
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {processing && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {getPhaseText(phase, phaseDetail)}
              </span>
              <span>{isNaN(progress) ? '0' : progress}%</span>
            </div>
            <Progress value={isNaN(progress) ? 0 : progress} />
          </div>
        )}

        {result && !processing && (
          <div className="space-y-6">
            {/* Success Message */}
            <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
              <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <div className="font-semibold text-green-900 dark:text-green-100">
                  Successfully processed {result.totalProcessed || 0} emails!
                </div>
                <div className="text-sm text-green-700 dark:text-green-300">
                  Your inbox is now organized
                </div>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Category Breakdown:</Label>
              {result.categories.map((cat, idx) => {
                const scheme = getColorScheme(cat.color);
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-lg border ${scheme.cardBg} ${scheme.cardBorder}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${scheme.iconBg} rounded-lg flex items-center justify-center text-white font-bold`}>
                        {cat.count || 0}
                      </div>
                      <div>
                        <div className={`font-semibold ${scheme.tagText}`}>{cat.label}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {cat.count || 0} email{cat.count !== 1 ? 's' : ''} categorized
                        </div>
                      </div>
                    </div>
                    <Badge className={`${scheme.badge} text-white`}>
                      {result.totalProcessed > 0 
                        ? ((cat.count / result.totalProcessed) * 100).toFixed(0)
                        : '0'
                      }%
                    </Badge>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onReset}
                className="flex-1"
              >
                Start New Organization
              </Button>
              <Button
                onClick={() => window.open('https://mail.google.com', '_blank')}
                className="flex-1"
              >
                <Mail className="w-4 h-4 mr-2" />
                View in Gmail
              </Button>
            </div>

          </div>
        )}
      </CardContent>
    </Card>
  );
}
