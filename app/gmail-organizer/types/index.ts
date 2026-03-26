export interface Category {
  id: string;
  label: string;
  description: string;
  color: string;
}

export interface Rule {
  id: string;
  condition: 'sender' | 'subject' | 'contains';
  value: string;
  labelId: string;
  labelName?: string;
}

export interface GmailLabel {
  id: string;
  name: string;
  type?: string;
  messageListVisibility?: string;
  labelListVisibility?: string;
}

export interface GmailMessage {
  id: string;
  threadId: string;
  labelIds?: string[];
  snippet: string;
  subject: string;
  from: string;
  date?: string;
}

export interface AutoRunResult {
  success: boolean;
  totalProcessed: number;
  totalMatched: number;
  errors?: string[];
  details?: {
    ruleId: string;
    matched: number;
    applied: number;
  }[];
}

export interface BackendResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

