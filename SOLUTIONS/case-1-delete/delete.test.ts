import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../../src/server";
describe("CASE 1 · delete", () => {
  it("removes a todo and 404s on a missing id", async () => {
    const made = await request(app).post("/api/todos").send({ title: "delete me" });
    const id = made.body.id;
    expect((await request(app).delete(`/api/todos/${id}`)).status).toBe(204);
    const list = (await request(app).get("/api/todos")).body;
    expect(list.find((t: any) => t.id === id)).toBeUndefined();
    expect((await request(app).delete(`/api/todos/999999`)).status).toBe(404);
  });
});
