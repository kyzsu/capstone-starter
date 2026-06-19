import express, { type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { store } from "./store";
export const app = express();
app.use(express.json());
const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir, "..", "public")));
app.get("/api/todos", (req: Request, res: Response) => {     // ✅ Case 3: ?sort
  const sort = req.query.sort;
  let list = [...store.all()];
  if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "created") list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  res.json(list);
});
app.post("/api/todos", (req, res) => res.status(201).json(store.add(req.body?.title)));
app.patch("/api/todos/:id", (req, res) => {
  const t = store.setDone(Number(req.params.id), Boolean(req.body?.done));
  if (!t) return res.status(404).json({ error: "not found" });
  res.json(t);
});
app.delete("/api/todos/:id", (req, res) => {
  const ok = store.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});
if (process.env.NODE_ENV !== "test") app.listen(3000);
