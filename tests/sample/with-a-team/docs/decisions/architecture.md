# The architecture's records

*The stack and the structure, as the architecture step agreed them with the user. Each run adds a dated section.*

## 2026-11-07

### D10 · A Svelte front end in TypeScript, built static

- **Decision:** Shelf's front end is TypeScript with SvelteKit, built as static files by its static adapter, with SvelteKit's service worker caching the app shell so that it installs and opens with no network. The browser calls Open Library directly.
- **Over:** React with Vite and vite-plugin-pwa, which brings the largest ecosystem but more code for an app this small. Also over plain TypeScript with no framework, which leaves all the UI state to hand-written code.
- **Why:** the MVP is one device and offline (M1, D3), and Open Library needs no key and allows CORS (D1, D2), so the browser needs no server in between. Svelte keeps the bundle small and has offline support built in. The user's answer.
- **Date:** 2026-11-07.

### D11 · The server, sign-in and sync are decided by P1.2

- **Decision:** the server, the sign-in and the sync's transport are decided by P1.2. Until then, the architecture assumes no server: every stored row carries a random id, an updated-at time and a deleted flag, so that sync where the latest change wins (D9) can be added without changing the data model.
- **Over:** choosing a hosted backend such as Supabase now, which ties the project to one provider before the MVP has shown anything. Also over writing our own Node API with SQLite now, which means running and securing a server that the MVP doesn't need.
- **Why:** accounts and sync come in phase 1 (P1.2, P1.3, D3), and they must stay free (D8). Choosing once the MVP works costs nothing, provided the data model is ready for sync. The user's answer.
- **Date:** 2026-11-07.

### D12 · Hosting on Cloudflare Pages

- **Decision:** the static build is hosted on Cloudflare Pages. Each push to `main` deploys to production, each pull request gets a preview build, and a rollback restores an earlier deployment.
- **Over:** GitHub Pages through Actions, where rolling back means redeploying an older commit. Also over Netlify, whose free-tier build limits are tighter.
- **Why:** it is free (D8) and serves HTTPS, which the install and the service worker need (M1). The user's answer.
- **Date:** 2026-11-07.

### D13 · Dexie on IndexedDB for the device store

- **Decision:** shelves, books, cover images (as Blobs) and the lookup queue live in IndexedDB, through Dexie, with versioned schema migrations.
- **Over:** raw IndexedDB through `idb`, which means writing migrations and queries by hand. Also over localStorage, which can't hold images and is too small.
- **Why:** offline shelves and covers need a store on the device (D3, D6, M2, M6). Dexie's live queries keep the Svelte views current. Chosen for the user, and kept by the user.
- **Date:** 2026-11-07.

### D14 · Vitest and Playwright, and the branch and pull request rules

- **Decision:** unit and component tests run in Vitest, and end-to-end tests in Playwright, including offline runs. Each task gets its own branch from `main`, and lands through a draft pull request that the user reviews and squash-merges once the gate passes.
- **Over:** Jest, which needs more setup with Vite. Also over Cypress, which handles offline and service-worker tests less well. Also over committing straight to `main`, which would deploy each commit (D12).
- **Why:** the MVP's done-when steps are offline flows (M1, M3, M6), which only a real browser can test. Chosen for the user, and kept by the user.
- **Date:** 2026-11-07.

> **Replaced by D15, 2026-11-29.** Testing uses a light bar (logic that can break unseen, with no new tests for UI layout, copy, wiring or configuration), and each task is built and committed on `main` ([architecture](architecture.md#d15--light-testing-bar-with-each-task-built-on-main)).

## 2026-11-29

### D15 · Light testing bar, with each task built on main

- **Decision:** testing follows the `light` bar: write tests only for logic that can break unseen (calculations, rules with edge cases, money, kept data, security and shared seams), and skip tests for UI layout, copy, wiring, configuration and glue, which are shown in a browser or by the user's look. Existing Vitest and Playwright tests stay in the gate and are never weakened. One developer works on Shelf, so each task is built and committed on `main`, with no branch or pull request of its own; a task that calls for one gets its own branch from `main`, and `main` is pushed when a release goes out.
- **Over:** a strict bar that tests every change, UI and end-to-end included, which slows builds and adds tokens; and a branch and draft pull request for each task (D14), which one developer would review and merge alone.
- **Why:** UI layout and copy are shown directly in a browser or by the user's look, while logic with edge cases, kept data and shared seams can break unseen. Each push to `main` deploys (D12), so commits stay local until a release pushes them. The user's answer.
- **Date:** 2026-11-29.
- **Replaces:** [D14](architecture.md#d14--vitest-and-playwright-and-the-branch-and-pull-request-rules).

> **Replaced by D16, 2026-12-07.** A second developer joined, so each task gets a branch of its own and a draft pull request, and the light testing bar stays ([architecture](architecture.md#d16--the-light-testing-bar-with-a-branch-and-a-draft-pull-request-for-each-task)).

## 2026-12-07

### D16 · The light testing bar, with a branch and a draft pull request for each task

- **Decision:** testing keeps the `light` bar of D15: tests only for logic that can break unseen, and none for UI layout, copy, wiring, configuration or glue, with the existing Vitest and Playwright tests kept in the gate. Two developers now work on Shelf, so each task is built on a branch of its own from `main`, named after its id in lower case and a short slug, and lands through a draft pull request, which the other developer reviews and squash-merges into `main` once the gate passes.
- **Over:** each task built and committed on `main` (D15), which leaves the second developer nothing to review before a change deploys.
- **Why:** each push to `main` deploys (D12), so a change should be read by the other developer first, and each pull request's preview shows it before it lands. The user's answer.
- **Date:** 2026-12-07.
- **Replaces:** [D15](architecture.md#d15--light-testing-bar-with-each-task-built-on-main).
