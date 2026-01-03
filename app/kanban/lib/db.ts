import { Task } from "./types";

// Fallback to localStorage if Prisma is not configured
const USE_LOCAL_STORAGE = !process.env.DATABASE_URL;
const STORAGE_KEY = "kanban_tasks";

// Mock data for initial state
export const MOCK_TASKS: Task[] = [
  {
    id: "1",
    title: "Setup Next.js project",
    description: "Initialize Next.js with TypeScript and Tailwind",
    labels: ["setup", "backend"],
    column: "done",
    order: 0,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-01"),
  },
  {
    id: "2",
    title: "Design Kanban board UI",
    description: "Create mockups for the Kanban board interface",
    labels: ["design", "frontend"],
    column: "done",
    order: 1,
    createdAt: new Date("2026-01-02"),
    updatedAt: new Date("2026-01-02"),
  },
  {
    id: "3",
    title: "Implement drag and drop",
    description: "Add @dnd-kit for task reordering",
    labels: ["feature", "frontend"],
    column: "inprogress",
    order: 0,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-03"),
  },
  {
    id: "4",
    title: "Add task CRUD operations",
    description: "Create, read, update, and delete tasks",
    labels: ["feature", "backend"],
    column: "inprogress",
    order: 1,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-03"),
  },
  {
    id: "5",
    title: "Code review",
    description: "Review all code for best practices",
    labels: ["review"],
    column: "review",
    order: 0,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-03"),
  },
  {
    id: "6",
    title: "Write documentation",
    description: "Add README and inline comments",
    labels: ["documentation"],
    column: "todo",
    order: 0,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-03"),
  },
  {
    id: "7",
    title: "Deploy to production",
    description: "Deploy the Kanban board to Vercel",
    labels: ["deployment"],
    column: "todo",
    order: 1,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-03"),
  },
];

// LocalStorage functions
function getTasksFromLocalStorage(): Task[] {
  if (typeof window === "undefined") return MOCK_TASKS;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_TASKS));
      return MOCK_TASKS;
    }
    return JSON.parse(stored).map((task: any) => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
    }));
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return MOCK_TASKS;
  }
}

function saveTasksToLocalStorage(tasks: Task[]): void {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error writing to localStorage:", error);
  }
}

export function isUsingLocalStorage(): boolean {
  return USE_LOCAL_STORAGE;
}

export { getTasksFromLocalStorage, saveTasksToLocalStorage };

