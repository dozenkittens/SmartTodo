import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Download } from "lucide-react";
import type { Task } from "../types/task";

// Placeholder data — replace with real tracking later
const WEEKLY_DATA = [
  { day: "Пн", tasks: 2 },
  { day: "Вт", tasks: 3 },
  { day: "Ср", tasks: 1 },
  { day: "Чт", tasks: 4 },
  { day: "Пт", tasks: 2 },
];

interface Props {
  tasks: Task[];
}

export function Stats({ tasks }: Props) {
  const completed = tasks.filter((t) => t.completed).length;
  const active = tasks.length - completed;
  const rate =
    tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const exportReport = () => {
    const data = {
      generatedAt: new Date().toISOString(),
      summary: { total: tasks.length, completed, active, rate: `${rate}%` },
      tasks: tasks.map(({ id, text, completed }) => ({
        id,
        text,
        status: completed ? "completed" : "active",
      })),
      weeklyActivity: WEEKLY_DATA,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smarttodo-report-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-background p-8 md:p-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h2 className="text-[32px] mb-2 text-foreground">Статистика</h2>
          <p className="text-muted-foreground">
            Отслеживайте показатели продуктивности
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <h3 className="mb-4 text-muted-foreground">Процент выполнения</h3>
            <div className="text-[48px] mb-6 text-foreground">{rate}%</div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-accent">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${rate}%` }}
              />
            </div>
          </div>

          <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <h3 className="mb-4 text-muted-foreground">Задачи по статусу</h3>
            <div className="space-y-4">
              {[
                { label: "Выполнено", value: completed },
                { label: "Активных", value: active },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-foreground">{label}</span>
                  <span className="text-[24px] text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <h3 className="mb-6 text-[20px] text-foreground">
            Выполнено задач за неделю
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={WEEKLY_DATA}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#666666", fontSize: 14 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#666666", fontSize: 14 }}
                  allowDecimals={false}
                />
                <Bar dataKey="tasks" radius={[12, 12, 0, 0]} maxBarSize={60}>
                  {WEEKLY_DATA.map((_, i) => (
                    <Cell key={i} fill="#1E1E1E" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={exportReport}
            className="flex items-center gap-3 rounded-[16px] bg-primary px-8 py-4 text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            <Download className="h-5 w-5" />
            Экспорт отчёта
          </button>
        </div>
      </div>
    </div>
  );
}
