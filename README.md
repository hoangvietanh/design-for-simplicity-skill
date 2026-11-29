# design-for-simplicity-skill

A skill that applies five simplicity principles (inspired by John Maeda) when AI writes code, designs UI and reviews.

Website: https://hoangvietanh.github.io/design-for-simplicity-skill/

## Structure
```
design-for-simplicity-skill/
  SKILL.md                       # principles, how to apply them, self-check
  references/review-checklist.md # review checklist, scored 0-10
  references/examples.md         # before/after examples for each principle
```

## Install

**1. Check whether you have git.** Run `git --version`. If you see something like `git version 2.47.0`, skip to step 3.

**2. Install git if it is missing:**

| System | Command |
|---|---|
| Windows 10/11 | `winget install --id Git.Git -e --source winget` |
| macOS | `xcode-select --install` (click Install in the dialog that opens) |
| Ubuntu/Debian | `sudo apt install git` (Fedora: `sudo dnf install git`) |

When it finishes, close and reopen the terminal. If the command does not work, download the installer from [git-scm.com](https://git-scm.com/downloads).

**3. Install the skill.** `git clone` creates the folder if it does not exist yet.

Claude Code (macOS/Linux):
```bash
git clone https://github.com/hoangvietanh/design-for-simplicity-skill ~/.claude/skills/design-for-simplicity-skill
```
Claude Code (Windows PowerShell):
```powershell
git clone https://github.com/hoangvietanh/design-for-simplicity-skill $HOME\.claude\skills\design-for-simplicity-skill
```
Antigravity: replace `.claude/skills` with `.gemini/antigravity/skills`.

For one project only: clone into that project's `.claude/skills/` (Claude Code) or `.agent/skills/` (Antigravity).

**Update:** `git -C ~/.claude/skills/design-for-simplicity-skill pull`

**Turn it off in one project** (keeps it installed everywhere else). In Claude Code, add this to the project's `.claude/settings.local.json` (just you) or `.claude/settings.json` (whole team):
```json
{
  "skillOverrides": {
    "design-for-simplicity-skill": "off"
  }
}
```
Or run `/skills` in that project, highlight the skill, press Space until it shows off, then Esc. Open a new session and check `/skills` to confirm. See [Claude Code skills docs](https://code.claude.com/docs/en/skills). Antigravity has no documented per-project switch; add a workspace rule such as `Do not use the design-for-simplicity-skill in this project.` (an instruction, not a hard switch).

**Remove:** delete the skill folder, then open a new session.

macOS/Linux:
```bash
rm -rf ~/.claude/skills/design-for-simplicity-skill
```
Windows PowerShell:
```powershell
Remove-Item -Recurse -Force "$HOME\.claude\skills\design-for-simplicity-skill"
```
For Antigravity, use `.gemini/antigravity/skills` instead; for a project install, delete the folder from that project's `.claude/skills/` or `.agent/skills/`. If you added the skill to CLAUDE.md or your Antigravity rules, remove that line too.

## Usage
- The skill turns on by itself when the agent builds or changes something users see (screens, forms, flows, messages), or when you ask it to "simplify", "review" or "clean up". It stays out of backend-only and scripting work, where the agent's own defaults already avoid over-engineering.
- Call it directly: `/design-for-simplicity-skill`, or "Use the design-for-simplicity-skill to review src/features/report".
- To make it the default for user-facing work, add one line to CLAUDE.md or your Antigravity rules:
  `Follow the design-for-simplicity-skill when building or reviewing user-facing features.`

## Scope and compatibility

The skill is a set of written guidelines in Markdown. It contains no scripts, hooks or settings, so it cannot change how your agent runs, what it is allowed to do, or which tools it uses.

**What it covers**
- What users do, see and read: steps, forms, visible actions, empty/loading/error states, wording.
- Reviews and "simplify this" requests, scored with the checklist.

**What it leaves alone**
- Backend-only and scripting work, unless you ask for a review.
- Code the agent did not touch. It mentions problems there in one line instead of refactoring.
- Your stack, formatting, tests, git workflow and security rules.

**Does it conflict with my coding agent?**

It is written to add to the agent's built-in behavior, not compete with it. Claude Code, Antigravity and similar agents already keep changes small and avoid over-engineering; the skill does not repeat those rules. If two instructions ever disagree, this is the order:

1. What you ask for in the conversation.
2. Your project rules (`CLAUDE.md`, `AGENTS.md`, Antigravity rules, design system).
3. This skill.

For example, if you ask for a confirmation dialog, the agent builds it and suggests undo in one line. It does not refuse or quietly build something else.

**Other agents.** Tested with Claude Code. Any agent that reads `SKILL.md` folders (Antigravity and others) can use it, because it is plain Markdown. For an agent without skill support, point its rules file at `SKILL.md`.

## License
[MIT](LICENSE)
