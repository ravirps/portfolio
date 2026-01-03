"use client";

import { useState, useEffect, useOptimistic, startTransition } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { Task, Column } from "../lib/types";
import { moveTask, addTask, updateTask, deleteTask } from "../actions";
import { reorderTasks } from "../lib/utils";
import ColumnComponent from "./Column";
import TaskCard from "./TaskCard";
import TaskDialog from "./TaskDialog";
import AddTaskButton from "./AddTaskButton";
import { toast } from "react-toastify";

interface KanbanBoardProps {
  initialColumns: Column[];
}

export default function KanbanBoard({ initialColumns }: KanbanBoardProps) {
  const [mounted, setMounted] = useState(false);
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(() => 
    initialColumns.flatMap((col) => col.tasks)
  );
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  // Prevent hydration mismatch by only rendering DnD on client
  useEffect(() => {
    setMounted(true);
  }, []);

  // Optimistic updates
  const [optimisticTasks, setOptimisticTasks] = useOptimistic(
    tasks,
    (state, newTasks: Task[]) => newTasks
  );

  // Sync localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("kanban_tasks");
      if (stored) {
        try {
          const storedTasks = JSON.parse(stored).map((task: any) => ({
            ...task,
            createdAt: new Date(task.createdAt),
            updatedAt: new Date(task.updatedAt),
          }));
          setTasks(storedTasks);
        } catch (error) {
          console.error("Error loading tasks from localStorage:", error);
        }
      } else {
        // Initialize localStorage with initial tasks
        const initialTasks = initialColumns.flatMap((col) => col.tasks);
        localStorage.setItem("kanban_tasks", JSON.stringify(initialTasks));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && tasks.length > 0) {
      localStorage.setItem("kanban_tasks", JSON.stringify(tasks));
    }

    // Regroup columns whenever tasks change
    const newColumns = [
      {
        id: "todo" as const,
        title: "To Do",
        tasks: tasks.filter((t) => t.column === "todo").sort((a, b) => a.order - b.order),
      },
      {
        id: "inprogress" as const,
        title: "In Progress",
        tasks: tasks.filter((t) => t.column === "inprogress").sort((a, b) => a.order - b.order),
      },
      {
        id: "review" as const,
        title: "Review",
        tasks: tasks.filter((t) => t.column === "review").sort((a, b) => a.order - b.order),
      },
      {
        id: "done" as const,
        title: "Done",
        tasks: tasks.filter((t) => t.column === "done").sort((a, b) => a.order - b.order),
      },
    ];
    setColumns(newColumns);
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }

    const taskId = active.id as string;
    const overId = over.id as string;

    // Find the task being dragged
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
      setActiveTask(null);
      return;
    }

    // Determine the new column
    let newColumn = task.column;
    let newOrder = task.order;

    // Check if dropped over a column
    if (overId === "todo" || overId === "inprogress" || overId === "review" || overId === "done") {
      newColumn = overId;
      const columnTasks = tasks.filter((t) => t.column === newColumn && t.id !== taskId);
      newOrder = columnTasks.length;
    } else {
      // Dropped over another task
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask) {
        newColumn = overTask.column;
        newOrder = overTask.order;
      }
    }

    // Optimistically update the UI within a transition
    startTransition(() => {
      const newTasks = reorderTasks(tasks, taskId, newColumn, newOrder);
      setOptimisticTasks(newTasks);
      setTasks(newTasks);
    });

    // Call server action
    try {
      const newTasks = reorderTasks(tasks, taskId, newColumn, newOrder);
      const tasksToUpdate = newTasks
        .filter((t) => t.column === newColumn || t.column === task.column)
        .map((t) => ({ id: t.id, column: t.column, order: t.order }));

      await moveTask(taskId, newColumn, newOrder, tasksToUpdate);
    } catch (error) {
      console.error("Error moving task:", error);
      // Revert on error
      startTransition(() => {
        setTasks(tasks);
      });
      toast.error("Failed to move task");
    }

    setActiveTask(null);
  };

  const handleAddTask = async (data: Partial<Task>) => {
    const formData = new FormData();
    formData.append("title", data.title || "");
    formData.append("description", data.description || "");
    formData.append("labels", data.labels?.join(",") || "");
    formData.append("column", data.column || "todo");

    try {
      const result = await addTask(formData);
      if (result.success && result.task) {
        const columnTasks = tasks.filter((t) => t.column === result.task!.column);
        const newTask = { ...result.task, order: columnTasks.length };
        
        startTransition(() => {
          const newTasks = [...tasks, newTask];
          setOptimisticTasks(newTasks);
          setTasks(newTasks);
        });
        
        toast.success("Task added successfully!");
      } else {
        toast.error(result.error || "Failed to add task");
      }
    } catch (error) {
      console.error("Error adding task:", error);
      toast.error("Failed to add task");
    }

    setIsDialogOpen(false);
  };

  const handleUpdateTask = async (id: string, data: Partial<Task>) => {
    const oldTask = tasks.find((t) => t.id === id);
    if (!oldTask) return;

    // Optimistically update within transition
    startTransition(() => {
      const newTasks = tasks.map((t) =>
        t.id === id ? { ...t, ...data, updatedAt: new Date() } : t
      );
      setOptimisticTasks(newTasks);
      setTasks(newTasks);
    });

    try {
      const result = await updateTask(id, data);
      if (!result.success) {
        // Revert on error
        startTransition(() => {
          setTasks(tasks);
        });
        toast.error(result.error || "Failed to update task");
      } else {
        toast.success("Task updated successfully!");
      }
    } catch (error) {
      console.error("Error updating task:", error);
      startTransition(() => {
        setTasks(tasks);
      });
      toast.error("Failed to update task");
    }

    setIsDialogOpen(false);
    setEditingTask(undefined);
  };

  const handleDeleteTask = async (id: string) => {
    // Optimistically remove within transition
    startTransition(() => {
      const newTasks = tasks.filter((t) => t.id !== id);
      setOptimisticTasks(newTasks);
      setTasks(newTasks);
    });

    try {
      const result = await deleteTask(id);
      if (!result.success) {
        // Revert on error
        startTransition(() => {
          setTasks(tasks);
        });
        toast.error(result.error || "Failed to delete task");
      } else {
        toast.success("Task deleted successfully!");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
      startTransition(() => {
        setTasks(tasks);
      });
      toast.error("Failed to delete task");
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingTask(undefined);
  };

  // Keyboard shortcut: "N" to open new task modal
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "n" && !isDialogOpen && !e.metaKey && !e.ctrlKey) {
        const activeElement = document.activeElement;
        if (activeElement?.tagName !== "INPUT" && activeElement?.tagName !== "TEXTAREA") {
          setIsDialogOpen(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isDialogOpen]);

  // Show loading skeleton until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <>
        <div className="mb-4 flex justify-end items-center">
          <AddTaskButton onClick={() => setIsDialogOpen(true)} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => (
            <div
              key={column.id}
              className="flex flex-col bg-white dark:bg-gray-800 rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-base font-bold text-gray-800 dark:text-white">{column.title}</h2>
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2.5 py-1 rounded-full">
                  {column.tasks.length}
                </span>
              </div>
              <div className="flex-1 space-y-3 min-h-[400px]">
                {column.tasks.map((task) => (
                  <div key={task.id} className="rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 cursor-pointer hover:shadow-md transition-all">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{task.title}</h3>
                    {task.description && (
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{task.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="mb-4 flex justify-end items-center">
        <AddTaskButton onClick={() => setIsDialogOpen(true)} />
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          {columns.map((column) => (
            <ColumnComponent
              key={column.id}
              column={column}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} isDragging />
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskDialog
        open={isDialogOpen}
        onOpenChange={handleCloseDialog}
        onSubmit={(data) => {
          if (editingTask) {
            handleUpdateTask(editingTask.id, data);
          } else {
            handleAddTask(data);
          }
        }}
        initialData={editingTask}
      />
    </>
  );
}

