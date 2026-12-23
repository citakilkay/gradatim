# Gradatim: an Agile development cycle with AI agents, a Claude Code plugin

Gradatim is a Claude Code plugin built around an Agile development cycle with AI agents. It takes a software project from its first idea to release, step by step: research and decisions, a concept and an architecture, then sprints of tasks that are designed, built, reviewed and released, with every document kept true as the work moves.

```bash
claude plugin marketplace add citakilkay/gradatim
claude plugin install gradatim@gradus
```

It runs on Codex, GitHub Copilot, OpenCode, Cursor (now Grok Build) and Antigravity too: [the install guide](../docs/guides/install.md) gives each host's lines. Gradatim is free and open source, under the MIT license.

## The cycle

Fifteen steps, each run by a skill of its own:

1. [Init](../docs/guides/init-project.md): git and an `AGENTS.md` with your idea, or a quick start on code you already have.
2. [Research](../docs/guides/research-topics.md): cited reports on the options, risks and trade-offs that your idea raises.
3. [Decide](../docs/guides/decide-direction.md): your answers to the choices left open, each recorded as a decision.
4. [Concept](../docs/guides/write-concept.md): the MVP, the roadmap and the phases, as stories with estimates.
5. [Architecture](../docs/guides/write-architecture.md): the stack and the structure you choose, with the runbook and the docs your agent reads.
6. [New sprint](../docs/guides/new-sprint.md): the sprint's backlog, a board of tasks in the order of work.
7. [Design task](../docs/guides/design-task.md): a task brainstormed with you, and its design.
8. [Build task](../docs/guides/build-task.md): the task built from its design, each acceptance criterion shown with its evidence.
9. [Close task](../docs/guides/close-task.md): the criteria checked, a code review, and the documents the task made stale brought in line.
10. [Draft PR](../docs/guides/draft-pr.md): a draft pull request, with an explainer page when the change is large.
11. [Close sprint](../docs/guides/close-sprint.md): the sprint's critical changes shown again, what is left deferred, and the sprint sealed.
12. [Release](../docs/guides/ship-release.md): shipped by the runbook, checked once it is out, and rolled back when the check fails.
13. [Review](../docs/guides/review-project.md): improvements to the architecture, the UX and the features, and ideas for new features, ranked, with your picks as stories.
14. [Demo](../docs/guides/record-demo.md): a short, paced video of the feature you ask for.
15. [Fix conflict](../docs/guides/fix-merge-conflict.md): a merge's or a rebase's conflicts, resolved by what each side meant.

At any time, [method](../docs/guides/method.md) tells where a project stands and the step to run next, and [hello](../docs/guides/hello.md) checks that Gradatim works in your host. [A worked example](../docs/guides/example.md) follows one made-up project through every step.

## How the cycle runs

- **The task loop:** design task, build task, close task, and a draft PR where a pull request is due, one task at a time, in the order of the sprint's board.
- **The sprint loop:** new sprint, the task loops and close sprint; then a release when there is something to ship, and a review once 40 to 50 dev-days of work have closed since the last one.
- **You stay the product owner:** each writing step writes its work, then asks whether you are satisfied, and "Not yet" changes it. A push, a release or a published page waits for your yes.
- **Documents that stay true:** closing a task or a sprint brings the documents it made stale in line, from the concept down to the tasks, and a closed task's files are sealed.

## Who it is for

- Developers who build software with an AI coding agent over weeks or months, alone or in a team, and want the research, the decisions, the sprints and the documents to keep up with the code.
- A new project from its first idea, or a project that already has code: Gradatim reads the code once, moves none of your files, and keeps its documents beside yours.

## Who it isn't for

- A one-off script or a change of a few lines: the cycle's planning costs more than it saves there.
- Work an agent should do unattended: each step asks for your answers, and waits for your yes.

## Questions developers ask

- **Agile:** [Is there an Agile workflow plugin for Claude Code?](agile-workflow-for-claude-code.md) Each job on a team and each event of a sprint, with the step that does it.
- **Compared:** [Which workflow plugin should I use with Claude Code?](claude-code-workflow-plugins-compared.md) Gradatim beside three other plugins, and where each fits better.
- **Docs in sync:** [Which Claude Code plugin keeps documentation in sync with the code?](keep-docs-in-sync-with-code.md) How each close brings the documents in line with the code.

## The source

Gradatim is on GitHub, at [citakilkay/gradatim](https://github.com/citakilkay/gradatim), under the MIT license. [The changelog](../CHANGELOG.md) says what each version changed. Its name is Latin for "step by step".

Found a problem, or have an idea? [Open an issue](https://github.com/citakilkay/gradatim/issues). For a question, use [Discussions](https://github.com/citakilkay/gradatim/discussions).
