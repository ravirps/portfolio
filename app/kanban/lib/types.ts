export interface Task {
  id: string;
  title: string;
  description?: string;
  labels?: string[];
  column: "todo" | "inprogress" | "review" | "done";
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Column {
  id: "todo" | "inprogress" | "review" | "done";
  title: string;
  tasks: Task[];
}

export const COLUMNS: { id: Column["id"]; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];

