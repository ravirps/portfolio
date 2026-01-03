"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Column, Task } from "../lib/types";
import TaskCard from "./TaskCard";

interface ColumnProps {
  column: Column;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const columnColors = {
  todo: "from-blue-500 to-blue-600",
  inprogress: "from-amber-500 to-orange-500",
  review: "from-purple-500 to-indigo-500",
  done: "from-green-500 to-emerald-600",
};

export default function ColumnComponent({ column, onEditTask, onDeleteTask }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const taskIds = column.tasks.map((task) => task.id);
  const gradientColor = columnColors[column.id as keyof typeof columnColors] || "from-gray-500 to-gray-600";

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col bg-white dark:bg-gray-800 rounded-xl p-4 border-2 transition-all shadow-sm ${
        isOver 
          ? "border-blue-400 dark:border-blue-500 shadow-lg scale-[1.02] bg-blue-50 dark:bg-gray-700" 
          : "border-gray-200 dark:border-gray-700"
      }`}
    >
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${gradientColor}`}></div>
          <h2 className="text-base font-bold text-gray-800 dark:text-white">{column.title}</h2>
        </div>
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2.5 py-1 rounded-full">
          {column.tasks.length}
        </span>
      </div>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-3 min-h-[400px]">
          {column.tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-gray-400 dark:text-gray-500 text-sm border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50">
              <svg className="w-8 h-8 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Drop tasks here</span>
            </div>
          ) : (
            column.tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={() => onEditTask(task)}
                onDelete={() => onDeleteTask(task.id)}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
}

