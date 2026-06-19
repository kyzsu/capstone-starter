# AI for Developers — Capstone: the Todo app

One small full-stack TypeScript app. Pick **one** case by your level, finish it in 35 minutes with AI as your co-pilot. Everything is pre-installed — focus on building, not setup.

## Run it
```bash
npm install        # already done in Codespaces
npm start          # → http://localhost:3000  (the UI)
npm test           # Vitest
```
Open the forwarded port 3000 to see the working app (list / add / toggle). The **delete (×) button is wired but the endpoint isn't built yet** — that's Case 1.

## The app
- `src/server.ts` — Express API: `GET/POST /api/todos`, `PATCH /api/todos/:id`, `DELETE /api/todos/:id` (stubbed).
- `src/store.ts` — in-memory todo store (seeded with 2 todos).
- `public/index.html` — tiny vanilla-JS frontend (no build step).

## Choose your case (all on this same app — see `CASES.md`)
| Case | Level | Build |
|------|-------|-------|
| **1 · Delete** | simple · all levels | Implement `DELETE /api/todos/:id` so the × button works |
| **2 · Validate + filter** | intermediate | Reject bad titles (400) and add `?status=active\|completed` filtering |
| **3 · Persist + sort** | hard · senior | Persist todos to a JSON file (survive restart) and add `?sort=created\|title` |

Stack: Node 20, TypeScript (via `tsx`, no build step), Express, Vitest.
Rules: build it *with* AI. Stuck > 5 min? Flag the trainer. It just has to ship.

> `SOLUTIONS/` is for the trainer — don't peek.
