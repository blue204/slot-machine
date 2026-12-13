# AGENTS.md

## General Guidelines

- Do not add comments unless necessary - the code should be self-explanatory.
- Use Conventional Commits: `type(scope): summary`, imperative, ≤72 chars.
  Types: feat, fix, chore, docs, refactor, test, build, ci, perf, style.

## Testing

Follow Kent C. Dodds' testing trophy: static checks, a few unit tests, mostly integration, one end-to-end smoke test.

- Unit-test only pure game maths (payline evaluation, jackpot, RTP).
- Integration tests exercise several units together against the real MSW handlers, driven with `user-event`. Render the whole `<App />` for end-to-end flows (a spin, balance updates); render a feature with only the providers it needs when that is enough.
- Don't routinely test Redux slices, hooks or components in isolation; reach for an isolated test only when it gives confidence an integration test can't.
- Don't `vi.mock` our own modules. Mock only external or environment dependencies the test environment lacks or makes slow (Web Audio, `matchMedia`, timers).
- Query by role, then label, then text. No `getByTestId`, no snapshot tests.
- Keep tests flat: no nested `describe`, no shared `beforeEach`. Each test states its setup with `given…` helpers (`givenBalance`, `givenLastSpin`, `givenNextSpin`) that prepare the mock server rather than replacing its responses.
- Override handlers with `server.use()` only for what the real server can't produce on demand, such as network errors.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (blue204/slot-machine) via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
