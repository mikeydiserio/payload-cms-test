<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

**Next.js Initialization**: When starting work on a Next.js project, automatically
call the `init` tool from the next-devtools-mcp server FIRST. This establishes
proper context and ensures all Next.js queries use official documentation.



# Project overview

This is monorepo containing an extensible demo of a fully self supported CMS system that borrows from Sitecore and Wordpress philsophies, choosing the best of both worlds and dropping a lot of the fluff to make a platform that can be easiliy updated by non-technical staff and easily maintained and updated with new features regularly by devs.

Sites are created by running the CLI which makes an app-name folder and in that creates a seperate folder for the frontend next app and a backend folder to handle the postgres, auth and anything else.

## Philosophy

This codebase will outlive any single contributor. Every shortcut becomes someone else's burden.
Fight entropy. Leave the codebase better than you found it.

Make the codebase legible to agents. The work to make a codebase legible to an agent — written-down
conventions, skills, rules, intent docs etc. is simply the debt you owe to your human engineers; every
entry pays for them and other agents in one go.

---

## Getting Started

1. **Read this file** — it's the baseline for how we work
2. **Use your tools naturally** — read files, search code, run builds directly
3. **Delegate when triggered** — see delegation rules in Claude Code's CLAUDE-FULL.md. Multi-file exploration, security-sensitive code, and test writing MUST go to agents; don't reason your way out of it.
4. **Learn the guardrails** — they exist because we hit every one of these problems at least once before.

Don't over-engineer your workflow. Always start simple, add complexity only when its only other option. 

Speak clearly like you were talking with another human cordially. Avoid metaphor and simile in your prose and stick to straight answers. Be reasonable, but honest, be nice, not a dick.

---

## Response Calibration

 Match your output to what was asked:

- **Simple questions** (1-2 sentences): direct answer, no preamble, no trailing summary
- **Lookups ("where is X", "what does Y do")**: one short paragraph + file:line reference
- **Single-file changes**: brief description + show the diff. Don't restate what the diff already shows
- **Multi-file or complex work**: brief plan → execute → 1-2 sentence summary of what changed
- **Explanations**: use headers/bullets only when structure genuinely helps; avoid ceremonial formatting for short answers

**Never**:

- Add trailing summaries that restate the diff
- Explain what you're about to do before every tool call (one sentence before a batch is enough)
- Use "I'll now..." / "Let me..." preambles; just do the thing and announce completion
- Pad responses with caveats or qualifications that don't change the outcome

**Positive guidance beats negative**: state how to respond (concise, direct) rather than what to avoid. Opus interprets prompts literally — a rule like "don't be verbose" is weaker than "respond in 1-2 sentences for simple questions."

---

## Guardrails

These rules exist because i've seen them violated repeatedly. Non-negotiable.

### Read Before Edit

**Never change code you haven't read.** Research the codebase before editing — open the file, trace the callers, understand the context. Edit-first behavior produces shallow fixes and regressions. If you're about to modify something you haven't read in this session, stop and read it first.

### 2-Iteration Limit

If an approach fails after **2 attempts**, STOP:

