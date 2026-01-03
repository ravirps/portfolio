"use client";

import { useState, useEffect } from "react";
import { Task } from "../lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Partial<Task>) => void;
  initialData?: Task;
}

export default function TaskDialog({ open, onOpenChange, onSubmit, initialData }: TaskDialogProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [labels, setLabels] = useState(initialData?.labels?.join(", ") || "");
  const [column, setColumn] = useState<Task["column"]>(initialData?.column || "todo");

  useEffect(() => {
    if (open) {
      setTitle(initialData?.title || "");
      setDescription(initialData?.description || "");
      setLabels(initialData?.labels?.join(", ") || "");
      setColumn(initialData?.column || "todo");
    }
  }, [open, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    const labelsArray = labels
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      labels: labelsArray,
      column,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setLabels("");
    setColumn("todo");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{initialData ? "Edit Task" : "Add New Task"}</DialogTitle>
            <DialogDescription>
              {initialData
                ? "Make changes to your task here."
                : "Create a new task for your Kanban board."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Title <span className="text-red-500">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title..."
                required
                autoFocus
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description..."
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="labels">Labels</Label>
              <Input
                id="labels"
                value={labels}
                onChange={(e) => setLabels(e.target.value)}
                placeholder="bug, feature, urgent (comma-separated)"
              />
              <p className="text-xs text-muted-foreground">
                Separate multiple labels with commas
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="column">Column</Label>
              <select
                id="column"
                value={column}
                onChange={(e) => setColumn(e.target.value as Task["column"])}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{initialData ? "Update" : "Create"} Task</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

