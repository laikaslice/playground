import { useEffect, useState } from "react";

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    const res = await fetch("/api/todos");
    setTodos(await res.json());
  }

  useEffect(() => {
    refresh().catch(() => setError("Could not reach the API"));
  }, []);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      setError("Please enter a title");
      return;
    }
    setTitle("");
    await refresh();
  }

  async function toggle(todo: Todo) {
    await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: !todo.done }),
    });
    await refresh();
  }

  async function remove(todo: Todo) {
    await fetch(`/api/todos/${todo.id}`, { method: "DELETE" });
    await refresh();
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main>
      <h1>Playground Todos</h1>
      <p className="subtitle">
        Full-stack demo — React frontend talking to an Express API.
      </p>

      <form onSubmit={addTodo}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New todo title"
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo)}
              />
              {todo.title}
            </label>
            <button className="link" onClick={() => remove(todo)}>
              delete
            </button>
          </li>
        ))}
      </ul>

      <footer>
        {todos.length === 0
          ? "No todos yet — add one above."
          : `${remaining} of ${todos.length} remaining`}
      </footer>
    </main>
  );
}
