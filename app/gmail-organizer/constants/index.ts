import { Category } from '../types';

function categoryDescription(
  llmDescription: string,
  examples: string[]
): string {
  return `${llmDescription}\n\nExamples: ${examples.join('; ')}`;
}

export interface CategoryColorScheme {
  dot: string;
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  badge: string;
  tagText: string;
}

export const CATEGORY_COLOR_MAP: Record<string, CategoryColorScheme> = {
  blue: {
    dot: 'bg-blue-500',
    cardBg: 'bg-blue-50/70 dark:bg-blue-950/40',
    cardBorder: 'border-blue-200 dark:border-blue-800',
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600',
    badge: 'bg-blue-500',
    tagText: 'text-blue-700 dark:text-blue-300',
  },
  emerald: {
    dot: 'bg-emerald-500',
    cardBg: 'bg-emerald-50/70 dark:bg-emerald-950/40',
    cardBorder: 'border-emerald-200 dark:border-emerald-800',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
    badge: 'bg-emerald-500',
    tagText: 'text-emerald-700 dark:text-emerald-300',
  },
  amber: {
    dot: 'bg-amber-500',
    cardBg: 'bg-amber-50/70 dark:bg-amber-950/40',
    cardBorder: 'border-amber-200 dark:border-amber-800',
    iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    badge: 'bg-amber-500',
    tagText: 'text-amber-700 dark:text-amber-300',
  },
  rose: {
    dot: 'bg-rose-500',
    cardBg: 'bg-rose-50/70 dark:bg-rose-950/40',
    cardBorder: 'border-rose-200 dark:border-rose-800',
    iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600',
    badge: 'bg-rose-500',
    tagText: 'text-rose-700 dark:text-rose-300',
  },
  slate: {
    dot: 'bg-slate-500',
    cardBg: 'bg-slate-50/70 dark:bg-slate-900/40',
    cardBorder: 'border-slate-200 dark:border-slate-700',
    iconBg: 'bg-gradient-to-br from-slate-500 to-gray-700',
    badge: 'bg-slate-500',
    tagText: 'text-slate-700 dark:text-slate-300',
  },
  violet: {
    dot: 'bg-violet-500',
    cardBg: 'bg-violet-50/70 dark:bg-violet-950/40',
    cardBorder: 'border-violet-200 dark:border-violet-800',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
    badge: 'bg-violet-500',
    tagText: 'text-violet-700 dark:text-violet-300',
  },
  cyan: {
    dot: 'bg-cyan-500',
    cardBg: 'bg-cyan-50/70 dark:bg-cyan-950/40',
    cardBorder: 'border-cyan-200 dark:border-cyan-800',
    iconBg: 'bg-gradient-to-br from-cyan-500 to-sky-600',
    badge: 'bg-cyan-500',
    tagText: 'text-cyan-700 dark:text-cyan-300',
  },
  red: {
    dot: 'bg-red-500',
    cardBg: 'bg-red-50/70 dark:bg-red-950/40',
    cardBorder: 'border-red-200 dark:border-red-800',
    iconBg: 'bg-gradient-to-br from-red-500 to-rose-600',
    badge: 'bg-red-500',
    tagText: 'text-red-700 dark:text-red-300',
  },
  indigo: {
    dot: 'bg-indigo-500',
    cardBg: 'bg-indigo-50/70 dark:bg-indigo-950/40',
    cardBorder: 'border-indigo-200 dark:border-indigo-800',
    iconBg: 'bg-gradient-to-br from-indigo-500 to-blue-600',
    badge: 'bg-indigo-500',
    tagText: 'text-indigo-700 dark:text-indigo-300',
  },
  teal: {
    dot: 'bg-teal-500',
    cardBg: 'bg-teal-50/70 dark:bg-teal-950/40',
    cardBorder: 'border-teal-200 dark:border-teal-800',
    iconBg: 'bg-gradient-to-br from-teal-500 to-emerald-600',
    badge: 'bg-teal-500',
    tagText: 'text-teal-700 dark:text-teal-300',
  },
};

