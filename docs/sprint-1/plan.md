# Sprint 1 — CopilotProvider + GitHub Auth

> Sprint Goal: Replace ClaudeProvider with a fully working CopilotProvider that uses GitHub Copilot Chat API, and wire it into AgentBrain so agents can run.
> Branch: feature/sprint-1
> Estimated effort: 1 session

## Context

This is an adaptation of [The Delegation](https://github.com/arturitu/the-delegation) — a 3D multi-agent playground.
The original used Gemini, then was migrated to Claude. We are now migrating to **GitHub Copilot API**.

**Read PROJECT_BRIEF.md before starting.**

The GitHub Copilot Chat API is OpenAI-compatible:
- Endpoint: `https://api.githubcopilot.com/chat/completions`
- Auth header: `Authorization: Bearer <github_token>`
- Also requires: `Copilot-Integration-Id: vscode-chat`
- Also requires: `Editor-Version: vscode/1.90.0`
- Models: `gpt-4o`, `gpt-4o-mini`, `claude-3.5-sonnet`, `o3-mini`
- Format: OpenAI chat completions format (messages, tools, etc.)

**Token can be:** A GitHub PAT with Copilot access, stored in localStorage key `copilot_github_token`.

## Prioritized Task List

| # | Task | Owner | Description |
|---|------|-------|-------------|
| 1 | Create `CopilotProvider.ts` | Sage | OpenAI-compat provider using Copilot Chat API |
| 2 | Create `GitHubAuth.ts` service | Sage | Token validation, storage, retrieval from localStorage |
| 3 | Update `constants.ts` | Sage | Replace Claude models with Copilot models |
| 4 | Update `pricing.ts` | Sage | Replace CLAUDE_PRICING with COPILOT_QUOTA (no $ cost) |
| 5 | Update `AgentBrain.ts` | Sage | Import CopilotProvider, pass GitHub token |
| 6 | Create `GitHubAuthModal.tsx` | Nova | UI modal for entering/saving GitHub PAT |
| 7 | Update `BYOKModal.tsx` → removed | Nova | Replace with GitHubAuthModal in App.tsx |
| 8 | Update `PricingModal.tsx` | Nova | Show Copilot quota info, not dollar costs |
| 9 | Update `AgentConfigPanel.tsx` | Nova | Use Copilot model names as defaults |
| 10 | Update `index.html` | Milo | Title: "Copilot Delegation" |
| 11 | Update `vite.config.ts` | Milo | base path: `/copilot-delegation/` |
| 12 | Verify `npm run lint` passes | Sage | `tsc --noEmit` with zero errors |

## Work Schedule

### Phase 1: Core LLM Layer (tasks 1-5)
- Sage implements CopilotProvider + GitHubAuth + updates constants/pricing/AgentBrain
- Checkpoint commit: `sprint-1: phase-1 copilot provider and auth service`

### Phase 2: UI Components (tasks 6-9)
- Nova creates GitHubAuthModal and updates BYOKModal, PricingModal, AgentConfigPanel
- Checkpoint commit: `sprint-1: phase-2 UI auth modal and config updates`

### Phase 3: Polish & Lint (tasks 10-12)
- Milo updates branding (index.html, vite.config)
- Sage runs tsc and fixes type errors
- Final commit: `sprint-1: complete - copilot provider working`

## CopilotProvider Implementation Guide

```typescript
// src/core/llm/providers/CopilotProvider.ts
// Uses OpenAI-compatible format (same as fetch to OpenAI API)

const COPILOT_API_URL = 'https://api.githubcopilot.com/chat/completions';

// Required headers for Copilot API:
headers: {
  'Authorization': `Bearer ${this.token}`,
  'Content-Type': 'application/json',
  'Copilot-Integration-Id': 'vscode-chat',
  'Editor-Version': 'vscode/1.90.0',
  'Editor-Plugin-Version': 'copilot-chat/0.23.0',
  'User-Agent': 'GitHubCopilotChat/0.23.0',
}

// Request body (OpenAI format):
body: {
  model: modelName,        // e.g. 'gpt-4o'
  messages: [...],         // OpenAI message format
  tools: [...],            // OpenAI tool format
  tool_choice: 'auto',
  max_tokens: 4096,
  stream: false
}
```

## GitHubAuth Service Guide

```typescript
// src/core/auth/GitHubAuth.ts
const TOKEN_KEY = 'copilot_github_token';

export class GitHubAuth {
  static getToken(): string | null
  static setToken(token: string): void
  static clearToken(): void
  static async validateToken(token: string): Promise<boolean>
    // Validate by calling: GET https://api.github.com/user
    // With header: Authorization: token <token>
    // Returns true if response.status === 200
}
```

## Updated Constants

```typescript
// src/core/llm/constants.ts
export const DEFAULT_MODELS = {
  text: 'gpt-4o',
  image: 'gpt-4o',   // stub - not supported
  music: 'gpt-4o',   // stub - not supported
  video: 'gpt-4o',   // stub - not supported
};

export const AVAILABLE_MODELS = {
  text: ['gpt-4o', 'gpt-4o-mini', 'claude-3.5-sonnet', 'o3-mini'],
  image: ['gpt-4o'],
  music: ['gpt-4o'],
  video: ['gpt-4o'],
};
```

## Success Criteria

- [ ] `npm install` completes without errors
- [ ] `npm run lint` (tsc --noEmit) passes with zero errors
- [ ] `npm run dev` starts without crashing
- [ ] App loads in browser without console errors
- [ ] GitHubAuthModal appears when no token is set
- [ ] Entering a valid GitHub PAT stores it and dismisses the modal
- [ ] An agent can be started and makes a real call to Copilot API
- [ ] AgentBrain receives a valid response from CopilotProvider
- [ ] Models dropdown in AgentConfigPanel shows Copilot models

## What's NOT in This Sprint

| Feature | Reason |
|---------|--------|
| OAuth flow | PAT is simpler and sufficient; OAuth needs a server callback |
| Image/video/audio generation | Copilot doesn't support these; stubs only |
| GitHub Pages deployment | Sprint 3 scope |
| Copilot quota display | Sprint 2 polish scope |

## Agent Prompt (copy this to start Sprint 1)

```
Read PROJECT_BRIEF.md in the copilot-delegation project root, then read docs/sprint-1/plan.md. Execute Sprint 1.

First: git pull origin main && git checkout -b feature/sprint-1

You are the dev team: Nova (frontend), Sage (backend/integration), Milo (CSS/branding).
Take your time, do it right.

Close GitHub Issues in commits: "fix: description (Fixes #NN)"
Update docs/sprint-1/progress.md after each phase.
When done, push and create PR: git push origin feature/sprint-1
Follow Sections 12-14 of PROJECT_BRIEF.md.
```
