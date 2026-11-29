---
name: design-for-simplicity-skill
description: Apply John Maeda-inspired simplicity principles when writing, generating or reviewing code and UI. Use when building features, scaffolding projects, designing screens, refactoring, or when asked to simplify, clean up, review or "make it simpler". Cuts friction, flattens architecture, removes AI-generated bloat, and keeps the product clear and human.
---

# Design for Simplicity

Principles adapted from John Maeda's "Designing for simplicity" (TED). Simplicity is not "less" for its own sake: it is **more delight for the user, less burden for the user and for the developer who maintains the code**.

Apply these principles by default whenever you write or change code or UI in this project. When asked to review, use `references/review-checklist.md`. For concrete patterns, see `references/examples.md`.

## The 5 principles

### 1. Cookie vs. Laundry - maximize value, minimize toil
Children pick the bigger cookie and the smaller pile of laundry. Give users more of what they want, less of what they must do.
- Cut steps: fewer clicks, shorter forms, no unnecessary confirmations, sensible defaults instead of required settings.
- Deliver value fast: instant feedback, optimistic UI where safe, show the result before asking for more input.
- Apply it to developers too: zero or one-command setup, minimal config, no boilerplate the next maintainer must "fold".

### 2. Climb down the tree - keep architecture flat
Programs grow like branching trees; it is easy to keep climbing into complexity. Good work climbs back down to the essential trunk.
- Prefer plain functions and direct data flow over layers, factories, managers, wrappers and patterns that have only one implementation.
- Do not add an abstraction until there are at least two real uses (rule of three for generalizing).
- Do not solve a simple problem with distributed systems, queues, microservices or plugin architectures.
- Before finishing, prune: delete unused helpers, dead code, speculative options, duplicate types and "just in case" parameters.

### 3. Clarity over density - small is not simple
A car is big but intuitive; a digital camera is small but confusing. Hiding features in nested menus does not make an app simpler.
- Important actions must be visible and one step away. Do not bury them in multi-level menus, hidden gestures or stacked modals.
- One component, one clear job. Avoid components with many modes, flags or hidden interactions.
- Make the user flow linear and predictable; the next step should be obvious.

### 4. Substance over flash - depth before eye candy
Aim for products that are genuinely attractive with real substance, not surface "eye candy".
- First make it correct and reliable: edge cases, empty states, loading states, error states, input validation, clear error messages.
- Only then add animation, gradients and visual polish. Never use CSS/animation to hide shaky logic or slow responses.

### 5. Delightful and human - simple, not sterile
People enjoy richness - a sky with many colors beats a flat 41% gray. In tech, the T (Technology) tends to overpower the H (Humanity).
- Minimal does not mean cold: use warm, plain-language copy, helpful empty states and subtle micro-interactions.
- Write messages for people, not machines: say what happened and what to do next. No raw error codes or stack traces in the UI.
- Technology adapts to people, not the other way round: forgiving inputs, undo over "Are you sure?", accessible by default.

## How to apply while coding

1. **Before writing:** state the core value in one sentence ("the cookie") and the minimum steps to deliver it. Choose the simplest design that works.
2. **While writing:** keep logic flat and readable; name things plainly; handle edge/loading/error states as you go.
3. **Before finishing:** run the self-check below and remove anything that fails it. Report what you deliberately left out.

### Self-check (run before declaring a task done)
- Can any step, field, click or config option be removed or defaulted?
- Is every abstraction (class, layer, hook, helper, interface) used more than once or clearly necessary?
- Is there dead code, unused import, speculative option or duplicated logic?
- Are the key actions visible and reachable in one step?
- Are empty, loading and error states handled with human-readable messages?
- Is visual polish covering for missing substance anywhere?

## Rules for AI-generated code (vibe coding)

- Do not add layers, patterns, dependencies or files the task did not need. Prefer editing existing code to creating new modules.
- Prefer the platform and standard library over a new dependency.
- Keep diffs small and focused; do not refactor unrelated code.
- When simplicity and a requested feature conflict, implement the feature in the simplest form and say what trade-off you made.
- If the user asks for something that adds friction (long forms, extra confirmation steps), do it, but suggest a simpler alternative in one line.

## When the user asks to "simplify" or "review"

Use `references/review-checklist.md`: score each principle, list concrete cuts ranked by impact, then apply the approved changes. Show a short before/after summary (files, lines removed, steps removed).
