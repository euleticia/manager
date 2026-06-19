# Manager

Portuguese-language admin web UI ("Portal de Segurança") built with React + TypeScript + Material UI (MUI v6). It contains two feature areas — `features/auth` (login) and `features/token-mobile` (token management: search, results table, history, settings modals) — plus `shared/` chrome (layout, header, sidebar, modals). All data is mocked in-repo (`*.mock.ts`); there is no backend.

## Cursor Cloud specific instructions

- This started as a source-only component fragment. The frontend toolchain (Vite + TypeScript + ESLint) was added at the repo root: `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `index.html`, and a demo entry under `src/` (`src/main.tsx`, `src/App.tsx`). The existing components in `index.ts`, `features/`, and `shared/` are unmodified.
- `src/App.tsx` is only a thin demo harness that wires the existing components (via the root barrel `index.ts`) with a top-right "Login" / "Token Mobile" view switcher. It is the app entry point for local development, not product code.
- Commands (see `package.json` scripts): `npm run dev` (Vite dev server on port 5173), `npm run build` (tsc + vite build), `npm run lint` (ESLint), `npm run typecheck` (tsc, no emit).
- The login `ENTRAR` button has no backend: its handler only shows a 1500ms spinner and does not navigate. This is expected behavior, not a bug. SSO is a `console.log` stub.
- ESLint is configured to ignore unused vars/args prefixed with `_` (`argsIgnorePattern: '^_'`), matching the existing code convention (e.g. `_event`, `_reason`). Do not "fix" those by renaming.
- If a console error like `Failed to fetch dynamically imported module .../src/pages/TokenList/index.tsx` appears in the browser, it comes from a stale service worker/cache left on `localhost:5173` by a previous project, not from this app. Do a hard refresh (Ctrl+Shift+R) to clear it.
