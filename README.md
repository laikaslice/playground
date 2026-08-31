# playground

Scratch space for experiments.

This repository currently hosts a small full-stack TypeScript playground used to
exercise the development environment end to end:

- **`server/`** — an Express + TypeScript JSON API (in-memory todo store).
- **`web/`** — a Vite + React + TypeScript frontend that talks to the API.

## Getting started

```bash
npm install        # install all workspaces
npm run dev        # run the API (:3001) and the web app (:5173) together
```

Then open http://localhost:5173. The Vite dev server proxies `/api/*` to the
API on port 3001.

## Common commands

| Command            | What it does                                      |
| ------------------ | ------------------------------------------------- |
| `npm run dev`      | Run API and web dev servers in parallel           |
| `npm run build`    | Type-check + build both workspaces                |
| `npm run typecheck`| Type-check both workspaces without emitting       |
| `npm run lint`     | Lint the repository with ESLint                   |
| `npm test`         | Run the server's Vitest suite                     |

## API

| Method   | Route             | Description            |
| -------- | ----------------- | ---------------------- |
| `GET`    | `/api/health`     | Health check           |
| `GET`    | `/api/todos`      | List todos             |
| `POST`   | `/api/todos`      | Create a todo          |
| `PATCH`  | `/api/todos/:id`  | Toggle `done`          |
| `DELETE` | `/api/todos/:id`  | Delete a todo          |
