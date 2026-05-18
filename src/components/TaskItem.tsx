import { Check, X } from "lucide-react";
import type { Task } from "../../types/task";

interface Props {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <div className="group flex items-center gap-4 rounded-[16px] bg-input-background p-4 transition-all hover:bg-accent">
      <button
        onClick={onToggle}
        className="flex h-6 w-6 items-center justify-center rounded-[6px] border-2 border-foreground/20 transition-all hover:border-foreground"
        aria-label={task.completed ? "Отметить как невыполненное" : "Отметить как выполненное"}
      >
        {task.completed && <Check className="h-4 w-4 text-foreground" />}
      </button>

      <span className={`flex-1 transition-all ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
        {task.text}
      </span>

      <button
        onClick={onDelete}
        className="opacity-0 transition-all group-hover:opacity-100 hover:text-destructive"
        aria-label="Удалить задачу"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}
