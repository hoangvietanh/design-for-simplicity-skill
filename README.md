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

## Usage
- The skill turns on by itself when the agent builds or changes something users see (screens, forms, flows, messages), or when you ask it to "simplify", "review" or "clean up". It stays out of backend-only and scripting work, where Claude Code's own defaults already avoid over-engineering.
- Call it directly: `/design-for-simplicity-skill`, or "Use the design-for-simplicity-skill to review src/features/report".
- To make it the default for user-facing work, add one line to CLAUDE.md or your Antigravity rules:
  `Follow the design-for-simplicity-skill when building or reviewing user-facing features.`

## License
[MIT](LICENSE)
