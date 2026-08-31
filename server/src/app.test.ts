import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";

describe("todos API", () => {
  it("reports health", async () => {
    const res = await request(createApp()).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("starts with an empty list", async () => {
    const res = await request(createApp()).get("/api/todos");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates, updates, and deletes a todo", async () => {
    const app = createApp();

    const created = await request(app).post("/api/todos").send({ title: "write tests" });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ id: 1, title: "write tests", done: false });

    const updated = await request(app).patch("/api/todos/1").send({ done: true });
    expect(updated.status).toBe(200);
    expect(updated.body.done).toBe(true);

    const removed = await request(app).delete("/api/todos/1");
    expect(removed.status).toBe(204);

    const list = await request(app).get("/api/todos");
    expect(list.body).toEqual([]);
  });

  it("rejects a todo without a title", async () => {
    const res = await request(createApp()).post("/api/todos").send({ title: "  " });
    expect(res.status).toBe(400);
  });
});
