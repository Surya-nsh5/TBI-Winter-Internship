import { useEffect } from "react";
import { AddTaskForm } from "../../components/AddTaskForm";
import { Header } from "../../components/Header";
import { TaskList } from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types/task";

const FILTERS: Filter[] = ["all", "active", "done"];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");

  const openCount = tasks.filter((t) => !t.done).length;

  useEffect(() => {
    document.title = `${openCount} open ${openCount === 1 ? "task" : "tasks"} - TaskFlow`;
  }, [openCount]);

  const addTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const editTask = (id: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
    );
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <main className="board">
      <Header openCount={openCount} />

      <AddTaskForm onAdd={addTask} />

      <div className="filter-bar" role="group" aria-label="Filter tasks">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <TaskList
        tasks={visibleTasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </main>
  );
}
