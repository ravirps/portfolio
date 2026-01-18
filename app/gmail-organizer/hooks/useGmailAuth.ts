import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { toast } from 'react-toastify';
import { BACKEND_URL } from '../constants';

export function useGmailAuth() {
  const { data: session, status } = useSession();
  const [step, setStep] = useState(1);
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
  };

  // Handle authentication state changes
  useEffect(() => {
    if (status === 'loading') return;
    
    if (!isAuthenticated) {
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
          const response = await fetch(`${BACKEND_URL}/gmail/labels`, {
            headers: {
              'Authorization': `Bearer ${session.accessToken}`,
            },
          });

          if (!response.ok) {
            // Token is invalid or expired - this is an expected scenario
            if (response.status === 401 || response.status === 403) {
              toast.error('Your Gmail session has expired. Please sign in again.');
              await signOut({ redirect: false });
              setStep(1);
            } else {
              console.warn('Token validation failed with status:', response.status);
              toast.warn('Cannot validate Gmail connection. Using mock mode.');
              setStep(2);
            }
          } else {
            setStep(2);
          }
        } catch (error) {
          // Network error or backend not available - use mock mode
          console.warn('Cannot connect to backend server:', error);
          toast.warn('Cannot connect to backend server. Using mock mode.');
          setStep(2);
        }
      };

      validateToken();
    }
  }, [status, isAuthenticated, session?.accessToken, step]);

  return {
    session,
    status,
    isAuthenticated,
    step,
    setStep,
    isAuthError,
    handleAuthError,
  };
}

