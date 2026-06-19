import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../../src/server";
describe("CASE 2 · validation + filter", () => {
  it("rejects an empty title with 400", async () => {
    expect((await request(app).post("/api/todos").send({ title: "  " })).status).toBe(400);
    expect((await request(app).post("/api/todos").send({})).status).toBe(400);
  });
  it("filters by status", async () => {
    await request(app).post("/api/todos").send({ title: "active one" });
    const active = (await request(app).get("/api/todos?status=active")).body;
    expect(active.every((t: any) => !t.done)).toBe(true);
    const done = (await request(app).get("/api/todos?status=completed")).body;
    expect(done.every((t: any) => t.done)).toBe(true);
  });
});
