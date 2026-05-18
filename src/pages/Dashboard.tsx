import { useState } from "react";
import type { Task } from "../types/task";
import { StatCard } from "../components/StatCard";
import { TaskItem } from "../components/TaskItem";

interface Props {
  tasks: Task[];
  onAddTask: (text: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function Dashboard({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: Props) {
  const [input, setInput] = useState("");

  const completed = tasks.filter((t) => t.completed).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAddTask(input.trim());
    setInput("");
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background p-8 md:p-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h2 className="text-[32px] mb-2 text-foreground">
            Привет, Пользователь!
          </h2>
          <p className="text-muted-foreground">
            Управляйте своими задачами эффективно
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <StatCard label="Всего задач" value={tasks.length} />
          <StatCard label="Выполнено" value={completed} />
          <StatCard label="Активных" value={tasks.length - completed} />
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Новая задача..."
              className="flex-1 rounded-[16px] bg-input-background px-6 py-3 outline-none ring-2 ring-transparent transition-all focus:ring-ring"
            />
            <button
              type="submit"
              className="flex items-center gap-2 rounded-[16px] bg-primary px-8 py-3 text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              + Добавить задачу
            </button>
          </form>
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <h3 className="mb-6 text-[20px] text-foreground">Ваши задачи</h3>
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                Задач пока нет. Добавьте первую!
              </p>
            ) : (
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => onToggleTask(task.id)}
                  onDelete={() => onDeleteTask(task.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
