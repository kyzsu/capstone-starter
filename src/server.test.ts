import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./server";

describe("todo api (starter)", () => {
  it("lists todos", async () => {
    const r = await request(app).get("/api/todos");
    expect(r.status).toBe(200);
    expect(Array.isArray(r.body)).toBe(true);
  });
  it("adds a todo", async () => {
    const r = await request(app).post("/api/todos").send({ title: "Write tests" });
    expect(r.status).toBe(201);
    expect(r.body.title).toBe("Write tests");
  });
  // Pick your case and add tests for it:
  it.todo("CASE 1: DELETE /api/todos/:id removes the todo");
  it.todo("CASE 2: POST rejects an empty title with 400");
  it.todo("CASE 3: todos persist across a restart");
});
