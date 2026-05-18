import { BrowserRouter, Routes, Route } from "react-router";
import { Navigation } from "./components/layout/Navigation";
import { Dashboard } from "./pages/Dashboard";
import { TasksManager } from "./pages/TasksManager";
import { Stats } from "./pages/Stats";
import { useTasks } from "./hooks/useTasks";

export default function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onAddTask={addTask}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/tasks"
            element={<TasksManager tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />}
          />
          <Route path="/stats" element={<Stats tasks={tasks} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
