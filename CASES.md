# Capstone Cases — pick one

All three modify the **same** todo app. Use AI for every step.

## Case 1 · Delete a todo  — *simple, all levels*
The UI's × button already calls `DELETE /api/todos/:id`, but the endpoint returns 501.
- **Build:** implement deletion in `src/server.ts` using `store.remove(id)`. Return `204` on success, `404` if the id doesn't exist.
- **Ship:** the × button removes the row; `npm test` has a passing delete test.
- **Prompt idea:** *"Implement this Express DELETE handler using store.remove(id): 204 on success, 404 if not found. TypeScript, return code only."*

## Case 2 · Validate input + filter  — *intermediate*
Right now `POST /api/todos` accepts anything (even an empty title), and `GET` always returns everything.
- **Build:** (a) validate POST — reject non-string / empty / >140-char titles with `400`; (b) support `GET /api/todos?status=active|completed|all`.
- **Ship:** invalid POST → 400; the filter returns the right subset; tests for both.
- **Stretch:** wire Active/Completed filter buttons into `public/index.html`.
- **Prompt idea:** *"Add validation to this POST route (reject empty/non-string/>140 chars with 400) and add a ?status filter to the GET route. Full PTCC."*

## Case 3 · Persist + sort  — *hard, senior*
The store is in-memory — restart the server and everything resets.
- **Build:** (a) persist todos to `data/todos.json` (load on start, save on every change); (b) add `GET /api/todos?sort=created|title`.
- **Ship:** add a todo, restart `npm start`, it's still there; sorting works; tests cover persistence + sort.
- **Watch for:** safe file read when the file doesn't exist yet; don't corrupt on concurrent writes.
- **Prompt idea:** *"Refactor this in-memory store to persist to data/todos.json — load on startup, save on mutation, handle a missing file. Then add sort=created|title to the GET route. TypeScript."*
