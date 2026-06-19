export interface Todo { id: number; title: string; done: boolean; createdAt: string; }

let todos: Todo[] = [
  { id: 1, title: "Try the AI prompting workshop", done: true,  createdAt: "2026-06-17T09:00:00.000Z" },
  { id: 2, title: "Refactor the legacy export job", done: false, createdAt: "2026-06-17T09:30:00.000Z" },
];
let nextId = 3;

export const store = {
  all(): Todo[] { return todos; },
  add(title: string): Todo {
    const t: Todo = { id: nextId++, title, done: false, createdAt: new Date().toISOString() };
    todos.push(t);
    return t;
  },
  setDone(id: number, done: boolean): Todo | undefined {
    const t = todos.find((x) => x.id === id);
    if (t) t.done = done;
    return t;
  },
  remove(id: number): boolean {
    const before = todos.length;
    todos = todos.filter((x) => x.id !== id);
    return todos.length < before;
  },
};
