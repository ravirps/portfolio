"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface AddTaskButtonProps {
  onClick: () => void;
}

export default function AddTaskButton({ onClick }: AddTaskButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl transition-all"
    >
      <Plus className="w-5 h-5 mr-2" />
      Add New Task
    </Button>
  );
}

