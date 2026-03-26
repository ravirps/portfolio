"use client";

import { signIn } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Mail } from 'lucide-react';

/** Matches NextAuth `useSession().status` */
type SessionStatus = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthenticationStepProps {
  sessionStatus: SessionStatus;
  step: number;
}

export function AuthenticationStep({ sessionStatus, step }: AuthenticationStepProps) {
  const isCheckingSession =
    sessionStatus === 'loading' ||
    (sessionStatus === 'authenticated' && step === 1);

  return (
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

        {isCheckingSession ? (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600 dark:text-blue-400" aria-hidden />
            <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
              {sessionStatus === 'loading'
                ? 'Checking your session…'
                : 'Verifying Gmail connection…'}
            </p>
          </div>
        ) : (
          <>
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
              We&apos;ll need access to read, modify, and label your emails
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}


