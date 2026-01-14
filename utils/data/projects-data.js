export const projectsData = [
    {
        id: 1,
        name: 'Gmail Smart Organizer',
        description: "An AI-powered email management tool with a beautiful wizard-based interface. Users define custom categories, select date ranges, and automatically organize thousands of emails in seconds. Built with Next.js 15 and NextAuth v5.",
        features: [
            'Step-by-step wizard interface for seamless user experience',
            'Custom category creation with label names and keyword descriptions',
            'Date range selector to process emails from specific time periods',
            'Option to re-categorize already labeled emails',
            'Real-time processing with animated progress tracking',
            'Detailed results breakdown showing counts per category',
            'Standalone app with fresh gradient theme (blue to purple)',
            'Google OAuth integration for secure Gmail access'
        ],
        tools: ['Next.js 15', 'TypeScript', 'NextAuth v5', 'Gmail API', 'Tailwind CSS', 'shadcn/ui', 'Node.js Backend'],
        role: 'Full Stack Developer',
        highlights: [
            'Wizard-Based UX',
            'AI-Powered Categorization',
            'Real-Time Processing',
            'Beautiful Modern Design'
        ],
        code: '',
        launchText: 'Launch Gmail Organizer',
        demo: '/gmail-organizer',
        image: '',
    },
    {
        id: 2,
        name: 'Interactive Kanban Board',
        description: "A production-ready Kanban board showcasing modern Next.js development with enterprise-grade features and best practices.",
        features: [
            'Drag-and-drop task management with @dnd-kit for smooth interactions',
            'Optimistic UI updates using React 19\'s useOptimistic hook for instant feedback',
            'Type-safe Server Actions for all data mutations',
            'Real-time persistence with localStorage (Prisma-ready)',
            'Fully responsive design with dark mode support',
            'Accessible components built with shadcn/ui',
            'Double-click to edit, full-card drag support',
            'Clean architecture with 100% TypeScript coverage'
        ],
        tools: ['Next.js 15', 'TypeScript', 'React 19', '@dnd-kit', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'Server Actions'],
        role: 'Full Stack Developer',
        highlights: [
            'Server Components & Server Actions',
            'Optimistic UI Pattern',
            'Advanced Drag & Drop',
            'Type-Safe API'
        ],
        code: '',
        demo: '/kanban',
        launchText: 'Launch Kanban Board',
        image: '',
    }
];


// Do not remove any property.
// Leave it blank instead as shown below

// {
//     id: 1,
//     name: '',
//     description: "",
//     tools: [],
//     role: '',
//     code: '',
//     demo: '',
// },