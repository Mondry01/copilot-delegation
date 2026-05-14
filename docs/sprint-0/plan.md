# Sprint 0 — Architecture & Setup

> Sprint Goal: Bootstrap the copilot-delegation project with working structure, PROJECT_BRIEF, and Sprint 1 plan ready for the dev team.
> Branch: feature/sprint-0
> Status: ✅ Done by Remy (Producer)

## What Was Done in Sprint 0

Sprint 0 was handled by the Producer (Remy) to set up the project skeleton:

1. ✅ Created `copilot-delegation/` directory structure
2. ✅ Copied all source files from `the-delegation` (Three.js, React Flow, AgentBrain, etc.)
3. ✅ Created `package.json` (removed `@anthropic-ai/sdk`, kept all other deps)
4. ✅ Created `PROJECT_BRIEF.md` — full team reference doc
5. ✅ Created `docs/sprint-1/plan.md` — ready for dev team
6. ✅ Identified what needs to be built (CopilotProvider, GitHubAuth)

## Sprint 0 Output

The project is a **working copy** of The Delegation with Claude references still in place. The dev team in Sprint 1 will replace them with the CopilotProvider.

**Current issue:** `AgentBrain.ts` imports `ClaudeProvider` which doesn't exist in this repo — the app will crash until Sprint 1 fixes this.
