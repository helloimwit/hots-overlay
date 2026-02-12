# Session Handoff Transcript (2026-02-12)

This file captures the full working context from the prior Codex session so a new session can continue without losing decisions.

## User goals captured

- Build a cross-platform desktop overlay platform for Heroes of the Storm.
- Keep the approach Terms-of-Use safe by reading screen only outside matches (menus + draft).
- Support multiple apps on top of a shared core platform.
- First app: Meta Madness draft assistant.
- Meta Madness rule: heroes picked in previous games of a series should be marked as unavailable in later drafts.
- Use as much TypeScript as possible.
- Frontend: SvelteKit.
- Desktop shell: Tauri.

## High-level architecture agreed

- Monorepo with TS-first shared packages and app modules.
- Thin Rust layer only for Tauri shell/native boundary.
- Overlay app/plugin model so multiple tools can run on common state.
- Draft-focused series state model with persistent lock tracking.

## What was scaffolded

Repository structure created:

- `apps/desktop`
- `apps/meta-madness`
- `packages/core`
- `packages/sdk`

Key contents added:

- `packages/core`: series models/events + lock logic.
- `packages/sdk`: runtime/plugin interfaces and snapshot combiner.
- `apps/meta-madness`: initial plugin computing locked hero badges and panel rows.
- `apps/desktop`: SvelteKit host UI + demo wiring + Tauri v2 shell.

## Tauri + SvelteKit wiring choices

Aligned to Tauri v2 frontend guidance:

- SvelteKit static adapter with `fallback: "index.html"`.
- SSR disabled in `apps/desktop/src/routes/+layout.ts`.
- `apps/desktop/src-tauri/tauri.conf.json` using:
  - `devUrl: "http://localhost:5173"`
  - `frontendDist: "../build"`
- Added Tauri capability file:
  - `apps/desktop/src-tauri/capabilities/default.json`

## Validation and fixes performed

### Node/toolchain

- Original environment had Node `v20.4.0`, too old for current Vite/Svelte plugin requirements.
- Installed and switched to Node `22.12.0` via `nvm`.
- Added `.nvmrc` with `22.12.0`.
- Added root `engines` in `package.json`.

### Workspace dependency resolution

- `npm` in this environment rejected `workspace:*` specifiers.
- Changed local package dependency ranges to explicit `0.1.0` for internal packages.

### TypeScript/SvelteKit config fixes

- Added workspace path aliases in `tsconfig.base.json`.
- Moved desktop package aliases to SvelteKit `kit.alias` in `apps/desktop/svelte.config.js`.
- Simplified `apps/desktop/vite.config.ts` to standard SvelteKit plugin config.
- Updated desktop scripts:
  - `build` -> `vite build`
  - `typecheck` -> `svelte-kit sync && svelte-check ...`
- Added `@types/node` and node types in desktop tsconfig.

### Validation status before OS migration

Passed:

- `npm install`
- `npm run typecheck`
- `npm run build`
- `npm run dev --workspace @hots/desktop`

Blocked:

- `cargo check --manifest-path apps/desktop/src-tauri/Cargo.toml`

Reason:

- On Ubuntu 20.04, system GLib is `2.64.6`.
- Current Tauri dependency stack requires `glib-2.0 >= 2.70`.

## Rust toolchain updates performed

- Upgraded Rust from `1.74.0` to `1.93.0` with rustup.
- This resolved edition-2024 toolchain issues, but not the Ubuntu 20.04 GLib floor.

## Commits made in this session

- `fd9c7c2` `feat: scaffold tauri+sveltekit overlay monorepo`
- `8cdb8c3` `chore: fix validation flow and pin toolchain`

## Why WSL distro upgrade was recommended

- Ubuntu 20.04 cannot satisfy GLib requirements for current Tauri v2 stack.
- Recommended path: use newer distro (Ubuntu 24.04 in WSL) and continue there.

## State after user migration

User reported they followed the recommended Option 1 (new WSL distro install).

## Next-step bootstrap checklist for new Ubuntu 24.04 WSL

Run inside the new distro:

```bash
# system deps for Tauri Linux builds
sudo apt-get update
sudo apt-get install -y \
  build-essential pkg-config curl git file \
  libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev \
  librsvg2-dev patchelf

# node via nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] || curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source "$NVM_DIR/nvm.sh"
nvm install 22.12.0
nvm use 22.12.0

# rust
curl https://sh.rustup.rs -sSf | sh -s -- -y
source "$HOME/.cargo/env"
rustup update stable

# repo
cd ~/dev
# clone if needed, then:
cd hots-overlay
npm install
npm run typecheck
npm run build
cargo check --manifest-path apps/desktop/src-tauri/Cargo.toml
npm run tauri:dev --workspace @hots/desktop
```

## Suggested prompt for the next Codex session

```text
Continue from commits fd9c7c2 and 8cdb8c3 in hots-overlay.
Validate Tauri dev run on Ubuntu 24.04 WSL and then implement the next milestone:
scene gating (menu/draft only), draft-grid anchoring/calibration, and persistent Meta Madness series state UI.
```

