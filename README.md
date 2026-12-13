# Lucky Reels

A three-reel casino slot machine built as a front-end showcase. Outcomes are decided by a mock server that runs in the browser with [MSW](https://mswjs.io), so the client is shaped like a real casino client (see [ADR 0001](docs/adr/0001-server-decides-spins-via-msw-mock-backend.md)).

## Scripts

| Command          | What it does                                   |
| ---------------- | ---------------------------------------------- |
| `pnpm dev`       | Start the dev server                           |
| `pnpm test`      | Run unit and integration tests (Vitest)        |
| `pnpm e2e`       | Build, serve and run the Playwright smoke test |
| `pnpm lint`      | Lint with oxlint (type-aware)                  |
| `pnpm format`    | Format with oxfmt                              |
| `pnpm typecheck` | Type-check with TypeScript                     |
| `pnpm build`     | Type-check and build for GitHub Pages          |
