"use client";

import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Mail, LogOut } from 'lucide-react';

interface GmailHeaderProps {
  isAuthenticated: boolean;
  userEmail?: string | null;
}

export function GmailHeader({ isAuthenticated, userEmail }: GmailHeaderProps) {
  return (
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
                {userEmail}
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
  );
}


