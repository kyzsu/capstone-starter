import fs from "node:fs";
export interface Todo { id: number; title: string; done: boolean; createdAt: string; }
const FILE = new URL("../data/todos.json", import.meta.url);
const SEED: Todo[] = [
  { id: 1, title: "Try the AI prompting workshop", done: true,  createdAt: "2026-06-17T09:00:00.000Z" },
  { id: 2, title: "Refactor the legacy export job", done: false, createdAt: "2026-06-17T09:30:00.000Z" },
];
function read(): Todo[] {
  try { return JSON.parse(fs.readFileSync(FILE, "utf8")); } catch { return [...SEED]; }
}
let todos: Todo[] = read();
let nextId = Math.max(0, ...todos.map((t) => t.id)) + 1;
function save() { fs.writeFileSync(FILE, JSON.stringify(todos, null, 2)); }
export const store = {
  all: () => todos,
  add(title: string): Todo { const t = { id: nextId++, title, done: false, createdAt: new Date().toISOString() }; todos.push(t); save(); return t; },
  setDone(id: number, done: boolean) { const t = todos.find((x) => x.id === id); if (t) { t.done = done; save(); } return t; },
  remove(id: number) { const n = todos.length; todos = todos.filter((x) => x.id !== id); if (todos.length < n) { save(); return true; } return false; },
};
