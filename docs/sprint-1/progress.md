# Sprint 1 — Progress Tracker

> If context overflows, start a new chat:
> "Read PROJECT_BRIEF.md and docs/sprint-1/progress.md. Continue from where it left off."

## Task Status

| # | Task | Status | Notes |
|---|------|--------|-------|
| 1 | Create `CopilotProvider.ts` | ⬜ Not started | |
| 2 | Create `GitHubAuth.ts` service | ⬜ Not started | |
| 3 | Update `constants.ts` | ⬜ Not started | |
| 4 | Update `pricing.ts` | ⬜ Not started | |
| 5 | Update `AgentBrain.ts` | ⬜ Not started | |
| 6 | Create `GitHubAuthModal.tsx` | ⬜ Not started | |
| 7 | Update `BYOKModal.tsx` → remove | ⬜ Not started | |
| 8 | Update `PricingModal.tsx` | ⬜ Not started | |
| 9 | Update `AgentConfigPanel.tsx` | ⬜ Not started | |
| 10 | Update `index.html` title | ⬜ Not started | |
| 11 | Update `vite.config.ts` base path | ⬜ Not started | |
| 12 | `tsc --noEmit` passes | ⬜ Not started | |

## Bugs Found

| # | Description | Severity | Status | Fix |
|---|-------------|----------|--------|-----|
| — | None yet | — | — | — |

## Notes

Sprint 1 starts fresh — the project has the full The Delegation codebase copied over.
AgentBrain.ts currently imports ClaudeProvider which doesn't exist → app crashes.
Priority: fix task 1 (CopilotProvider) + task 5 (AgentBrain wiring) first.
