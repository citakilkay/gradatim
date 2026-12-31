# Is there an Agile workflow plugin for Claude Code?

Yes: Gradatim is a Claude Code plugin built around an Agile development cycle with AI agents. Each job on an Agile team and each event of a sprint is a step with a skill of its own, from the backlog to the release, and you stay the product owner.

It is free and open source, and it runs on Codex, GitHub Copilot, OpenCode, Cursor (now Grok Build) and Antigravity too.

## Who does each job

A team splits its work between roles. Gradatim gives each job to a step, and you call each step as a skill, `/gradatim:<skill>` on Claude Code.

| On an Agile team | In Gradatim |
|---|---|
| **Product owner:** owns the backlog, and has the last word | You. `/gradatim:decide-direction` asks about the project's direction and records each decision, and `/gradatim:write-concept` turns the decisions into the backlog |
| **Business analyst:** finds the facts before a decision | `/gradatim:research-topics`, in cited reports that decide nothing |
| **Architect:** the stack, the structure and the runbook | `/gradatim:write-architecture`, from your choices |
| **Tech lead:** turns a story into a plan for its build | `/gradatim:design-task`, one question at a time |
| **Developers:** build the task | `/gradatim:build-task`, test first where a test is the proof |
| **Tester:** shows that each acceptance criterion holds | `/gradatim:build-task` and `/gradatim:close-task`, by what runs |
| **Code reviewer:** reviews the change | `/gradatim:close-task`, with a fresh subagent that didn't write the code |
| **Technical writer:** keeps the documents true | Each close of a task or a sprint |
| **Release manager:** pull requests, releases and rollbacks | `/gradatim:draft-pr`, `/gradatim:ship-release` and `/gradatim:fix-merge-conflict` |

## Each event of a sprint, and its step

| On an Agile team | In Gradatim |
|---|---|
| The product backlog | The MVP's stories and the roadmap's phases from `/gradatim:write-concept`, each story with its estimate, what it depends on, and a "Done when" line |
| Sprint planning | `/gradatim:new-sprint`: the sprint's board, a table of tasks in the order of work, sized to the sprint |
| Refinement | `/gradatim:design-task OPS-1`: one task brainstormed with you, and its design written before any code |
| The work of the sprint | `/gradatim:build-task OPS-1`, then `/gradatim:close-task OPS-1`, one task at a time, in the board's order |
| The definition of done | Each acceptance criterion shown by what runs: a command's output, the app started, a browser it drives. A task closes once each is shown, or moved at your word |
| Sprint review | `/gradatim:record-demo` records the feature you ask for as a short video. Once 40 to 50 dev-days of work have closed since the last one, `/gradatim:review-project` ranks improvements and ideas for new features, and your picks become stories |
| Retrospective | `/gradatim:close-sprint` writes down what the sprint taught, and changes the sprint's rules to match. The next planning reads them |
| Release | `/gradatim:ship-release`: shipped by the runbook, checked once it is out, and rolled back when the check fails |

[A worked example](../docs/guides/example.md) follows one made-up project through each of these steps, with the files that each step wrote.

## Where the cycle differs from a team's

- **No daily stand-up.** Between steps, `/gradatim:method` reads the project's documents, then tells you where the project stands and which step comes next.
- **Estimates in dev-days, not story points.** Each story and each task carries its estimate in a senior developer's days, and a sprint is sized in them.
- **The backlog lives in the repository, not in a tracker.** The stories, the sprint's board and each task are Markdown files beside the code, so every teammate's agent reads the same ones. With your yes, each task also shows on GitHub as an issue and each sprint as a milestone, sent from the files, which stay the source of truth.
- **Steps hand off through files, not through agents you talk to.** A role here is a step with the documents it reads and the documents it writes, not a persona with a name. The BMAD Method gives each role a named agent you talk to ([its repository at v7.2.1](https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.2.1), read on 17 December 2026). In Gradatim the hand-off between two roles is a file in your repository, so nothing rests on a conversation that someone has to remember.

## Why the documents matter more with agents

People on a team remember why the API changed. An agent starts each session with only what is written, so one stale document makes every agent wrong in the same way. Gradatim makes the documents the team's memory, and each close of a task or a sprint brings the ones it made stale in line with the code, as [the page on documents in sync](keep-docs-in-sync-with-code.md) shows.

## Who it suits

- A project run over several sprints, alone or in a team: a new product from its first idea, or a codebase you take forward task by task. In a team's project each task gets its own branch and pull request.
- Not a one-off script or a change of a few lines: the cycle's planning costs more than it saves there.

## Install it

On Claude Code:

```bash
claude plugin marketplace add citakilkay/gradatim
claude plugin install gradatim@gradus
```

Then run `/gradatim:init-project` in your project's folder. [The install guide](../docs/guides/install.md) gives the lines for the other hosts.
