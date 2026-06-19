import express, { type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { store } from "./store";

export const app = express();
app.use(express.json());

const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir, "..", "public")));

// List todos
app.get("/api/todos", (_req: Request, res: Response) => {
  // 🛠 CASE 2: support ?status=active|completed   🛠 CASE 3: support ?sort=created|title
  res.json(store.all());
});

// Create a todo
app.post("/api/todos", (req: Request, res: Response) => {
  const { title } = req.body ?? {};
  // 🛠 CASE 2: validate — reject empty / non-string / too-long title with 400 before saving.
  res.status(201).json(store.add(title));
});

// Toggle done
app.patch("/api/todos/:id", (req: Request, res: Response) => {
  const t = store.setDone(Number(req.params.id), Boolean(req.body?.done));
  if (!t) return res.status(404).json({ error: "not found" });
  res.json(t);
});

// Delete a todo
app.delete("/api/todos/:id", (_req: Request, res: Response) => {
  // 🛠 CASE 1: implement deletion. The UI's × button already calls this endpoint.
  res.status(501).json({ error: "delete not implemented — this is Case 1" });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => console.log("Todo app → http://localhost:3000"));
}
