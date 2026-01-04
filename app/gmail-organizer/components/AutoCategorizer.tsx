"use client";

import { useState, useEffect } from 'react';
import { Rule, AutoRunResult } from '../types';
import { runAutoRules } from '../lib/api';
import { loadRules } from '../lib/storage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Play, Zap, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

interface AutoCategorizerProps {
  accessToken: string | undefined;
  useMockData: boolean;
}

export default function AutoCategorizer({ accessToken, useMockData }: AutoCategorizerProps) {
  const [query, setQuery] = useState('in:inbox');
  const [rules, setRules] = useState<Rule[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<AutoRunResult | null>(null);

  useEffect(() => {
    setRules(loadRules());
  }, []);

  const handleRunRules = async () => {
    if (rules.length === 0) {
      toast.error('Please create at least one rule first');
      return;
    }

    if (useMockData) {
      setRunning(true);
      setProgress(0);
      
      // Simulate progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);

      setTimeout(() => {
        setRunning(false);
        setResult({
          success: true,
          totalProcessed: 50,
          totalMatched: 15,
          details: rules.map(rule => ({
            ruleId: rule.id,
            matched: Math.floor(Math.random() * 10),
            applied: Math.floor(Math.random() * 8),
          })),
        });
        toast.success('Auto-categorization completed (mock mode)');
      }, 2500);
      return;
    }

    if (!accessToken) {
      toast.error('Not authenticated');
      return;
    }

    setRunning(true);
    setProgress(10);
    setResult(null);

    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + 15, 90));
    }, 500);

    const apiResult = await runAutoRules(accessToken, query, rules);
    
    clearInterval(progressInterval);
    setProgress(100);
    setRunning(false);

    if (apiResult.success && apiResult.data) {
      setResult(apiResult.data);
      toast.success(`Processed ${apiResult.data.totalProcessed} emails, applied ${apiResult.data.totalMatched} labels`);
    } else {
      toast.error(apiResult.error || 'Failed to run auto-categorization');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Auto-Categorize
        </CardTitle>
        <CardDescription>
          Apply all rules to matching emails automatically
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="autoQuery">Search Query</Label>
          <Input
            id="autoQuery"
            placeholder="e.g., in:inbox, is:unread"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={running}
            className="mt-1.5"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Emails matching this query will be processed with your rules
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Active Rules</span>
            <Badge variant="outline">{rules.length}</Badge>
          </div>
          {rules.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No rules configured. Create rules in the Rules Manager tab first.
            </p>
          ) : (
            <div className="space-y-1">
              {rules.slice(0, 3).map(rule => (
                <div key={rule.id} className="text-xs text-slate-600 dark:text-slate-300">
                  • {rule.condition === 'sender' ? 'From' : rule.condition === 'subject' ? 'Subject' : 'Contains'}: {rule.value}
                </div>
              ))}
              {rules.length > 3 && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  and {rules.length - 3} more...
                </p>
              )}
            </div>
          )}
        </div>

        <Button
          onClick={handleRunRules}
          disabled={running || rules.length === 0}
          className="w-full"
          size="lg"
        >
          <Play className="w-4 h-4 mr-2" />
          {running ? 'Processing...' : 'Run Auto-Categorization'}
        </Button>

        {running && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Processing emails...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        {result && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-semibold">
              {result.success ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500" />
              )}
              <span>Results</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {result.totalProcessed}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Emails Processed
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {result.totalMatched}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  Labels Applied
                </div>
              </div>
            </div>

            {result.details && result.details.length > 0 && (
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-3">
                <h4 className="text-sm font-medium mb-2">Rule Details</h4>
                <div className="space-y-1">
                  {result.details.map((detail, idx) => {
                    const rule = rules.find(r => r.id === detail.ruleId);
                    return (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 dark:text-slate-300">
                          {rule?.value || 'Unknown rule'}
                        </span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{detail.matched} matched</Badge>
                          <Badge>{detail.applied} applied</Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {result.errors && result.errors.length > 0 && (
              <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-3">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="font-medium text-sm">Errors</span>
                </div>
                <ul className="text-xs space-y-1">
                  {result.errors.map((error, idx) => (
                    <li key={idx} className="text-red-600 dark:text-red-400">• {error}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

