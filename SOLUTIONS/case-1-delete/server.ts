import express, { type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { store } from "./store";
export const app = express();
app.use(express.json());
const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir, "..", "public")));
app.get("/api/todos", (_req, res) => res.json(store.all()));
app.post("/api/todos", (req, res) => res.status(201).json(store.add(req.body?.title)));
app.patch("/api/todos/:id", (req, res) => {
  const t = store.setDone(Number(req.params.id), Boolean(req.body?.done));
  if (!t) return res.status(404).json({ error: "not found" });
  res.json(t);
});
app.delete("/api/todos/:id", (req, res) => {                 // ✅ Case 1
  const ok = store.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});
if (process.env.NODE_ENV !== "test") app.listen(3000, () => console.log("→ http://localhost:3000"));
