# The cycle

*The steps of Gradatim's method in order, their loops, where unplanned work enters, and how a step tells where a project stands. Written by MTH-1 on 2026-10-28. [documents.md](documents.md) says what each step writes.*

| # | Step | Skill | What it does | Runs | Next | Idea |
|---|---|---|---|---|---|---|
| 1 | init | `init-project` | Sets up the project's folder: git, and `AGENTS.md` with the idea, who works on it and the order of the documents. Presents the cycle, or runs the quick start | Once, first | research | 1 |
| 2 | research | `research-topics` | Researches the idea's risks, trade-offs, market and more, in cited reports. Decides nothing | After init, and any time | decide | 2 |
| 3 | decide | `decide-direction` | Asks the user about the project's direction until both agree, then records the decisions | After research, and whenever the direction changes | concept on its first run, or to cut the MVP again; architecture for a new stack; else new sprint | 3 |
| 4 | concept | `write-concept` | Writes the concept, the MVP, the roadmap and the phases, and the overview artifact | Once the decisions are final; again for a changed plan | architecture; on a later run, new sprint | 4 |
| 5 | architecture | `write-architecture` | Writes the architecture, the runbook and the agent docs from the user's choices of stack and structure. It designs nothing on its own | After the concept; again for a changed stack | new sprint | 5 |
| 6 | new sprint | `new-sprint` | Plans the next sprint's tasks, or adds a task to the open sprint | When no sprint is open; "add a task" any time | design task | 6 |
| 7 | design task | `design-task` | Brainstorms a task with the user and writes its design | For each task, in the board's order; any time for new work | build task | 7 |
| 8 | build task | `build-task` | Builds the task and makes sure it works. A problem that needs thought becomes an issue | After the task's design | close task | 8a |
| 9 | close task | `close-task` | Checks the criteria, reviews the code, updates what the task made stale, and seals the task | After the task's build | draft PR where a pull request is due; else design task for the next task, or close sprint when no task is left to do | 8b |
| 10 | draft PR | `draft-pr` | Opens a draft pull request, with an explainer when it is large | After a task's close, where a pull request is due; any time for two branches | design task for the next task; close sprint when no task is left to do | 9a |
| 11 | close sprint | `close-sprint` | Checks the sprint's critical changes, defers what is left, brings the main documents in line, and seals the sprint | When the sprint's work is done | release when there is something to ship; else review when it is due; else new sprint | 9b |
| 12 | release | `ship-release` | Ships by the runbook, checks the release and records it. Rolls back a release that fails its check | After a sprint's close, and any time | review when it is due; else new sprint | — |
| 13 | review | `review-project` | Ranks improvements to the architecture, the UX and the features, and new ideas, in an artifact, with badges. The user's picks become stories | Open from 40 dev-days, due from 50 | new sprint; decide or architecture for a pick that changes the direction | 10 |
| 14 | demo | `record-demo` | Records a walkthrough of the feature the user asks for, or the whole UI | Any time the project has a UI | the step the user was on | Bonus |
| 15 | fix conflict | `fix-merge-conflict` | Resolves a merge's or a rebase's conflicts by what each side meant, and checks the result | When git stops on a conflict, or a branch can't merge into its base | the step the user was on | — |

The last column is the step's number in the idea, where 8 and 9 come twice.

## The loops

- **The task loop:** design task, build task, close task, and draft PR where a pull request is due. One task at a time, in the order of the open sprint's board.
- **The sprint loop:** new sprint, the task loops, close sprint, release, review, and new sprint again. The release runs when the sprint has something to ship, and the review when it is due.
- **Any time:**
  - research;
  - decide, for a change of direction;
  - concept, for a changed plan;
  - architecture, for a changed stack or a new agent doc;
  - release, when the user asks;
  - demo, once there is a UI;
  - fix conflict, when git stops on a conflict.

At most one sprint is open at a time.

## Unplanned work

| What happens | Where it enters | Then |
|---|---|---|
| The user wants a change | The step under way takes it, or adds another task's at once, as [the change](change.md) says; decide, a change of direction | The sync carries it down |
| The stack or the structure must change, or an agent doc is missing | architecture | The sync carries the change down |
| A question needs facts | research | decide, if the facts change a choice |
| A build meets a problem that needs thought, not a quick fix | build task writes an issue and goes on with what doesn't depend on it | new sprint offers the issue |
| A task's close finds work that has to wait | close task, through new sprint's "add a task" | The task loop, or deferral at the sprint's close |
| An urgent bug, or new work, asked between steps | design task, which adds its task with its design; new sprint's "add a task" to queue one | build task |
| A release fails its check | release rolls it back by the runbook and records that | new sprint opens the next sprint with the fix first |
| Any of the last three while no sprint is open | new sprint opens the next sprint with that work first | The task loop |
| The user picks a review's recommendation | review adds it as a story, with the change it brings | new sprint takes it first; a change of direction goes to decide or architecture |
| The project already has code or documents when init runs | init, which keeps every file and names the documents it found | Design task after the [quick start](quick-start.md), or the first step whose documents don't exist yet |

## Where the project stands

Read the project's state from its documents, never from memory:
- **The open sprint** is the one that `docs/sprints/README.md` lists as `open`. There is none before the first new sprint, nor between a sprint's close and the next one.
- **The next task** is the first task on the open sprint's board whose file says `to-do`, with its dependencies all `completed`.
- **A task under way** is `in-progress` in its file.
- **A task built** is `in-progress`, with a row in its log that opens "Built by the build task step": close task comes next.
- **A task closed** is `completed` or `completed-as-partial`: where a pull request is due, draft PR comes next until its pull request is up or merged, as [documents.md](documents.md) says.
- **A pull request is due** as the development cycle's Pull requests line says, under a rule that bars git writes too. With no such line, it is due for each task but one developer's task built on the base, as `AGENTS.md` and its start row say.
- **Something to ship:** a task of a closed sprint whose work users run, a setup task's too, which no release in `docs/RELEASES.md` holds yet. Release then comes before review and new sprint.
- **A review** goes by the dev-days closed since the last one, which `check-sprint.mjs` prints with no sprint open: the Days of each task completed in the sprints closed after the one that the last row of the Reviews in `docs/sprints/README.md` names, or in all with no review yet. From 40 it is open: name it, and keep the next step. From 50 it is due.
- **The steps done so far** show in which documents exist. [documents.md](documents.md) names the step that creates each.

At the end of a step, propose the next one from the Next column, read against this state. When the next step lacks a document it needs, propose the step that creates it.
