import { GmailLabel, GmailMessage } from '../types';

/**
 * Mock labels for demo/testing
 */
export const mockLabels: GmailLabel[] = [
  { id: 'INBOX', name: 'INBOX', type: 'system' },
  { id: 'SENT', name: 'SENT', type: 'system' },
  { id: 'DRAFT', name: 'DRAFT', type: 'system' },
  { id: 'Label_1', name: 'Work', type: 'user' },
  { id: 'Label_2', name: 'Personal', type: 'user' },
  { id: 'Label_3', name: 'Newsletter', type: 'user' },
  { id: 'Label_4', name: 'Important', type: 'user' },
];

/**
 * Mock messages for demo/testing
 */
export const mockMessages: GmailMessage[] = [
  {
    id: 'msg_1',
    threadId: 'thread_1',
    subject: 'Team Meeting Tomorrow',
    from: 'manager@company.com',
    snippet: 'Hi team, reminder about our weekly sync meeting tomorrow at 10 AM...',
    date: '2026-01-03',
    labelIds: ['INBOX'],
  },
  {
    id: 'msg_2',
    threadId: 'thread_2',
    subject: 'Weekly Newsletter - Tech Updates',
    from: 'newsletter@techsite.com',
    snippet: 'This week in technology: AI advancements, new frameworks, and more...',
    date: '2026-01-02',
    labelIds: ['INBOX'],
  },
  {
    id: 'msg_3',
    threadId: 'thread_3',
    subject: 'Your Account Statement',
    from: 'noreply@bank.com',
    snippet: 'Your monthly account statement is now available...',
    date: '2026-01-01',
    labelIds: ['INBOX'],
  },
  {
    id: 'msg_4',
    threadId: 'thread_4',
    subject: 'Re: Project Proposal',
    from: 'client@business.com',
    snippet: 'Thanks for sending over the proposal. I have reviewed it and...',
    date: '2026-01-02',
    labelIds: ['INBOX'],
  },
  {
    id: 'msg_5',
    threadId: 'thread_5',
    subject: 'Special Offer: 50% Off!',
    from: 'marketing@store.com',
    snippet: 'Don\'t miss out on our biggest sale of the year...',
    date: '2025-12-30',
    labelIds: ['INBOX'],
  },
];

/**
 * Generate more mock messages
 */
export function generateMockMessages(count: number = 50): GmailMessage[] {
  const senders = [
    'john@company.com',
    'sarah@business.com',
    'newsletter@tech.com',
    'support@service.com',
    'team@startup.com',
  ];
  
  const subjects = [
    'Project Update',
    'Meeting Notes',
    'Quick Question',
    'Newsletter',
    'Invoice',
  ];
  
  const messages: GmailMessage[] = [];
  
  for (let i = 0; i < count; i++) {
    messages.push({
      id: `msg_${i + 1}`,
      threadId: `thread_${i + 1}`,
      subject: `${subjects[i % subjects.length]} ${i + 1}`,
      from: senders[i % senders.length],
      snippet: `This is a preview of email message number ${i + 1}...`,
      date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
      labelIds: ['INBOX'],
    });
  }
  
  return messages;
}