const COLOR_KEYS = Object.keys(CATEGORY_COLOR_MAP);

export function getColorScheme(colorKey: string): CategoryColorScheme {
  return CATEGORY_COLOR_MAP[colorKey] || CATEGORY_COLOR_MAP.blue;
}

export function getNextColor(usedColors: string[]): string {
  const unused = COLOR_KEYS.filter(c => !usedColors.includes(c));
  if (unused.length > 0) return unused[0];
  return COLOR_KEYS[usedColors.length % COLOR_KEYS.length];
}

// Default categories that are pre-filled (using fixed IDs to avoid hydration issues)
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'career_and_interviews',
    label: 'Interviews & Career',
    color: 'blue',
    description: categoryDescription(
      'Assign ONLY when the email requires a timely, personal decision or action about your career: interviews, assessments you must complete, offers, compensation or role discussions, or a recruiter/hiring manager writing to you specifically (not a mailing list). Do NOT assign for: job alert digests, “jobs you may like”, LinkedIn/Naukri/Indeed automated notifications, newsletter roundups, webinar invites, or generic talent marketing.',
      [
        'Interview slot: confirm your availability for Senior Frontend',
        'Complete this take-home by Friday — link inside',
        'Offer letter and next steps — please review',
      ]
    ),
  },
  {
    id: 'finance_and_investments',
    label: 'Finance & Wealth',
    color: 'emerald',
    description: categoryDescription(
      'Assign ONLY when the email is about your actual money or obligations you must verify or act on: statements you should archive, bills due, tax filings or notices, trades/settlements you should confirm, loan or account changes, or fraud alerts that need review. Do NOT assign for: “pre-approved” offers, rewards/cashback marketing, credit card upsells, investment tips newsletters, or app engagement nudges.',
      [
        'Your statement for March is ready',
        'Payment due: credit card statement closing balance',
        'ITR filed successfully — acknowledgement attached',
      ]
    ),
  },
  {
    id: 'travel_and_bookings',
    label: 'Travel & Experiences',
    color: 'amber',
    description: categoryDescription(
      'Assign ONLY when there is a concrete booking, ticket, itinerary, or reservation you would rely on later: confirmations, changes, cancellations, or receipts tied to a specific trip or paid experience. Do NOT assign for: travel deal blasts, “explore destinations” emails, loyalty program promos, or generic app reminders with no specific booking.',
      [
        'Booking confirmed — hotel check-in details',
        'Your e-ticket and PNR',
        'Trip updated: gate change / delay notice',
      ]
    ),
  },
  {
    id: 'personal_and_relationships',
    label: 'Personal & Social',
    color: 'rose',
    description: categoryDescription(
      'Assign ONLY when a real person (or small group) is expecting your reply or coordination, or the message is clearly personal: family/friends, partner, direct plans, meaningful life events, or a personal purchase/gift that matters to someone you know. Do NOT assign for: social network “someone liked your post”, mailing lists, brand newsletters, or automated order spam that is not socially meaningful.',
      [
        'Are we still on for Saturday dinner?',
        'Mom — documents for the house',
        'Can you review this before we book?',
      ]
    ),
  },
  {
    id: 'security_and_auth',
    label: 'Security & Auth',
    color: 'slate',
    description: categoryDescription(
      'Assign ONLY for security or access events that deserve a conscious check: unrecognized logins, device added/removed, password or email changed, suspicious activity, breach notices, or recovery that could lock you out. Do NOT assign for: routine OTPs and short-lived codes, “verify your email” nudges, login notifications for your own expected sign-in, or generic security newsletters.',
      [
        'Unusual sign-in attempt — was this you?',
        'A new device was added to your account',
        'Your password was changed — if not you, secure your account',
      ]
    ),
  },
]

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
