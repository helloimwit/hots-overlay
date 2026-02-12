# hots-overlay

TypeScript-first monorepo for a Heroes of the Storm overlay platform using SvelteKit + Tauri.

## Workspace layout

- `apps/desktop`: Tauri host app with SvelteKit frontend.
- `apps/meta-madness`: First overlay app (community draft mode support).
- `packages/core`: Domain models and series/draft state logic.
- `packages/sdk`: Runtime/plugin interfaces for overlay apps.

## Quick start

```bash
nvm use
npm install
npm run dev
```

To run through Tauri:

```bash
npm run tauri:dev --workspace @hots/desktop
```
