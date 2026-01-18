"use client";

import { ToastContainer } from 'react-toastify';
import { useClientOnly } from '../../hooks/useHydration';

export default function ClientToast() {
  const mounted = useClientOnly();

  if (!mounted) {
    return null;
  }

  return <ToastContainer />;
} 