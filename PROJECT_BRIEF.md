# PROJECT_BRIEF.md — Copilot Delegation

> Last updated: 2026-05-14 | Sprint 0 | Status: In Progress

## 1. Project Overview

**Copilot Delegation** is a fork of [The Delegation](https://github.com/arturitu/the-delegation) — a no-code 3D playground where autonomous AI agents collaborate in a virtual office. This version replaces the Gemini/Claude LLM backend with **GitHub Copilot API**, allowing users to leverage their existing GitHub Copilot subscription (Individual or Business) to power all agent interactions. No extra API key purchase needed — just authenticate with GitHub.

## 2. Concept / Product Description

Users open the app, authenticate with their GitHub account (OAuth or PAT), and immediately get a living 3D office where AI agents powered by their Copilot plan execute multi-agent workflows. The experience preserves all original features:

- **Team Editor (React Flow):** Node-based drag-and-drop interface to create custom agent pipelines
- **6 Predefined Teams:** Creative Agency, Film Studio, PR Agency, etc.
- **3D Office Simulation:** Three.js WebGPU scene where agents walk, sit, work, and talk
- **Kanban & Logs:** Full transparency into agent execution, tool calls, and outputs
- **PR-style Workflows:** Human-in-the-loop reviews before agent proceeds
- **Cost Tracking:** Shows Copilot quota consumption instead of dollar cost

**Key difference from original:** Uses GitHub Copilot Chat API (`https://api.githubcopilot.com/chat/completions`) — an OpenAI-compatible endpoint that uses the user's Copilot subscription. Models available: `gpt-4o`, `gpt-4o-mini`, `claude-3.5-sonnet`, `o3-mini`.

## 3. Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS 4, Vite 6
- **3D Engine:** Three.js WebGPU + TSL, three-pathfinding
- **UI Flow:** React Flow (@xyflow/react)
- **State:** Zustand 5
- **LLM:** GitHub Copilot Chat API (OpenAI-compatible, user's own subscription)
- **Auth:** GitHub OAuth / Personal Access Token
- **Hosting:** GitHub Pages (static, no backend needed)
- **Testing:** TypeScript compiler (`tsc --noEmit`)

## 4. Architecture

```
┌──────────────────────────────────────────────────────┐
│  Browser — React App (Vite + TypeScript)              │
│                                                       │
│  ┌─────────────┐   ┌──────────────┐  ┌────────────┐  │
│  │  3D Sim     │   │  React Flow  │  │  UI Panels │  │
│  │  (Three.js) │   │  Team Editor │  │  Kanban    │  │
│  └──────┬──────┘   └──────┬───────┘  └─────┬──────┘  │
│         └────────────────►│◄───────────────┘         │
│                    ┌──────▼───────┐                   │
│                    │  Zustand     │                   │
│                    │  Store       │                   │
│                    └──────┬───────┘                   │
│                    ┌──────▼───────┐                   │
│                    │  AgentBrain  │                   │
│                    │  (core/agent)│                   │
│                    └──────┬───────┘                   │
│                    ┌──────▼───────┐                   │
│                    │CopilotProvider│                  │
│                    │(core/llm)    │                   │
│                    └──────┬───────┘                   │
└───────────────────────────┼──────────────────────────┘
                            │ HTTPS (OpenAI-compat)
             ┌──────────────▼────────────────┐
             │  GitHub Copilot Chat API       │
             │  api.githubcopilot.com         │
             │  /chat/completions             │
             │  Models: gpt-4o, claude-3.5,  │
             │          o3-mini, gpt-4o-mini  │
             └────────────────────────────────┘
```

## 5. Key Files Map

| Area | Path | Contents |
|------|------|----------|
| Entry point | `src/main.tsx` | App bootstrap |
| Root component | `src/App.tsx` | Route/view switching |
| **Copilot Provider** | `src/core/llm/providers/CopilotProvider.ts` | **NEW** — GitHub Copilot API integration |
| LLM types | `src/core/llm/types.ts` | LLMProvider interface, Message types |
| LLM constants | `src/core/llm/constants.ts` | Model names, defaults |
| LLM pricing | `src/core/llm/pricing.ts` | Quota tracking (not $ cost) |
| **Auth service** | `src/core/auth/GitHubAuth.ts` | **NEW** — GitHub OAuth / PAT validation |
| Agent brain | `src/core/agent/AgentBrain.ts` | Agent execution loop, tool calling |
| Agent tools | `src/core/agent/tools/` | Tool definitions (web search, code, etc.) |
| Zustand store | `src/integration/store/` | Global state |
| **Auth modal** | `src/interface/GitHubAuthModal.tsx` | **NEW** — GitHub login UI |
| BYOK modal | `src/interface/BYOKModal.tsx` | Replaced by GitHubAuthModal |
| Pricing modal | `src/interface/PricingModal.tsx` | Updated for Copilot quota display |
| 3D simulation | `src/simulation/` | Three.js scene, NPC, NavMesh |
| Team data | `src/data/` | Predefined team configs |
| Sprint docs | `docs/sprint-N/` | Plans, progress, done files |

## 6. Team Roles

| Agent | Name | Role |
|-------|------|------|
| Producer | **Remy** | Sprint plans, coordination, PR merges, issue triage |
| Frontend | **Nova** | React components, state management, UI logic |
| Backend/Integration | **Sage** | GitHub API integration, auth, CopilotProvider |
| Art/CSS | **Milo** | Visual design, Tailwind, 3D scene polish, branding |
| QA | **Ivy** | Testing, bug filing, sign-off |

## 7. Sprint Status

| Sprint | Name | Status | Scope |
|--------|------|--------|-------|
| 0 | Architecture & Setup | 🔨 In Progress | Project structure, PROJECT_BRIEF, Sprint 1 plan |
| 1 | CopilotProvider + Auth | ⬜ Planned | GitHub auth, CopilotProvider, AgentBrain wiring |
| 2 | UI Integration | ⬜ Planned | GitHubAuthModal, PricingModal, AgentConfigPanel updates |
| 3 | Polish & Deploy | ⬜ Planned | Branding, README, GitHub Pages deploy |

## 8. Current State (rewrite every sprint)

**What works:**
- Full 3D simulation engine (Three.js) — copied from the-delegation
- React Flow team editor
- Multi-agent workflow logic (AgentBrain, ToolRegistry)
- Zustand store
- All UI panels (Kanban, Inspector, Action Log, etc.)

**What doesn't work yet:**
- `CopilotProvider.ts` — does not exist yet (needs Sprint 1)
- `GitHubAuthModal.tsx` — does not exist yet (needs Sprint 2)
- `AgentBrain.ts` still imports `ClaudeProvider` — needs update in Sprint 1
- `constants.ts` and `pricing.ts` still reference Claude models — needs Sprint 1
- App crashes on startup (missing CopilotProvider import)

**What's next:**
- Sprint 1: Implement CopilotProvider + GitHub auth + wire AgentBrain

## 9. Security Rules

1. **Never commit GitHub tokens to source code or git history.**
2. Tokens are stored only in `localStorage` (key: `copilot_github_token`), never sent to any backend.
3. The app is 100% client-side — no server receives the user's token.
4. Token scope required: `copilot_chat` (or use a PAT with `repo` scope as fallback).
5. On token validation failure, clear localStorage and show re-auth modal.

## 10. How to Run Locally

```bash
cd copilot-delegation
npm install
npm run dev
# Open http://localhost:3000/copilot-delegation
# Enter your GitHub PAT when prompted
```

**Getting a GitHub PAT:**
1. Go to https://github.com/settings/tokens/new
2. Select scopes: `copilot` (if available) or use a fine-grained token
3. Paste token into the auth modal

## 11. How to Deploy

```bash
npm run build
# Deploy dist/ to GitHub Pages
# Set base path in vite.config.ts: base: '/copilot-delegation/'
```

GitHub Actions workflow will be added in Sprint 3.

## 12. Cross-Chat Handoff Protocol

Every sprint chat MUST do these before finishing:

1. Write `docs/sprint-N/done.md` — what was built, what's not done, files changed/created
2. Update PROJECT_BRIEF.md sections 7 (sprint status) and 8 (current state)
3. Commit all changes: `git commit -m "sprint-N: <summary>"`
4. Push and open PR: `git push origin feature/sprint-N`

**Recovery prompt:**
```
Read PROJECT_BRIEF.md and docs/sprint-N/progress.md.
Continue from where it left off.
```

## 13. Bug & Fix Tracking

Bugs tracked as GitHub Issues. Use labels: `bug`, `severity:blocker`, `severity:major`, `severity:minor`.

**For Dev team:** Check issues before starting. Close with: `fix: description (Fixes #NN)`
**For QA:** File issues with component + steps to reproduce + expected vs actual.
**Ideas:** Add to `docs/ideas-backlog.md`

## 14. Multi-Repo Setup

```bash
# Producer / coordination
git clone <repo> copilot-delegation-prod
cd copilot-delegation-prod
git checkout main

# Dev team
git clone <repo> copilot-delegation-dev
cd copilot-delegation-dev
git checkout -b feature/sprint-1

# QA
git clone <repo> copilot-delegation-qa
cd copilot-delegation-qa
git checkout -b feature/qa-1
```

**Branch strategy:**
- `main` — stable, coordination hub (Producer only)
- `feature/sprint-N` — dev work
- `feature/qa-N` — QA testing
- Never push directly to main. Never rebase feature branches.
