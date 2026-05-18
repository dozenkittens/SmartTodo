import { useState } from "react";
import { Search, Check, X } from "lucide-react";
import type { Task } from "../types/task";

type Filter = "all" | "active" | "completed";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "active", label: "Активные" },
  { value: "completed", label: "Выполненные" },
];

interface Props {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TasksManager({ tasks, onToggleTask, onDeleteTask }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const visible = tasks.filter((task) => {
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background p-8 md:p-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h2 className="text-[32px] mb-2 text-foreground">Менеджер задач</h2>
          <p className="text-muted-foreground">Просматривайте и управляйте всеми задачами</p>
        </div>

        <div className="rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск по названию задачи..."
                className="w-full rounded-[16px] bg-input-background py-3 pl-12 pr-4 outline-none ring-2 ring-transparent transition-all focus:ring-ring"
              />
            </div>
            <div className="flex gap-2">
              {FILTERS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setFilter(value)}
                  className={`rounded-[12px] px-6 py-2 transition-all ${
                    filter === value
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent text-accent-foreground hover:bg-accent/80"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-4 text-left text-muted-foreground">Название задачи</th>
                <th className="pb-4 text-left text-muted-foreground">Статус</th>
                <th className="pb-4 text-right text-muted-foreground">Действие</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-muted-foreground">
                    {search || filter !== "all" ? "Задачи не найдены" : "Задач пока нет"}
                  </td>
                </tr>
              ) : (
                visible.map((task) => (
                  <tr
                    key={task.id}
                    className="group border-b border-border/50 transition-colors hover:bg-accent/30"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => onToggleTask(task.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-[6px] border-2 border-foreground/20 transition-all hover:border-foreground"
                          aria-label={task.completed ? "Отметить как невыполненное" : "Отметить как выполненное"}
                        >
                          {task.completed && <Check className="h-4 w-4 text-foreground" />}
                        </button>
                        <span className={task.completed ? "text-muted-foreground line-through" : "text-foreground"}>
                          {task.text}
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span
                        className={`inline-flex rounded-[12px] px-3 py-1 ${
                          task.completed
                            ? "bg-accent text-muted-foreground"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {task.completed ? "Выполнено" : "Активна"}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        onClick={() => onDeleteTask(task.id)}
                        className="rounded-[8px] p-2 opacity-0 transition-all group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Удалить задачу"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
