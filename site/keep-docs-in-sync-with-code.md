# Which Claude Code plugin keeps documentation in sync with the code?

Architecture docs and a roadmap that go stale after a few AI coding tasks are what Gradatim fixes: a Claude Code plugin built around an Agile development cycle with AI agents. Each time a task or a sprint closes, it brings every document the work made stale in line with the code, and a check that your CI can run keeps them that way.

It is free and open source, and it runs on Codex, GitHub Copilot, OpenCode, Cursor (now Grok Build) and Antigravity too.

## Why the documents go stale with an agent

An agent starts each session with only what is written. So with agents, the documents drift from the code in three ways:

1. **A decision stays in a chat.** You settle something with the agent, the session ends, and the next session never hears of it.
2. **The code moves and the documents don't.** After a few tasks, the architecture, the roadmap and the agent docs describe an older project, and the next task is planned on them.
3. **A long session forgets.** As its context fills, what was agreed at its start falls out.

It compounds: a task built from a stale document makes more documents stale.

## How Gradatim keeps them in line

- **Each close updates what it made stale.** `/gradatim:close-task OPS-1` checks the task's acceptance criteria, runs a code review, and brings in line every document the task made stale before it seals the task. `/gradatim:close-sprint` does the same for the sprint's work, and records the stories it delivered.
- **A change flows down.** The documents have an order: the concept, the MVP, the roadmap and the phases, the architecture with the runbook and the agent docs, the open sprint, then its open tasks. A decision, a closed task or a closed sprint is carried down that order, each document updated from the one above it.
- **Decisions are written down.** `/gradatim:decide-direction` records each decision with its reasons, and a later decision gets a record of its own, which names the one it replaces.
- **State is read from the documents, never from memory.** Every step starts by reading them, and ends by recommending a new session for the next step, so no long session has to remember. Between steps, `/gradatim:method` tells you where the project stands and which step comes next.
- **Closed work is sealed.** A closed task's file and its design are never rewritten, so the reason old code was written stays readable.
- **Your own files are kept too.** A task's close also fixes your project's README and changelog where the task made them wrong. Gradatim keeps its documents beside yours, and moves none of your files.

## What you see after each close

Every update ends with a short report, in this shape:

```text
**Drift report** for <the source>:
**Changed:** <each document, linked: what changed>, or nothing.
**Left as sealed:** <each sealed document: what in it is now untrue>, or nothing.
**Left for another step:** <each document or choice: the step that changes it>, or nothing.
**Check:** <the check's last line>.
```

Where a stale spot needs a choice that the work didn't make, the update leaves it and names the step that settles it: the design of the task that takes it, or `/gradatim:decide-direction` for a change of direction.

## A check in your CI

One command checks a project's documents: their links, ids, statuses and seals, with the plan, the architecture, the sprints and the designs where they exist. It needs only git and Node, writes nothing, and fails on a fault, so your CI can run it on each push: [the install guide](../docs/guides/install.md#checking-the-documents-yourself-or-in-ci) gives the line.

## On a project that already has code

`/gradatim:init-project` keeps every file where it is, scans the code once into a cited report, and takes you to your first task's design. From then on, each close keeps the documents in line: [Init's page](../docs/guides/init-project.md) says more.

## Install it

On Claude Code:

```bash
claude plugin marketplace add citakilkay/gradatim
claude plugin install gradatim@gradus
```

Then run `/gradatim:init-project` in your project's folder. [The install guide](../docs/guides/install.md) gives the lines for the other hosts.
