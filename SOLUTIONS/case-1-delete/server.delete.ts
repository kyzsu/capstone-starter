// Replace the DELETE handler in src/server.ts with this:
app.delete("/api/todos/:id", (req, res) => {
  const ok = store.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});
