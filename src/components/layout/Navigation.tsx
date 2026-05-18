import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Главная" },
  { to: "/tasks", label: "Задачи" },
  { to: "/stats", label: "Статистика" },
];

export function Navigation() {
  return (
    <nav className="border-b border-border bg-white">
      <div className="mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] tracking-tight text-foreground">SmartTodo</h1>
          <div className="flex gap-2">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  `px-6 py-2 transition-colors duration-200 ${
                    isActive
                      ? "border-b-2 border-primary text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
