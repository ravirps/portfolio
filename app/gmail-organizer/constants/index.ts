import { Category } from '../types';

// Default categories that are pre-filled (using fixed IDs to avoid hydration issues)
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'default-category-primary',
    label: 'Primary',
    description: 'This category is for direct person-to-person emails, important personal messages, emails from known contacts that are not promotional or automated, and any email that appears to require immediate attention or reply.',
  },
  {
    id: 'default-category-work',
    label: 'Work',
    description: 'This category is for professional or job-related emails: messages from colleagues, clients, bosses, recruiters, work tools (Slack, Zoom, Jira, etc.), meeting invites, project updates, invoices related to work, or emails containing work-specific keywords like \'meeting\', \'deadline\', \'report\', \'client\'.',
  },
  {
    id: 'default-category-personal',
    label: 'Personal',
    description: 'This category is for non-work emails from friends, family, or personal contacts: casual conversations, invitations, personal updates, photos, or messages that are clearly not promotional, automated, or professional.',
  },
  {
    id: 'default-category-promotions',
    label: 'Promotions',
    description: 'This category is for marketing, advertisements, deals, discounts, product recommendations, sales newsletters, coupons, or any email intended to sell something or promote a brand.',
  },
];

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001';


