"use client";

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { SessionProvider } from 'next-auth/react';
import { useGmailAuth, useCategories, useDateRange, useEmailProcessing } from './hooks';
import { GmailHeader } from './components/GmailHeader';
import { AuthenticationStep, CategoriesStep, ConfigurationStep, ProcessingStep } from './components/steps';
import { ProcessingBanner } from './components/ProcessingBanner';
import { deleteAllLabels } from './lib/api';

function GmailOrganizerContent() {
  const [recategorize, setRecategorize] = useState(false);
  const [emailCount, setEmailCount] = useState(25);

  // Custom hooks
  const auth = useGmailAuth();
  const categories = useCategories();
  const { dateRange, setDateRange } = useDateRange();
  const processing = useEmailProcessing({
    isAuthError: auth.isAuthError,
    handleAuthError: auth.handleAuthError,
  });

  // Recover active job on mount: if the hook detected a running job, jump to step 4
  useEffect(() => {
    if (processing.activeJobId && processing.processing) {
      auth.setStep(4);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processing.activeJobId]);

  const handleProcess = async () => {
    auth.setStep(4);
    await processing.processEmails(
      auth.session?.accessToken,
      dateRange,
      categories.categories,
      emailCount,
      () => {} // Success callback - step is already set to 4
    );
  };

  const handleReset = () => {
    auth.setStep(2);
    categories.resetCategories();
    processing.resetProcessing();
  };

  const handleDeleteAllLabels = async () => {
    const token = auth.session?.accessToken;
    if (!token) {
      toast.error('Not authenticated. Please sign in again.');
      return;
    }

    const res = await deleteAllLabels(token);
    if (res.success) {
      toast.success(`Deleted ${res.data?.deleted || 0} label(s) from Gmail`);
    } else {
      toast.error(res.error || 'Failed to delete labels');
    }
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
        {auth.step === 1 && (
          <AuthenticationStep sessionStatus={auth.status} step={auth.step} />
        )}

        {/* Step 2: Define Categories */}
        {auth.step === 2 && (
          <CategoriesStep
            categories={categories.categories}
            newCategory={categories.newCategory}
            onNewCategoryChange={categories.setNewCategory}
            onAddCategory={categories.handleAddCategory}
            onRemoveCategory={categories.handleRemoveCategory}
            onClearAll={categories.handleClearAll}
            onDeleteAllLabels={handleDeleteAllLabels}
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
            emailCount={emailCount}
            onEmailCountChange={setEmailCount}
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
            phase={processing.phase}
            phaseDetail={processing.phaseDetail}
            result={processing.result}
            onReset={handleReset}
          />
        )}
      </div>

      {/* Non-blocking floating banner when processing in background */}
      {processing.processing && auth.step !== 4 && (
        <ProcessingBanner
          progress={processing.progress}
          phase={processing.phase}
          phaseDetail={processing.phaseDetail}
          onClick={() => auth.setStep(4)}
        />
      )}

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
