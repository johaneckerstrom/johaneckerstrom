---
name: Rehab Reminder Development
description: Use this skill when adding or modifying reminder logic, checklist flows, storage behavior, or notification scheduling in the Rehab Reminder Expo app.
---

# Rehab Reminder Development

## Purpose
Use this skill to safely implement and verify changes in the Rehab Reminder app.

## Project Context
- Expo + React Native app in `rehab-reminder/`
- App entry files: `App.tsx`, `index.ts`
- Main features live in `src/`:
  - `HomeScreen.tsx`
  - `ChecklistScreen.tsx`
  - `storage.ts`
  - `notifications.ts`
  - `config.ts`

## Workflow
1. Keep changes small and focused.
2. Preserve existing storage keys and notification behavior unless explicitly requested.
3. For logic changes, validate TypeScript with:
   - `npx tsc --noEmit`
4. Summarize user-impact and risks after edits.

## Guardrails
- Avoid introducing new dependencies unless required.
- Keep UI text concise and clear.
- Do not remove existing reminder or checklist functionality.
