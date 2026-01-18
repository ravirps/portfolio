"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Mail } from 'lucide-react';
import { ProcessResult } from '../../hooks/useEmailProcessing';

interface ProcessingStepProps {
  processing: boolean;
  progress: number;
  result: ProcessResult | null;
  onReset: () => void;
}

export function ProcessingStep({
  processing,
  progress,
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
              <span>Analyzing and categorizing emails...</span>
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
              {result.categories.map((cat, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg border border-gray-200 dark:border-gray-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                      {cat.count || 0}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">{cat.label}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {cat.count || 0} email{cat.count !== 1 ? 's' : ''} categorized
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-green-500 text-white">
                    {result.totalProcessed > 0 
                      ? ((cat.count / result.totalProcessed) * 100).toFixed(0)
                      : '0'
                    }%
                  </Badge>
                </div>
              ))}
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


