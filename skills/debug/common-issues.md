# Common Issues

## Tasks not persisting across page reloads
- `saveTasks()` must be called before `render()` on every mutation
- Check that `localStorage.setItem` is receiving a JSON string, not `[object Object]`

## Duplicate or colliding task IDs
- `nextId` is set from `loadTasks()` — if `loadTasks()` is called before `nextId` is synced, new tasks may reuse existing IDs
- Always let `loadTasks()` set `nextId` before calling `new ToDo(..., nextId++)`

## Checkbox or remove button not responding
- Inline handlers like `onchange="toggleComplete(${t.id})"` require the function to be in global scope
- If a function was moved inside a module or block, it won't be accessible from inline HTML attributes

## render() shows stale data
- `render()` calls `loadTasks()` internally — if `saveTasks()` wasn't called first, the UI will re-render from old data
- Always mutate → save → render, never mutate → render

## Tasks disappear after adding
- Likely `nextId` is NaN or undefined, causing `new ToDo()` to produce an invalid object
- Check the `reduce` in `loadTasks()` that computes `nextId` — ensure the stored data has valid numeric `id` fields
