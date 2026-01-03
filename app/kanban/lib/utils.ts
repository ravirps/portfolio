import { Task, Column } from "./types";

export function groupTasksByColumn(tasks: Task[]): Column[] {
  const columns: Column[] = [
    { id: "todo", title: "To Do", tasks: [] },
    { id: "inprogress", title: "In Progress", tasks: [] },
    { id: "review", title: "Review", tasks: [] },
    { id: "done", title: "Done", tasks: [] },
  ];

  tasks.forEach((task) => {
    const column = columns.find((col) => col.id === task.column);
    if (column) {
      column.tasks.push(task);
    }
  });

  // Sort tasks by order within each column
  columns.forEach((column) => {
    column.tasks.sort((a, b) => a.order - b.order);
  });

  return columns;
}

export function reorderTasks(
  tasks: Task[],
  taskId: string,
  newColumn: Column["id"],
  newOrder: number
): Task[] {
  const taskToMove = tasks.find((t) => t.id === taskId);
  if (!taskToMove) return tasks;

  const oldColumn = taskToMove.column;
  const updatedTasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, column: newColumn, order: newOrder };
    }

    // Reorder tasks in the old column
    if (task.column === oldColumn && task.order > taskToMove.order) {
      return { ...task, order: task.order - 1 };
    }

    // Reorder tasks in the new column
    if (task.column === newColumn && task.order >= newOrder) {
      return { ...task, order: task.order + 1 };
    }

    return task;
  });

  return updatedTasks;
}