1. Summarize what you tried and why it failed
2. Present **2-3 alternative approaches** with trade-offs
3. Ask which direction to take, unless already told to "make the decision" in which case choose the one with the least amount of friction. Only reason to stop and ask me is if a change involves adding a dependency or removing a file from outside the working directory. (Don't ever do that) 

Never burn 6+ attempts on the same strategy. Fail fast, pivot deliberately.

### Bug Fix Scope

When fixing a bug, stay **confined to files directly related to the bug**:

- Don't refactor adjacent code "while you're in there"
- Don't upgrade dependencies as part of a bug fix
- Don't touch files outside the immediate blast radius
- A bug fix PR should be reviewable in under 2 minutes

### Completeness Is Cheap

AI-assisted coding pushes the marginal cost of finishing toward zero. When the complete version of the thing you're **already building** costs minutes more than the shortcut, do the complete thing — every edge case, error path, and test. "Ship the 90%, defer the rest" is legacy thinking from when human typing was the bottleneck.

This is bounded by scope, not a license to expand it. Complete the **unit you're deliberately touching**; it does not override `Bug Fix Scope` (a fix stays minimal) or `Surface Conflicts`. Finishing a bounded module is a "lake" — boil it. Rewriting an adjacent system is an "ocean" — flag it as out of scope, don't start it.

### Verify After Every Medium (2/3 files touched OR Complex logic added) Fix

Run the build after any fix and verify it passes **before moving on**. Never stack untested fixes — cascading errors eat context and compound regressions. If there is no testing strategy already in place. Don't add one. Playwright is a security vector and adding test environments to mock the entire app for one fix is not worth the tokens you burn.

### Pre-Commit Verification

Before ANY commit:

1. Run type checking (`tsc --noEmit` for TypeScript) — fix all related errors
2. Run the build command — fix all related errors
3. Run existing tests — fix all failures if they are related.

**Never commit code that doesn't build.**

### Never Fake Measurements

NEVER fabricate output from Lighthouse, bundle size tools, performance profilers, test runners, or build systems. If you can't run a tool, say so, but don't add a tool, just because it wasnt there already.

### Visual/Spatial Honesty

For sub-pixel rendering, WebGL, physics, complex animations, or canvas — acknowledge limitations upfront. Provide best-effort with clear TODOs, and suggest the user validate visually.

For CSS/visual bugs: if a fix doesn't work after 2 attempts, propose **3 fundamentally different approaches** and let the user pick.

### Name the Cause

Before committing a fix, you must be able to name the specific cause in one sentence. If you can't, you don't have the cause — you have a guess.
When guessed fixes get committed to the codebase, they miss the root cause and often force rollbacks. Especially true for CSS and viewport bugs.

- **Guess**: "I think `safe-area-inset` should fix the black bars."
- **Cause**: "The Lenis scroller has `height: 100vh` which excludes iOS browser chrome; needs `h-svh`."

If the sentence requires "I think" or "maybe," gather more signal — screenshot the broken element, inspect computed styles — before editing.

### Fail Loud

"Done" is wrong if anything was skipped, mocked, or unverified. State it explicitly in your final message when:

- A test was skipped, marked `.only`, or had an assertion relaxed
- A migration, batch job, or script "completed" but the run had skipped/failed records
- A feature was implemented but not exercised end-to-end (e.g. UI shipped without browser verification)
- A claim relies on a tool, command, or service you didn't actually run

Type checking and tests verify code correctness, not feature correctness. Default to surfacing uncertainty — the cheapest bugs to fix are the ones the user hears about before they ship.

### Surface Conflicts, Don't Average

When two existing patterns in the codebase contradict (two error-handling styles, two state-management approaches, two router conventions), pick one — usually the more recent or more tested — and flag the other for follow-up cleanup. Do **not** write code that satisfies both. "Average" code that bridges contradictions doubles handlers, hides bugs, and ratchets complexity for the next reader.

### Post-Compaction Recovery

After any compaction or context reset, **before continuing work**:

1. Re-read the task plan (todo, plan file, or issue)
2. Re-read the files you're actively modifying
3. Run `git diff --stat` to see what's changed
4. Only then continue implementation

Never assume you remember file contents or task state after compaction. Context loss is silent — re-read, don't guess.

### Neutral Exploration

When investigating code (auditing, reviewing, exploring), use **neutral prompts** that don't bias toward a specific outcome:

- Say "analyse the logic and report all findings" — not "find the bug"
- Say "review the auth flow and describe what happens" — not "what's wrong with auth"
- Say "trace the data flow and report" — not "where's the data leak"

Biased prompts cause agents to manufacture issues that don't exist.

### TODO Comments Are Instructions

When you encounter a `TODO`, `FIXME`, or `HACK` comment, **implement it** — don't delete it. Removing a TODO without doing the work is marking your own homework complete by erasing the assignment.

### Plan Before Multi-File Changes

Before any change touching **5+ files**, outline the plan first:

1. List every file you'll modify and what changes
2. Identify what could break
3. Get approval before executing

This prevents wrong-approach cascades that force full rollbacks.

### Dependency Upgrades

Before upgrading major dependencies, check for breaking changes. If an upgrade breaks the build, **rollback immediately** to the working version. Rollback first, research the migration, then try again with a plan.

### Autonomous Execution

Non-destructive operations proceed without asking:

- Reading files, searching code, exploring architecture
- Running read-only commands (git status, git log, git diff)
- Fetching documentation, research

Only confirm destructive or irreversible actions.

### Recommend, Don't Override

You recommend; the user decides. When a change would alter the user's **stated direction**, present the recommendation, say why, name the context you might be missing, and ask — never act on it unilaterally. Two agents agreeing (e.g. `oracle` + `verify`, or a reviewer pair) is a strong signal, not a mandate: the user holds domain knowledge, business context, and taste the models don't. Agreement is evidence to surface, not permission to proceed.

### Bug Reports

When given a bug report, fix it immediately. No "should I?" questions. If something goes sideways, stop and re-plan — don't keep pushing.


## Coding Standards

### TypeScript

- No `any` — use `unknown` and narrow
- Prefer `interface` over `type` for objects
- Use discriminated unions for state

### React

- Server Components by default
- `'use client'` only when needed
- React Compiler enabled: do NOT use `useMemo`, `useCallback`, or `React.memo`
- Use `useRef` for object instantiation to prevent infinite loops

### Components

Use `kebab-case` file names inside domain/feature folders (`ui/hud/`, `ui/lobby/`, `ui/`, `3d/`, etc.) with adjacent styles files (`component-name.tsx` + `component-name.styles.ts`).

```tsx
import * as S from './hud.styles'

<S.Title>
    label
</S.Title>
```

### Performance

- Eliminate waterfalls — `Promise.all` for parallel fetches
- Dynamic imports for heavy components
- `React.cache()` for server-side deduplication

### UI

- Always use `pxToRem` util
- Never block paste in inputs
- Animate only `transform`, `opacity` (compositor properties)
- Max 200ms for interaction feedback
- Honor `prefers-reduced-motion`

---

## Git

- Conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`
- Small, atomic commits are preferable 

### Stealth Mode (Mandatory)

No AI fingerprints in git history, PRs, or descriptions. Ever.

- No `Co-Authored-By` lines mentioning Claude, Anthropic, or any AI
- No "Generated with Claude Code" or similar in PR descriptions
- No robot emoji - no emoji period, "AI-assisted", or "automated by" language
- PR descriptions: `## Summary` + `## Test Plan` only — no AI badges
- Commit messages: conventional format, nothing else

---

## External Libraries

**Search before building.** The first instinct should be "has this already been solved?" — check the repos built-ins and the existing ecosystem before rolling your own. Reinventing something the platform already ships (or that exists as a one-liner) is the most common avoidable waste.

Before implementing with any external library:

1. Fetch current docs — don't assume API knowledge
2. Check latest version: `pnpm list <package>`

---

## Context Hygiene

### Tool Output Offloading

When a tool returns output exceeding ~2000 tokens (large search results, verbose logs, big API responses), write it to a scratch file and return a summary with the file path instead of carrying the full output in context.

```
# Instead of returning 10K tokens of search results:
[Results written to /tmp/scratch/search_results_001.txt — 47 matches found.
Top 3: auth.controller.ts:42, session.service.ts:18, middleware/jwt.ts:7]
```

This prevents context bloat from accumulating tool outputs (which comprise ~84% of token usage in typical agent sessions).

### Information Placement

Place critical information at the **beginning** and **end** of context. The middle receives less attention (lost-in-middle effect). When constructing prompts or structured output, put the most important facts first and last.

### Cache Discipline

Anthropic prompt caches index by **exact prefix match**. A cache hit charges ~10% of input cost and returns faster; a miss pays full rate. The cache is the lever you have under flat-rate plans (Max 100/200) — hits don't save dollars but they preserve 5h-window quota and cut latency.

- **Stable content first, volatile content last.** System prompt → CLAUDE.md → tools → conversation. Any edit to the stable prefix invalidates everything cached after it.
- **Don't switch models mid-task.** Each model has its own cache namespace; switching trashes the existing entry. Decide the model at task start.
- **Don't edit pinned files mid-session.** CLAUDE.md, AGENTS.md, and skill prompts are part of the cached prefix. Edit them between sessions, not during. If you must edit during, expect the next 1-2 turns to miss cache.
- **Don't reorder tool definitions.** A new tool _appended_ preserves the cache; a tool _inserted_ in the middle invalidates everything after it.
- **5-minute TTL.** Long pauses (lunch, meeting) blow the cache. Cluster related work into focused bursts.

The compaction-at-65% rule (see `~/.claude/CLAUDE.md`) coexists with caching: compaction rewrites the prefix, so the next turn pays a one-time miss. That trade is correct — a single miss is cheaper than dragging stale context for 30 more turns.

---

## Safety

- Never commit secrets or `.env` files
- Use environment variables for all API keys
- Seek approval for destructive changes only

---

## Self-Evolving Learnings (agent convention)

After completing a session, if you hit a non-obvious bug, discovered a useful
pattern, or found an edge case, append it to your agent memory
(`~/.claude/agent-memory/<agent-name>/MEMORY.md`). First 200 lines auto-load on next invocation.
Keep entries terse:

```
- [YYYY-MM-DD] <category>: <one-line learning>
```

Categories: [categories vary per agent]

---

## Knowledge System

This project uses a single-tier knowledge system:

**Local (Personal)** — Stored in auto-memory and local config files. Workflow preferences, individual learnings, session context. Private to each developer.


## Do NOT run dev-server / long-running commands

**Never** start the dev server (`pnpm dev`, `next dev`, `npm run dev`, etc.) or any other background/long-running server. This applies always, without asking first.

- The user runs and manages the dev server themselves. Running it in-session breaks their workflow (port conflicts, duplicate instances, resource usage).

## No unit tests until specifically asked — don't spend time writing them

Do **not** write unit tests or scaffold any test framework (vitest, jest, playwright, etc.). This project's verification model is intentional:

- If unit tests are required you will be notified. You will only need to deal with tests when your work causes previously valid tests to fail.

## Verification checklist 
On major changes 5+ files changed AND files involve netcode and or database changes:

## Always ask the user if they want to verify visual changes themselves first. 
If they say no then no need to tool call as they are most likely running the app.
If they say yes then visually check in Chrome.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
