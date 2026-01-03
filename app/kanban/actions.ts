"use server";

import { revalidatePath } from "next/cache";
import { Task } from "./lib/types";
import { getTasksFromLocalStorage, saveTasksToLocalStorage, isUsingLocalStorage } from "./lib/db";
import { v4 as uuidv4 } from "uuid";

// Since we're using localStorage fallback, we'll implement client-side persistence
// In a real app with Prisma, these would be proper server actions with database calls

export async function getTasks(): Promise<Task[]> {
  // In production with Prisma:
  // const tasks = await prisma.task.findMany({ orderBy: [{ column: 'asc' }, { order: 'asc' }] });
  
  // For now, return mock data that will be synced with localStorage on client
  return [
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
}

export async function addTask(formData: FormData): Promise<{ success: boolean; task?: Task; error?: string }> {
  try {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const labelsStr = formData.get("labels") as string;
    const column = (formData.get("column") as Task["column"]) || "todo";

    if (!title || title.trim().length === 0) {
      return { success: false, error: "Title is required" };
    }

    const labels = labelsStr
      ? labelsStr.split(",").map((l) => l.trim()).filter(Boolean)
      : [];

    const newTask: Task = {
      id: uuidv4(),
      title: title.trim(),
      description: description?.trim() || undefined,
      labels,
      column,
      order: 0, // Will be adjusted by client
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // In production with Prisma:
    // await prisma.task.create({ data: newTask });

    revalidatePath("/kanban");
    return { success: true, task: newTask };
  } catch (error) {
    console.error("Error adding task:", error);
    return { success: false, error: "Failed to add task" };
  }
}

export async function updateTask(
  id: string,
  data: Partial<Omit<Task, "id" | "createdAt" | "updatedAt">>
): Promise<{ success: boolean; task?: Task; error?: string }> {
  try {
    if (!id) {
      return { success: false, error: "Task ID is required" };
    }

    const updatedTask: Task = {
      id,
      title: data.title || "",
      description: data.description,
      labels: data.labels,
      column: data.column || "todo",
      order: data.order ?? 0,
      createdAt: new Date(), // Would come from DB
      updatedAt: new Date(),
    };

    // In production with Prisma:
    // await prisma.task.update({ where: { id }, data: { ...data, updatedAt: new Date() } });

    revalidatePath("/kanban");
    return { success: true, task: updatedTask };
  } catch (error) {
    console.error("Error updating task:", error);
    return { success: false, error: "Failed to update task" };
  }
}

export async function deleteTask(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    if (!id) {
      return { success: false, error: "Task ID is required" };
    }

    // In production with Prisma:
    // await prisma.task.delete({ where: { id } });

    revalidatePath("/kanban");
    return { success: true };
  } catch (error) {
    console.error("Error deleting task:", error);
    return { success: false, error: "Failed to delete task" };
  }
}

export async function moveTask(
  id: string,
  newColumn: Task["column"],
  newOrder: number,
  tasksToUpdate: { id: string; column: Task["column"]; order: number }[]
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!id || !newColumn || newOrder < 0) {
      return { success: false, error: "Invalid parameters" };
    }

    // In production with Prisma, update all tasks in a transaction:
    // await prisma.$transaction([
    //   ...tasksToUpdate.map(task =>
    //     prisma.task.update({
    //       where: { id: task.id },
    //       data: { column: task.column, order: task.order, updatedAt: new Date() }
    //     })
    //   )
    // ]);

    revalidatePath("/kanban");
    return { success: true };
  } catch (error) {
    console.error("Error moving task:", error);
    return { success: false, error: "Failed to move task" };
  }
}

