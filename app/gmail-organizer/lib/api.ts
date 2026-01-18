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
 * Fetch Gmail messages matching a query
 */
export async function fetchMessages(
  accessToken: string,
  query: string = '',
  maxResults: number = 50
): Promise<BackendResponse<GmailMessage[]>> {
  const queryParam = query ? `?q=${encodeURIComponent(query)}&maxResults=${maxResults}` : `?maxResults=${maxResults}`;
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
 * Run auto-categorization rules on matching emails
 */
export async function runAutoRules(
  accessToken: string,
  query: string,
  rules: Rule[]
): Promise<BackendResponse<AutoRunResult>> {
  // Convert frontend rules to backend format
  const backendRules = rules.map(rule => ({
    id: rule.id, // Include id so backend can return it in details
    condition: rule.condition === 'contains' ? 'subject' : rule.condition, // Backend only supports 'sender' | 'subject'
    value: rule.value,
    labelId: rule.labelId,
  }));

  return fetchBackend<AutoRunResult>('/gmail/run-rules', accessToken, {
    method: 'POST',
    body: JSON.stringify({ query, rules: backendRules }),
  });
}

