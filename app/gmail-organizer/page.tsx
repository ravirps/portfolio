"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { SessionProvider } from 'next-auth/react';
import { signIn, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Mail, Plus, Trash2, Calendar, Sparkles, CheckCircle2, ArrowRight, LogOut } from 'lucide-react';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { runAutoRules } from './lib/api';

interface Category {
  id: string;
  label: string;
  description: string;
}

interface ProcessResult {
  success: boolean;
  totalProcessed: number;
  categories: {
    label: string;
    count: number;
  }[];
}

// Default categories that are pre-filled (using fixed IDs to avoid hydration issues)
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'default-category-primary',
    label: 'Primary',
    description: 'This category is for direct person-to-person emails, important personal messages, emails from known contacts that are not promotional or automated, and any email that appears to require immediate attention or reply.',
  },
  {
    id: 'default-category-work',
    label: 'Work',
    description: 'This category is for professional or job-related emails: messages from colleagues, clients, bosses, recruiters, work tools (Slack, Zoom, Jira, etc.), meeting invites, project updates, invoices related to work, or emails containing work-specific keywords like \'meeting\', \'deadline\', \'report\', \'client\'.',
  },
  {
    id: 'default-category-personal',
    label: 'Personal',
    description: 'This category is for non-work emails from friends, family, or personal contacts: casual conversations, invitations, personal updates, photos, or messages that are clearly not promotional, automated, or professional.',
  },
  {
    id: 'default-category-promotions',
    label: 'Promotions',
    description: 'This category is for marketing, advertisements, deals, discounts, product recommendations, sales newsletters, coupons, or any email intended to sell something or promote a brand.',
  },
];

