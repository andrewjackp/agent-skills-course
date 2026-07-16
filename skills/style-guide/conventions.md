# Project Conventions

## JavaScript

- Use `function` declarations for top-level functions, not `const fn = () =>`
- Use `let` for variables that change, `const` for those that don't
- Constructor functions use PascalCase (`ToDo`), everything else is camelCase
- Arrow functions are fine for inline callbacks (`.map`, `.filter`, etc.)
- No `var`
- 2-space indentation
- Single quotes for strings
- Always call `saveTasks()` then `render()` after any mutation — never one without the other

## HTML

- 2-space indentation
- Use semantic elements where appropriate (`<form>`, `<ul>`, `<li>`, `<button>`)
- IDs are used for JS hooks (`id="add-form"`, `id="todo-list"`), classes for styling
- No inline styles

## CSS

- 2-space indentation
- Use `rem` for font sizes, `px` for spacing and borders
- Colors use hex shorthand where possible (`#fff` not `#ffffff`)
- One blank line between rules
- Single-line rules are acceptable for short declarations (e.g. `#todo-list { list-style: none; }`)
- Styles live in `styles/` — never in `<style>` tags or inline

## File Structure

- JS → `script.js` at project root
- CSS → `styles/main.css`
- HTML → `index.html` at project root
- Skills → `skills/<skill-name>/SKILL.md`
