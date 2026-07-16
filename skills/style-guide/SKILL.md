---
name: style-guide
description: Checks or enforces the project style guide. Use when the user asks to check style, review conventions, lint code, or make sure new code matches the project's patterns.
allowed-tools: [Read, Grep, Glob]
---

When checking or enforcing the style guide:

1. Read `skills/style-guide/conventions.md` for the full project conventions
2. Read the file(s) the user wants to check
3. Compare the code against each convention
4. Report any violations clearly — file, line, and what rule it breaks
5. Do not make edits unless the user explicitly asks you to fix them
