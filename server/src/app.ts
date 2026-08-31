import express, { type Express } from "express";
import cors from "cors";

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

/**
 * Builds the Express app with an in-memory todo store. The store is created per
 * app instance so tests get a clean slate without touching global state.
 */
export function createApp(): Express {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const todos: Todo[] = [];
  let nextId = 1;

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/todos", (_req, res) => {
    res.json(todos);
  });

  app.post("/api/todos", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) {
      res.status(400).json({ error: "title is required" });
      return;
    }
    const todo: Todo = { id: nextId++, title, done: false };
    todos.push(todo);
    res.status(201).json(todo);
  });

  app.patch("/api/todos/:id", (req, res) => {
    const id = Number(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) {
      res.status(404).json({ error: "todo not found" });
      return;
    }
    if (typeof req.body?.done === "boolean") {
      todo.done = req.body.done;
    }
    res.json(todo);
  });

  app.delete("/api/todos/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
      res.status(404).json({ error: "todo not found" });
      return;
    }
    todos.splice(index, 1);
    res.status(204).end();
  });

  return app;
}
