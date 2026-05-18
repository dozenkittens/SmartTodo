import { useState } from "react";
import type { Task } from "../types/task";

const DEFAULT_TASKS: Task[] = [
  { id: "1", text: "Сходить в магазин", completed: false },
  { id: "2", text: "Записаться к стоматологу", completed: false },
  { id: "3", text: "Подготовить презентацию", completed: false },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);

  const addTask = (text: string) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text, completed: false },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, addTask, toggleTask, deleteTask };
}
