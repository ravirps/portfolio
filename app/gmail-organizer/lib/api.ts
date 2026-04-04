import { Rule, GmailLabel, GmailMessage, AutoRunResult, BackendResponse } from '../types';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001';

/**
 * Helper function to make authenticated requests to the backend
 */
async function fetchBackend<T = any>(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<BackendResponse<T>> {
  try {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      // Include status code in error message for better error handling
      const errorMessage = data.error || data.message || 'Request failed';
      return {
        success: false,
        error: response.status === 401 || response.status === 403 
          ? `Authentication error (${response.status}): ${errorMessage}` 
          : errorMessage,
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Fetch all Gmail labels
 */
export async function fetchLabels(accessToken: string): Promise<BackendResponse<GmailLabel[]>> {
  return fetchBackend<GmailLabel[]>('/gmail/labels', accessToken);
}

/**
 * Create a new Gmail label
 */
export async function createLabel(
  accessToken: string,
  name: string
): Promise<BackendResponse<GmailLabel>> {
  return fetchBackend<GmailLabel>('/gmail/labels', accessToken, {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
}

/**
 * Delete multiple Gmail labels by name
 */
export async function deleteLabels(
  accessToken: string,
  names: string[]
): Promise<BackendResponse<{ deleted: number; requested: number; errors?: string[] }>> {
  return fetchBackend('/gmail/labels', accessToken, {
    method: 'DELETE',
    body: JSON.stringify({ names }),
  });
}

/**
 * Delete ALL user-created labels from the Gmail account
 */
export async function deleteAllLabels(
  accessToken: string,
): Promise<BackendResponse<{ deleted: number; total: number; errors?: string[] }>> {
  return fetchBackend('/gmail/labels/all', accessToken, {
    method: 'DELETE',
  });
}

/**
 * Fetch Gmail messages matching a query
 */
export async function fetchMessages(
  accessToken: string,
  query: string = '',
  maxResults: number = 50
): Promise<BackendResponse<GmailMessage[]>> {
  const q = query.trim() ? query.trim() : 'in:inbox';
  const queryParam = `?q=${encodeURIComponent(q)}&maxResults=${maxResults}`;
  return fetchBackend<GmailMessage[]>(`/gmail/messages${queryParam}`, accessToken);
}

/**
 * Manually apply label to selected messages
 */
export async function applyLabelToMessages(
  accessToken: string,
  messageIds: string[],
  addLabelIds: string[]
): Promise<BackendResponse<{ modified: number }>> {
  return fetchBackend<{ modified: number }>('/gmail/modify', accessToken, {
    method: 'POST',
    body: JSON.stringify({ messageIds, addLabelIds }),
  });
}

/**
 * Start auto-categorization as a background job.
 * Returns a jobId that can be used with getJobStatus / connectJobStream.
 */
export async function runAutoRules(
  accessToken: string,
  query: string,
  rules: Rule[],
  maxResults: number = 25
): Promise<BackendResponse<{ jobId: string }>> {
  const backendRules = rules.map(rule => ({
    id: rule.id,
    condition: rule.condition === 'contains' ? 'subject' : rule.condition,
    value: rule.value,
    labelId: rule.labelId,
    color: (rule as any).color,
  }));

  return fetchBackend<{ jobId: string }>('/gmail/run-rules', accessToken, {
    method: 'POST',
    body: JSON.stringify({ query, rules: backendRules, maxResults }),
  });
}

/**
 * Poll current state of a background job.
 */
export async function getJobStatus(jobId: string): Promise<BackendResponse<any>> {
  try {
    const response = await fetch(`${BACKEND_URL}/jobs/${jobId}`);
    const data = await response.json();
    if (!response.ok) {
      return { success: false, error: data.error || 'Job not found' };
    }
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

/**
 * Open an SSE connection to stream job progress.
 * Returns an EventSource instance; caller must close it when done.
 */
export function connectJobStream(jobId: string): EventSource {
  return new EventSource(`${BACKEND_URL}/jobs/${jobId}/stream`);
}

