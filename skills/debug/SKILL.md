---
name: debug
description: Diagnoses bugs and errors in the project. Use when the user reports something is broken, not working, throwing an error, or behaving unexpectedly.
allowed-tools: [Read, Grep, Glob, Bash]
---

When debugging:

1. Read the file(s) most likely related to the issue
2. Look for the specific symptom — don't assume, trace the actual code path
3. Check `skills/debug/common-issues.md` for known patterns in this project
4. Identify the root cause and explain it clearly
5. Propose a fix, but do not apply it unless the user asks
