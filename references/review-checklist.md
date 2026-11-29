# Simplicity Review Checklist

Use this to review existing code, a PR, a screen or a user flow. Score each principle 0-2 (0 = fails, 1 = partly, 2 = good). Total out of 10.

## Output format

```
## Simplicity review: <scope>
Score: X/10

| Principle | Score | Key finding |
|---|---|---|
| 1. Cookie vs. Laundry | 0-2 | ... |
| 2. Climb down the tree | 0-2 | ... |
| 3. Clarity over density | 0-2 | ... |
| 4. Substance over flash | 0-2 | ... |
| 5. Delightful & human | 0-2 | ... |

### Top cuts (ranked by impact / effort)
1. <what to remove or change> - <file:line or screen> - <expected gain>
2. ...

### Keep as is
- <things that are already simple and should not be touched>
```

Then ask which cuts to apply, unless the user already asked you to apply them.

## 1. Cookie vs. Laundry (value vs. toil)
- [ ] Number of steps/clicks to reach the core value. Can it be halved?
- [ ] Form fields: each one required? Can any be inferred, defaulted or asked later?
- [ ] Confirmation dialogs: can they be replaced by undo?
- [ ] Feedback: does every action show an immediate result or progress?
- [ ] Developer toil: setup steps, config files, env vars, manual scripts. Can setup be one command?

## 2. Climb down the tree (architecture)
- [ ] Abstractions with a single implementation or single caller (interfaces, factories, base classes, wrappers).
- [ ] Indirection depth: how many files must be read to follow one request? Aim for 1-3.
- [ ] Unused code: dead functions, unused exports, imports, feature flags, commented-out code.
- [ ] Speculative generality: options, parameters or config that nothing uses.
- [ ] Dependencies that could be replaced by a few lines or the standard library.
- [ ] Infrastructure heavier than the problem (queues, microservices, caches without measured need).

## 3. Clarity over density (interaction)
- [ ] Primary actions visible without opening menus.
- [ ] Menu/modal depth greater than 2 levels.
- [ ] Components with many boolean props or modes; split or reduce.
- [ ] Hidden interactions (long-press, hover-only, unlabeled icons) for important actions.
- [ ] Flow predictability: is the next step always obvious?

## 4. Substance over flash (reliability)
- [ ] Empty state, loading state, error state for each data view.
- [ ] Edge cases users can actually reach (empty or very long input, slow network, offline, duplicates, permissions). Flag defensive code for cases that cannot happen as bloat.
- [ ] Validation with clear messages next to the field.
- [ ] Animations or effects that delay the user or mask slow responses.
- [ ] Tests or at least a manual check for the core path.

## 5. Delightful & human (tone and care)
- [ ] Copy in plain language; no jargon or raw error codes shown to users.
- [ ] Error messages say what happened and what to do next.
- [ ] Empty states guide the user to the first useful action.
- [ ] Accessibility basics: labels, contrast, keyboard navigation, focus states.
- [ ] Small touches of warmth (micro-interactions, friendly confirmation) without clutter.

## Scoring guide
- 9-10: simple and solid; only minor polish.
- 6-8: good core, clear cuts available.
- 3-5: noticeable friction or bloat; prioritize top 3 cuts.
- 0-2: rethink the flow or architecture before adding features.
