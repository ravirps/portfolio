import { useState, useEffect } from 'react';

export interface DateRange {
  from: string;
  to: string;
}

export function useDateRange() {
  const [dateRange, setDateRange] = useState<DateRange>({ from: '', to: '' });

  // Set default date range (last 30 days)
  useEffect(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    setDateRange({
      from: thirtyDaysAgo.toISOString().split('T')[0],
      to: today.toISOString().split('T')[0],
    });
  }, []);

  return {
    dateRange,
    setDateRange,
  };
}


