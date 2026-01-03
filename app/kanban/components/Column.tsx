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

export default function ColumnComponent({ column, onEditTask, onDeleteTask }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const taskIds = column.tasks.map((task) => task.id);

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border-2 transition-colors ${
        isOver ? "border-purple-500 bg-slate-800/70" : "border-slate-700/50"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">{column.title}</h2>
        <span className="text-sm text-slate-400 bg-slate-700/50 px-2 py-1 rounded">
          {column.tasks.length}
        </span>
      </div>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className="flex-1 space-y-3 min-h-[400px]">
          {column.tasks.length === 0 ? (
            <div className="flex items-center justify-center h-32 text-slate-500 text-sm border-2 border-dashed border-slate-700 rounded-lg">
              No tasks yet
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

