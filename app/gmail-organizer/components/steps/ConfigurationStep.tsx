"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Calendar, Sparkles, Mail } from 'lucide-react';

const EMAIL_COUNT_OPTIONS = [5, 10, 25, 50, 100, 200, 500] as const;

interface ConfigurationStepProps {
  dateRange: { from: string; to: string };
  onDateRangeChange: (range: { from: string; to: string }) => void;
  recategorize: boolean;
  onRecategorizeChange: (value: boolean) => void;
  emailCount: number;
  onEmailCountChange: (count: number) => void;
  categoriesCount: number;
  onBack: () => void;
  onProcess: () => void;
  processing: boolean;
}

export function ConfigurationStep({
  dateRange,
  onDateRangeChange,
  recategorize,
  onRecategorizeChange,
  emailCount,
  onEmailCountChange,
  categoriesCount,
  onBack,
  onProcess,
  processing,
}: ConfigurationStepProps) {
  return (
    <Card className="border-2 shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-purple-500">Step 2 of 2</Badge>
        </div>
        <CardTitle className="text-2xl">Configure & Process</CardTitle>
        <CardDescription>
          Select the date range and processing options
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Date Range */}
        <div className="space-y-4">
          <Label className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Emails From Date Range
          </Label>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fromDate" className="text-sm">From Date</Label>
              <Input
                id="fromDate"
                type="date"
                value={dateRange.from}
                onChange={(e) => onDateRangeChange({ ...dateRange, from: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="toDate" className="text-sm">To Date</Label>
              <Input
                id="toDate"
                type="date"
                value={dateRange.to}
                onChange={(e) => onDateRangeChange({ ...dateRange, to: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Email Count */}
        <div className="space-y-4">
          <Label className="text-base flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Number of Latest Emails
          </Label>
          <div className="flex flex-wrap gap-2">
            {EMAIL_COUNT_OPTIONS.map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => onEmailCountChange(count)}
                className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  emailCount === count
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            From your inbox, newest first (read and unread). The limit applies to the most recent messages in the date range.
          </p>
        </div>

        {/* Recategorize Option */}
        <div className="flex items-start space-x-3 p-4 bg-amber-50 dark:bg-amber-950 rounded-lg border border-amber-200 dark:border-amber-800">
          <Checkbox
            id="recategorize"
            checked={recategorize}
            onCheckedChange={(checked) => onRecategorizeChange(checked as boolean)}
          />
          <div className="flex-1">
            <Label htmlFor="recategorize" className="cursor-pointer font-medium">
              Re-categorize already labeled emails
            </Label>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Enable this to reprocess emails that already have labels
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-4 space-y-2">
          <div className="font-semibold text-blue-900 dark:text-blue-100">Processing Summary:</div>
          <div className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <div>• {categoriesCount || 0} categories defined</div>
            <div>• Up to {emailCount} latest emails</div>
            <div>• Inbox only, date range: {dateRange.from} to {dateRange.to}</div>
            <div>• {recategorize ? 'Will re-categorize labeled emails' : 'Only unlabeled emails'}</div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1"
          >
            Back to Categories
          </Button>
          <Button
            onClick={onProcess}
            disabled={processing}
            className="flex-1"
            size="lg"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Start Processing
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}


