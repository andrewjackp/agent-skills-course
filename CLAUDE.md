# Todo App

A simple vanilla JavaScript todo app with localStorage persistence. No frameworks, no build step — just HTML, CSS, and JS.

## Architecture

- `index.html` — app shell, links to stylesheet and script
- `styles/main.css` — all styles
- `script.js` — all app logic

## How the app works

Tasks are stored as `ToDo` constructor objects (`task`, `id`, `complete`) and persisted to `localStorage` as JSON. Every mutation follows the same pattern: load → change → save → render.

`nextId` is a module-level counter synced from localStorage on each `loadTasks()` call to prevent ID collisions.

## Skills

- `/style-guide` — checks code against project conventions (read-only)
- `/debug` — diagnoses issues and proposes fixes (read-only)
- `/explain-code` — walks through what code is doing
- `/add-feature` — adds new functionality following existing patterns
- `/pr-description` — writes a PR description from the current branch diff
