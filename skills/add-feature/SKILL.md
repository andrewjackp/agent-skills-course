---
name: add-feature
description: Adds a new feature to existing code. Use when the user asks to add, build, or implement something new in the project.
---

When adding a feature:

1. Read the relevant existing files first — understand the current structure before touching anything
2. Identify where the new code fits without disrupting what's already working
3. Implement the feature with minimal changes:
   - Follow the patterns and style already in the codebase
   - Don't refactor unrelated code
   - Don't add extra abstraction beyond what the feature needs
4. If the feature touches the UI, update the HTML and CSS to match the existing style
5. After making changes, briefly explain what was added and where
