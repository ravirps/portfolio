import { Suspense } from "react";
import Link from "next/link";
import { getTasks } from "./actions";
import KanbanBoard from "./components/KanbanBoard";
import { groupTasksByColumn } from "./lib/utils";
import { ArrowLeft, Sparkles, Zap, Code2 } from "lucide-react";

export const metadata = {
  title: "Kanban Board – Next.js Demo",
  description: "A modern Kanban board built with Next.js, TypeScript, Tailwind, and @dnd-kit",
};

export default async function KanbanPage() {
  const tasks = await getTasks();
  const columns = groupTasksByColumn(tasks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Custom Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Portfolio</span>
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-700"></div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                    Kanban Board
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Next.js Demo Project
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
              <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Built with Next.js 15 & React 19
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Info Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
              <Code2 className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold mb-2">
                Modern React Patterns & Best Practices
              </h2>
              <p className="text-sm text-blue-50 mb-4">
                This Kanban board showcases Server Components, Server Actions, Optimistic UI updates, and advanced drag-and-drop interactions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                  <span className="text-lg">🎯</span>
                  <span className="text-sm"><strong>Drag</strong> cards to move</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                  <span className="text-lg">✏️</span>
                  <span className="text-sm"><strong>Double-click</strong> to edit</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 backdrop-blur-sm">
                  <span className="text-lg">⌨️</span>
                  <span className="text-sm">Press <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-xs font-mono">N</kbd> for new task</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <Suspense fallback={<KanbanSkeleton />}>
          <KanbanBoard initialColumns={columns} />
        </Suspense>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
            <p>Built with ❤️ using Next.js, TypeScript, Tailwind CSS & @dnd-kit</p>
            <Link
              href="/"
              className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              View More Projects →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function KanbanSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-xl p-4 min-h-[500px] animate-pulse border border-gray-200 dark:border-gray-700"
        >
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((j) => (
              <div key={j} className="h-24 bg-gray-100 dark:bg-gray-700/50 rounded-lg"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

