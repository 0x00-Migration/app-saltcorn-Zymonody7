# Saltcorn for Dopame OS

An in-process desktop adaptation of **Saltcorn** (no-code database & web application builder) running inside **Dopame OS** (`acdev`) with embedded **PGlite** WASM PostgreSQL — zero external database server or manual installation required.

- **Upstream Repository**: [saltcorn/saltcorn](https://github.com/saltcorn/saltcorn)
- **Upstream Version**: `1.7.0-beta.6`
- **License**: `MIT` (see [LICENSE](./LICENSE))

---

## What Changed & Why

1. **In-Process PGlite Database (`@saltcorn/postgres/pglite-pool`, `server.ts`)**
   - Replaced external PostgreSQL daemon dependency with `@electric-sql/pglite` WASM running in-process inside `server.ts`.
   - Persists database files (`pgdata/`), uploaded files (`files/`), and stable session/JWT secrets (`config/.saltcorn`) under `ACDE_APP_DATA`, so admin users, tables, views, pages, and rows survive full app quits and restarts.
   - Configured `cookie_samesite = "Lax"` and `force_secure_cookies = false` for Dopame OS `http://acde.local` same-origin sessions.

2. **Immediate Startup Shell & Readiness Polling (`server.ts`)**
   - `server.ts` opens port `3000` (mapped by `acde` to its Unix socket) immediately at process start while PGlite WASM compiles and runs initial schema migrations, avoiding `acde`'s 10-second socket connect timeout on cold boot.
   - Serves a lightweight startup indicator that polls `/__acde_ready` and swaps cleanly into Saltcorn as soon as initialization completes.

3. **Dopame OS In-Page Form, Redirect & Navigation Bridge (`packages/server/app.js`, `packages/server/public/saltcorn.js`, `packages/server/public/saltcorn-common.js`)**
   - In Dopame OS single-window apps, full-document reloads (`window.location.href = ...` / `location.reload()`) tear down and recreate the page, dropping the window count momentarily and triggering backend `SIGTERM` restarts.
   - Added `X-Acde-Form: 1` redirect JSON conversion in `packages/server/app.js` and an in-page navigation/form bridge (`__scAcdeNavigate`, `__scAcdeReload`, `submitAcdeForm`) in `saltcorn.js` / `saltcorn-common.js` that preserves session cookies (`credentials: "same-origin"`), updates `history`, unmounts React Builder roots (`#saltcorn-builder`), disposes Monaco editors, and restores builder-overridden helpers cleanly.

4. **In-Page Modal Dialogs (`saltcorn.js`, `gridedit.js`, `viewable_fields.ts`, `filter.ts`, `room.ts`)**
   - Dopame OS returns `false` for `confirm()` and `null` for `prompt()`. Replaced raw `confirm()` calls across Saltcorn's row delete/action handlers and grid editor with accessible in-page dialogs (`scConfirm`, `scConfirmRun`, `scPrompt`, `scAlert`).

5. **Bundled Backend Compatibility (`packages/saltcorn-data/`)**
   - Updated `"buffer/index.js"` imports in `edit.ts`, `actions.ts`, and `db/state.ts` to `"node:buffer"`, and guarded `/admin/ts-declares` + added `packages/server/routes/tsdecls` to `backend.files` so `acdev build` runs standalone without missing module or 500 errors.

6. **Workspace Tools & Manager AI Actions (`packages/server/routes/acde_tools.ts`, `public/acde-actions.js`, `acde.config.jsonc`)**
   - Added 4 integrated Workspace Tools features at `/acde-tools` (also linked in the left sidebar) and 6 declared `acde:actions` handlers for Manager AI automation.

---

## Services Shipped

- **PGlite WASM (`@electric-sql/pglite`)**: In-process PostgreSQL engine with bundled `pglite.wasm`, `pglite.data`, `initdb.wasm`, `pg_trgm.tar.gz`, and `uuid-ossp.tar.gz`.
- **Built-in Saltcorn Plugins & Builders**: `@saltcorn/base-plugin`, `@saltcorn/sbadmin2`, `@saltcorn/builder`, `@saltcorn/workflow-editor`, and `@saltcorn/filemanager`.
- **Socket.IO**: Attached on the same HTTP server (`server.ts`) for Saltcorn real-time UI updates.

---

## Core Features Verification

1. **Create the admin on first start**
   - Launch the app; Saltcorn redirects to `/auth/create_first_user`.
   - Enter E-mail and Password and click **Create user**.
   - You are signed in and taken to the Saltcorn admin home page (`Tables`, `Views`, `Pages`, `Workspace Tools`).

2. **Create a table with some fields**
   - Click **Create table**, enter a table name (e.g. `items`), and click **Create**.
   - Click **Add field**, fill **Label** (e.g. `title`), step through the field wizard, and click **Save** (repeat for additional fields such as `done` of type `Bool`).

3. **Create a list view and an edit form**
   - Go to **Views** -> **Create view**.
   - Create a `List` view (e.g. `items_list`) on `items` and finish the configuration wizard.
   - Create an `Edit` view (e.g. `items_edit`) on `items` and finish the configuration wizard.

4. **Put both views on a page and enter and see data**
   - Go to **Pages** -> **Create page**, fill Name/Title and click **Save** to open the Page Builder.
   - Use **Quick Add View** (`Select view to add` + **Add View to Page**) — or drag views onto the canvas — to add both your `Edit` and `List` views, then click **Open Page** (or use **One-Click CRUD App Scaffold** in **Workspace Tools**).
   - Fill in the **Edit** form on the page and click **Save**.
   - Submitted records immediately appear in the **List** view on the page, and **Delete** uses the in-page `Confirm` modal dialog.

---

## 4 New Features (`/acde-tools` — Workspace Tools)

1. **Schema & Row Health Dashboard**: Live counts of tables, custom rows, views, pages, and user accounts in PGlite, plus a per-table breakdown with field types, views, and quick export links.
2. **One-Click CSV & JSON Table Export** (`/api/acde/export/:table?format=csv|json`): In-page export preview and one-click `.csv` / `.json` file download for any table.
3. **Bulk JSON Row Import & Instant Row Search** (`/api/acde/import/:table`, `/api/acde/search`): Paste a JSON array of objects to validate and insert rows in bulk, and filter rows live across all columns.
4. **One-Click CRUD App Scaffold & Table Duplicator** (`/api/acde/scaffold`, `/api/acde/duplicate-table`): Generate a complete Table + Fields + List View + Edit View + Page bundle in one click, or duplicate an existing table's schema (and optionally its rows) into a new table.

---

## Manager AI Operability & Actions

- **Accessible UI**: All core, Page Builder (`Quick Add View` + `Add View to Page` + `Open Page`), and Workspace Tools forms use explicit `<label for>`, semantic headings/tables/regions, `role="status"` live regions, and in-page `role="dialog"` modals (`scConfirm` / `scPrompt` / `scAlert`).
- **6 Declared Actions (`acde.config.jsonc` + `public/acde-actions.js`)**:
  - Action requests attach `X-Saltcorn-Action: 1` so approved Manager AI calls succeed even on cold start or after restart before UI login, while regular unauthenticated API requests continue to return `401`.
  - `list_tables` (`readOnly: true`): Lists tables, fields, row counts, and views.
  - `create_table` (`readOnly: false`): Creates a new table with specified fields and refreshes the UI.
  - `list_rows` (`readOnly: true`): Lists or searches rows in a table.
  - `insert_row` (`readOnly: false`): Inserts a row into a table and refreshes the UI.
  - `list_views_and_pages` (`readOnly: true`): Lists configured views and pages with URLs.
  - `export_table_csv` (`readOnly: true`): Exports a table's rows as CSV text.

---

## Development & Verification Commands

```sh
bun install --frozen-lockfile
bun x tsc --build tsconfig.saltcorn.json
acdev check --platform linux
acdev build
acdev test
```

---

## AI Tools Used

- Built and verified with **Antigravity** / **Claude Code** / **Gemini**.

---

## Known Limitations

- **Single-process local PGlite**: External PostgreSQL servers and native Postgres TCP connections are replaced by embedded PGlite WASM; multi-node clustering and external npm plugin registry downloads requiring external network/native rebuilds are not supported offline.
- **Cold First-Boot Initialization**: First-time PGlite WASM compilation and initial schema creation takes ~10–20 seconds (shown via the "Starting Saltcorn…" readiness screen); subsequent boots and all in-app navigation are fast.
- **Monaco Worker Cancellation Noise**: Leaving a table page immediately while Monaco TypeScript language workers are initializing can log a benign `Canceled` cancellation message in the browser console (handled without impacting functionality).
