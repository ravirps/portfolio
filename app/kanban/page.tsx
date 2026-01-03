import { Suspense } from "react";
import { getTasks } from "./actions";
import KanbanBoard from "./components/KanbanBoard";
import { groupTasksByColumn } from "./lib/utils";

export const metadata = {
  title: "Kanban Board – Next.js Demo",
  description: "A modern Kanban board built with Next.js, TypeScript, Tailwind, and @dnd-kit",
};

export default async function KanbanPage() {
  const tasks = await getTasks();
  const columns = groupTasksByColumn(tasks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Kanban Board – Next.js Demo
          </h1>
          <p className="text-slate-300 mb-3">
            Showcasing Server Components, Server Actions, Optimistic Updates & @dnd-kit
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center gap-2">
              <span className="text-purple-400">🎯</span>
              <span><strong>Drag</strong> any task card to move it</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">✏️</span>
              <span><strong>Double-click</strong> task to edit, or use edit button</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">⌨️</span>
              <span>Press <kbd className="px-2 py-0.5 bg-slate-700 rounded text-xs">N</kbd> to add new task</span>
            </div>
          </div>
        </header>

        <Suspense fallback={<KanbanSkeleton />}>
          <KanbanBoard initialColumns={columns} />
        </Suspense>
      </div>
    </div>
  );
}

function KanbanSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-slate-800/50 rounded-lg p-4 min-h-[500px] animate-pulse"
        >
          <div className="h-6 bg-slate-700 rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((j) => (
              <div key={j} className="h-24 bg-slate-700 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

