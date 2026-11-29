---
name: design-for-simplicity-skill
description: Apply John Maeda-inspired simplicity principles to user-facing work and to reviews. Use when building or changing UI, screens, forms, user flows, onboarding, empty/loading/error states or user-facing copy, and when asked to simplify, clean up, review or "make it simpler". Cuts steps for users, keeps key actions visible, handles the states users can reach before adding polish, and flags architecture that makes the product harder to use or change. Not needed for backend-only or scripting tasks unless a review or simplification is requested.
---

# Design for Simplicity

Principles adapted from John Maeda's "Designing for simplicity" (TED). Simplicity is not "less" for its own sake: it is **more of what the user came for, less of what they have to put up with**, and code shaped so that staying simple is cheap.

## Scope

Coding agents such as Claude Code and Antigravity already avoid over-engineering by default: no features or abstractions beyond the task, small focused diffs, edits over new files. This skill does not repeat those rules. It adds the user's side, meaning what a person has to do, see and understand, plus a structured review.

This skill never overrides the user's request, the project's own rules (`CLAUDE.md`, `AGENTS.md`, agent rules, design system) or the agent's built-in behavior. Where they disagree with it, follow them and mention the simpler option in one line.

Apply it when the work touches what users experience. For a review, use `references/review-checklist.md`. For concrete patterns, see `references/examples.md`.

## The 5 principles

### 1. Cookie vs. Laundry - maximize value, minimize toil
Children pick the bigger cookie and the smaller pile of laundry. Give users more of what they want, less of what they must do.
- Cut steps: fewer clicks, shorter forms, sensible defaults instead of required settings.
- Prefer undo over "Are you sure?" for actions that can be reversed.
- Deliver value fast: immediate feedback, and show the result before asking for more input.
- Developers are users too: one-command setup, minimal config.

### 2. Climb down the tree - the code's shape reaches the user
Programs grow like branching trees; good work climbs back down to the trunk. Mostly a lens for reviews and for decisions that users will feel:
- Every option in the code tends to become a choice on the screen. Before adding a flag, mode or setting, ask whether a default would do.
- Layers make simple UX fixes expensive. If removing a step or rewording an error would mean touching many files, say so in the review.
- Flag abstractions with a single implementation or caller, and infrastructure heavier than the problem. Generalize on the third real use, not before (rule of three).

### 3. Clarity over density - small is not simple
A car is big but intuitive; a pocket camera is small but confusing. Hiding features in nested menus does not make an app simpler.
- Important actions are visible and one step away, not buried in multi-level menus, hidden gestures or stacked modals.
- One component, one clear job. Avoid components with many modes, flags or hidden interactions.
- Keep the flow linear and predictable; the next step should be obvious.

### 4. Substance over flash - depth before eye candy
- Handle the states a user can actually reach: empty, loading, error and invalid input, with clear messages.
- Do not add defensive code for situations that cannot happen in this code path. Simplicity applies to error handling too.
- Add animation and visual polish last. Never use them to hide shaky logic or slow responses.

### 5. Delightful and human - simple, not sterile
A sky with many colors beats a flat 41% gray. In tech, the T (Technology) tends to overpower the H (Humanity).
- Minimal does not mean cold: plain-language copy, helpful empty states, small touches of warmth without clutter.
- Messages say what happened and what to do next. No raw error codes or stack traces in the UI.
- Server and exception text is written for developers and may be missing, technical or vague, so it should not be the whole message. Map the errors you know (such as "already exists" or invalid input) to plain wording, and give everything else your own message with a next step, such as "Please try again". Add the server's text as a detail if it helps, never on its own.
- Technology adapts to people: forgiving inputs, accessible by default (labels, contrast, keyboard, focus).

## How to apply

1. **Before building:** state the core value in one sentence ("the cookie") and the fewest steps a user needs to get it.
2. **While building:** handle the reachable states as you go; write user-facing text for people.
3. **Before finishing:** run the self-check on what you changed.

### Self-check (on your own change)
- Can any step, field, click or setting the user meets be removed or defaulted?
- Are the key actions visible and reachable in one step?
- Are the empty, loading and error states a user can reach handled, with human-readable messages?
- Is visual polish covering for missing substance anywhere?
- Did your change leave behind dead code, unused imports or speculative options? Remove those. Leave code you did not touch alone; mention it in one line instead.

## Trade-offs

- When simplicity and a requested feature conflict, build the feature in its simplest form and state the trade-off in one line.
- If the user asks for something that adds friction (long forms, extra confirmation steps), do it, and suggest a simpler alternative in one line.

## When the user asks to "simplify" or "review"

Use `references/review-checklist.md`: score each principle, list concrete cuts ranked by impact, then apply the approved changes. Show a short before/after summary (files, lines removed, steps removed).