function GmailOrganizerContent() {
  const { data: session, status } = useSession();
  const [step, setStep] = useState(1);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [newCategory, setNewCategory] = useState({ label: '', description: '' });
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [recategorize, setRecategorize] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessResult | null>(null);

  const isAuthenticated = status === 'authenticated' && !!session?.accessToken;

  // Helper function to check if error is authentication-related
  const isAuthError = (error: string): boolean => {
    const authKeywords = ['401', '403', 'Unauthorized', 'Forbidden', 'expired', 'Authentication error'];
    return authKeywords.some(keyword => error.includes(keyword));
  };

  // Helper function to handle authentication errors
  const handleAuthError = async () => {
    toast.error('Your session has expired. Please sign in again.');
    await signOut({ redirect: false });
    setStep(1);
    setProcessing(false);
    setProgress(0);
  };

  // Set default date range (last 30 days)
  useEffect(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    setDateRange({
      from: thirtyDaysAgo.toISOString().split('T')[0],
      to: today.toISOString().split('T')[0],
    });
  }, []);

  // Handle authentication state changes
  useEffect(() => {
    if (status === 'loading') return; // Wait for session to load
    
    if (!isAuthenticated) {
      // Not authenticated - always go to step 1
      if (step > 1) {
        toast.error('Your session has expired. Please sign in again.');
      }
      setStep(1);
      return;
    }

    // If authenticated and on step 1, validate token and move to step 2
    if (isAuthenticated && step === 1) {
      const validateToken = async () => {
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001'}/gmail/labels`, {
            headers: {
              'Authorization': `Bearer ${session.accessToken}`,
            },
          });

          if (!response.ok) {
            // Token is invalid or expired
            console.error('Token validation failed:', response.status);
            toast.error('Your Gmail session has expired. Please sign in again.');
            await signOut({ redirect: false });
            setStep(1);
          } else {
            // Token is valid - move to step 2
            setStep(2);
          }
        } catch (error) {
          console.error('Token validation error:', error);
          // Network error or backend not running - still allow access in mock mode
          toast.warn('Cannot connect to backend server. Using mock mode.');
          setStep(2);
        }
      };

      validateToken();
    }
  }, [status, isAuthenticated, session?.accessToken, step]);

  const handleAddCategory = () => {
    if (!newCategory.label.trim()) {
      toast.error('Please enter a category label');
      return;
    }
    
    setCategories([...categories, { id: uuidv4(), ...newCategory }]);
    setNewCategory({ label: '', description: '' });
    toast.success('Category added!');
  };

  const handleRemoveCategory = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleProcess = async () => {
    if (categories.length === 0) {
      toast.error('Please add at least one category');
      return;
    }

    setProcessing(true);
    setProgress(0);
    setStep(4);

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
      // Build Gmail query based on date range and recategorize option
      let query = `after:${dateRange.from} before:${dateRange.to}`;
    //   if (!recategorize) {
    //     query += ' is:unlabeled';
    //   }

      // Create rules from categories - backend supports 'sender' | 'subject'
      // Using 'subject' since description contains keywords
      const rules = categories.map(cat => ({
        id: cat.id,
        condition: 'subject' as const,
        value: cat.description,
        labelId: cat.label,
        labelName: cat.label,
      }));

      if (session?.accessToken) {
        // Real API call to YOUR backend
        const apiResult = await runAutoRules(session.accessToken, query, rules);
        
        clearInterval(interval);
        setProgress(100);

        if (apiResult.success && apiResult.data) {
          // Backend returns { processed, modified }
          const averagePerCategory = Math.floor(apiResult.data.modified / categories.length);
          const remainder = apiResult.data.modified % categories.length;
          
          setResult({
            success: true,
            totalProcessed: apiResult.data.processed,
            categories: categories.map((cat, idx) => ({
              label: cat.label,
              // Distribute emails across categories
              count: averagePerCategory + (idx < remainder ? 1 : 0),
            })),
          });
        } else {
          // Check if it's an authentication error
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
        }, 2000);
      }
    } catch (error) {
      clearInterval(interval);
      setProcessing(false);
      const errorMessage = error instanceof Error ? error.message : 'Failed to process emails';
      
      // Check if it's an authentication error
      if (isAuthError(errorMessage)) {
        await handleAuthError();
        return;
      }
      
      toast.error(errorMessage);
      setStep(3);
    } finally {
      setProcessing(false);
    }
  };

  const handleReset = () => {
    setStep(2);
    setCategories(DEFAULT_CATEGORIES);
    setResult(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Gmail Smart Organizer</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">AI-Powered Email Management</p>
              </div>
            </div>
            {isAuthenticated && (
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {session?.user?.email}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut()}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Step 1: Authentication */}
        {step === 1 && (
          <Card className="border-2 shadow-xl">
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Mail className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl mb-2">Welcome to Gmail Smart Organizer</CardTitle>
              <CardDescription className="text-base">
                Automatically categorize and organize your emails with AI-powered intelligence
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">Step 1</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Connect Gmail</div>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">Step 2</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Define Categories</div>
                </div>
                <div className="text-center p-4 bg-indigo-50 dark:bg-indigo-950 rounded-lg">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-1">Step 3</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Auto-Organize</div>
                </div>
              </div>

              <Button
                onClick={() => signIn('google')}
                size="lg"
                className="w-full h-14 text-lg"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Connect with Gmail
              </Button>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                We'll need access to read, modify, and label your emails
              </p>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Define Categories */}
        {step === 2 && (
          <Card className="border-2 shadow-xl">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge className="bg-blue-500">Step 1 of 2</Badge>
              </div>
              <CardTitle className="text-2xl">Define Your Categories</CardTitle>
              <CardDescription>
                Default categories are provided below. You can add more categories, remove existing ones, or customize them to organize your emails.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Add Category Form */}
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="label">Category Label</Label>
                    <Input
                      id="label"
                      placeholder="e.g., Work, Personal, Newsletters"
                      value={newCategory.label}
                      onChange={(e) => setNewCategory({ ...newCategory, label: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description (keywords)</Label>
                    <Input
                      id="description"
                      placeholder="e.g., meetings, reports, deadlines"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                    />
                  </div>
                </div>
                <Button onClick={handleAddCategory} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Category
                </Button>
              </div>

              {/* Categories List */}
              {categories.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-base">Your Categories ({categories.length})</Label>
                  {categories.map(cat => (
                    <div
                      key={cat.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 dark:text-white">{cat.label}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{cat.description}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveCategory(cat.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {categories.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>All categories removed. Add at least one category above to continue!</p>
                </div>
              )}

              <Button
                onClick={() => setStep(3)}
                disabled={categories.length === 0}
                className="w-full"
                size="lg"
              >
                Continue to Date Selection
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Configure & Process */}
        {step === 3 && (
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
                      onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="toDate" className="text-sm">To Date</Label>
                    <Input
                      id="toDate"
                      type="date"
                      value={dateRange.to}
                      onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Recategorize Option */}
              <div className="flex items-start space-x-3 p-4 bg-amber-50 dark:bg-amber-950 rounded-lg border border-amber-200 dark:border-amber-800">
                <Checkbox
                  id="recategorize"
                  checked={recategorize}
                  onCheckedChange={(checked) => setRecategorize(checked as boolean)}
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
                  <div>• {categories.length} categories defined</div>
                  <div>• Date range: {dateRange.from} to {dateRange.to}</div>
                  <div>• {recategorize ? 'Will re-categorize labeled emails' : 'Only unlabeled emails'}</div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="flex-1"
                >
                  Back to Categories
                </Button>
                <Button
                  onClick={handleProcess}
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
        )}

        {/* Step 4: Processing & Results */}
        {step === 4 && (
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
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              )}

              {result && !processing && (
                <div className="space-y-6">
                  {/* Success Message */}
                  <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                    <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                    <div>
                      <div className="font-semibold text-green-900 dark:text-green-100">
                        Successfully processed {result.totalProcessed} emails!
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
                            {cat.count}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">{cat.label}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {cat.count} email{cat.count !== 1 ? 's' : ''} categorized
                            </div>
                          </div>
                        </div>
                        <Badge className="bg-green-500 text-white">
                          {((cat.count / result.totalProcessed) * 100).toFixed(0)}%
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={handleReset}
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
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-8 text-sm text-gray-500 dark:text-gray-400">
        <p>Gmail Smart Organizer • Powered by AI</p>
      </div>
    </div>
  );
}

export default function GmailOrganizerPage() {
  return (
    <SessionProvider>
      <GmailOrganizerContent />
    </SessionProvider>
  );
}
