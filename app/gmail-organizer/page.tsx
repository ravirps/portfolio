"use client";

import { useState } from 'react';
import { SessionProvider } from 'next-auth/react';
import { useGmailAuth, useCategories, useDateRange, useEmailProcessing } from './hooks';
import { GmailHeader } from './components/GmailHeader';
import { AuthenticationStep, CategoriesStep, ConfigurationStep, ProcessingStep } from './components/steps';

function GmailOrganizerContent() {
  const [recategorize, setRecategorize] = useState(false);

  // Custom hooks
  const auth = useGmailAuth();
  const categories = useCategories();
  const { dateRange, setDateRange } = useDateRange();
  const processing = useEmailProcessing({
    isAuthError: auth.isAuthError,
    handleAuthError: auth.handleAuthError,
  });

  const handleProcess = async () => {
    auth.setStep(4);
    await processing.processEmails(
      auth.session?.accessToken,
      dateRange,
      categories.categories,
      () => {} // Success callback - step is already set to 4
    );
  };

  const handleReset = () => {
    auth.setStep(2);
    categories.resetCategories();
    processing.resetProcessing();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950">
      {/* Header */}
      <GmailHeader
        isAuthenticated={auth.isAuthenticated}
        userEmail={auth.session?.user?.email}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Step 1: Authentication */}
        {auth.step === 1 && <AuthenticationStep />}

        {/* Step 2: Define Categories */}
        {auth.step === 2 && (
          <CategoriesStep
            categories={categories.categories}
            newCategory={categories.newCategory}
            onNewCategoryChange={categories.setNewCategory}
            onAddCategory={categories.handleAddCategory}
            onRemoveCategory={categories.handleRemoveCategory}
            onContinue={() => auth.setStep(3)}
          />
        )}

        {/* Step 3: Configure & Process */}
        {auth.step === 3 && (
          <ConfigurationStep
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            recategorize={recategorize}
            onRecategorizeChange={setRecategorize}
            categoriesCount={categories.categories.length}
            onBack={() => auth.setStep(2)}
            onProcess={handleProcess}
            processing={processing.processing}
          />
        )}

        {/* Step 4: Processing & Results */}
        {auth.step === 4 && (
          <ProcessingStep
            processing={processing.processing}
            progress={processing.progress}
            result={processing.result}
            onReset={handleReset}
          />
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
