import express, { type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { store } from "./store";
export const app = express();
app.use(express.json());
const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir, "..", "public")));

app.get("/api/todos", (req: Request, res: Response) => {     // ✅ Case 2: ?status filter
  const status = req.query.status;
  let list = store.all();
  if (status === "active") list = list.filter((t) => !t.done);
  else if (status === "completed") list = list.filter((t) => t.done);
  res.json(list);
});

app.post("/api/todos", (req: Request, res: Response) => {    // ✅ Case 2: validation
  const { title } = req.body ?? {};
  if (typeof title !== "string" || !title.trim()) return res.status(400).json({ error: "title required" });
  if (title.trim().length > 140) return res.status(400).json({ error: "title too long" });
  res.status(201).json(store.add(title.trim()));
});

app.patch("/api/todos/:id", (req, res) => {
  const t = store.setDone(Number(req.params.id), Boolean(req.body?.done));
  if (!t) return res.status(404).json({ error: "not found" });
  res.json(t);
});
app.delete("/api/todos/:id", (_req, res) => res.status(501).json({ error: "not this case" }));
if (process.env.NODE_ENV !== "test") app.listen(3000);
