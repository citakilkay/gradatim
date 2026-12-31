# Spec Kit vs BMAD Method vs Superpowers vs Gradatim: which should I use with Claude Code?

Use Gradatim to run a whole project in sprints with Claude Code, from its first idea to release, with every document kept true as the code moves. Superpowers is built for one feature at a time, Spec Kit for a spec per feature on many coding agents, and the BMAD Method for a team of specialist agents you talk to by name.

Read at each project's repository on 17 December 2026: [Superpowers v7.1.0](https://github.com/obra/superpowers/releases/tag/v7.1.0), [Spec Kit v1.5.1](https://github.com/github/spec-kit/releases/tag/v1.5.1) and [the BMAD Method v7.2.1](https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.2.1).

## What each is built for

| | Built for, and how you work |
|---|---|
| Gradatim | A whole project run in sprints, from its first idea to release. Fifteen steps, each a skill you call: research, decisions, the MVP and the roadmap, the architecture, then sprints of tasks that are designed, built, closed and released, with a review every few sprints |
| Superpowers | One feature at a time, built test first: a design talked out with you, a plan of small tasks, subagents that build and review each task, then a merge or a pull request |
| Spec Kit | A spec for each feature, on the coding agent you choose: a spec, a plan, tasks and the code, in a process you can reshape with extensions and presets |
| The BMAD Method | A product planned and built by specialist agents you talk to by name: an analyst, a product manager, a product owner, a UX designer, an architect and a developer |

## Where Gradatim leads

- **The whole cycle in one plugin.** Before any code: cited research, your decisions recorded, the MVP's stories with their estimates, the roadmap, and the architecture with its runbook. Then sprints: a board of tasks, each designed, built and closed with a code review, a draft pull request, and a release that is checked once it is out and rolled back when the check fails. Once 40 to 50 dev-days of work have closed, a review ranks what to improve and what to add.
- **Documents that stay true.** Each close of a task or a sprint brings the documents it made stale in line, from the concept down to the open tasks, and a closed task's files are sealed. A check of the documents runs in your CI. [How it works](keep-docs-in-sync-with-code.md).
- **An Agile cycle.** A backlog, sprint planning, acceptance criteria, a definition of done, a retrospective and a release, each with its step, and you as the product owner: [the Agile workflow](agile-workflow-for-claude-code.md).
- **Nothing runs on its own.** Gradatim adds no hook, so nothing runs when a session starts. Each step runs when you ask for it, asks for your answers, and waits for your yes before a push, a release or a published page.
- **Light to install.** Its scripts need only Node 20 or later and git, with no package to install.

## Gradatim vs Superpowers

Superpowers takes one feature from a design talked out with you to a merged branch, with strict test-driven development, and its subagents can work through a plan for hours. Gradatim takes the whole project: the steps before the first feature, the sprints that hold the features, and the documents that keep up with them. Superpowers loads its instructions through a hook when a session starts, and its skills start on their own; Gradatim has no hook, and each step runs when you ask for it.

## Where each of the others fits better

- **Superpowers,** for a feature or a fix on a codebase you already know, when you want test-driven development and long unattended builds, on many coding agents.
- **Spec Kit,** when your team writes a spec for each feature, uses many coding agents, or wants to reshape the process with extensions, presets and workflows of its own. It also has processes for fixing a bug and for assessing an idea.
- **The BMAD Method,** when you want to talk to specialist agents by name, need UX design and product planning such as a PRD or a business case, or want your stories published to an issue tracker such as Jira, Linear or GitHub Issues.

## Each one's limits

| | Limits |
|---|---|
| Gradatim | Each step asks for your answers and waits for your yes, so it doesn't run unattended. Built for a project of several sprints, not a one-off script or a change of a few lines. Six hosts. The backlog stays in the repository: it can show on GitHub as issues, and on no other tracker. Newer, with a smaller community than the other three |
| Superpowers | One feature at a time: no backlog, sprints, roadmap or release step. A hook loads its instructions at each session's start, and its skills start on their own |
| Spec Kit | Needs Python 3.11 or later, uv and its own command line, which writes its commands into each project. A spec for each feature, with no sprints or roadmap across features, and no release step in its core. Its core reports where the spec, the plan and the tasks disagree, and leaves the fix to you or an extension |
| The BMAD Method | Needs uv, and Node.js 22 or later for its installer. Plans in initiatives, epics and stories, with a retrospective at each epic's end. It plans a launch, but has no step that ships a release or rolls one back |

## Install Gradatim

On Claude Code:

```bash
claude plugin marketplace add citakilkay/gradatim
claude plugin install gradatim@gradus
```

Then run `/gradatim:init-project` in your project's folder. [The install guide](../docs/guides/install.md) gives the lines for Codex, GitHub Copilot, OpenCode, Cursor (now Grok Build) and Antigravity.
