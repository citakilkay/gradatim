---
name: review-project
description: "Reviews a Gradatim project as built and ranks improvements to its architecture, UX and features, and new ideas, in one badged report, whose picks become stories. Use when the user asks for Gradatim's review step, or, in a Gradatim project, to review the project, its code, its UX or its features."
license: MIT
---

# Review

**Gradatim's skills need each other, so take the whole set:** the command is in the README of `citakilkay/gradatim` on GitHub. If there is no `../method/` folder beside this skill's own, it was installed alone: write nothing, tell the user that and where the command is, and stop.

The thirteenth step of Gradatim's cycle, open once 40 dev-days have closed since the last review, and due from 50. It looks at the project as built: the code's structure, the UI as a user meets it, the features against the plan, and new features that its documents show a need for. What it finds comes as one list, ranked from the top down, each item badged critical, strong, moderate or optional, and a new idea marked so, in a report the user opens in a browser. The user's picks become stories in the plan. A pick that changes the direction is decide's, or architecture's for the stack and the modules, and building a story the sprints'.

This skill writes only what "Reads and writes" lists, and makes only the git and GitHub writes its steps name.

**A usual run:** the plan, the sprints and the code read; four looks in subagents at once; one report; the picks; the stories, the roadmap, the modules' cells, the overview and the review's row; the closing question. Make routine calls yourself, and ask only where a step says, or where two readings of the request would lead to different work.

## When to use

- The user asks for Gradatim's review step, or to review the project, its architecture, its code, its UX or its features, new ones too, as close sprint names it from 40 dev-days closed since the last review.
- Not for one task's code: that is `close-task`. Not for a sprint's close: that is `close-sprint`. Not for a change of direction the user has in mind: that is `decide-direction`. Not for the stack or the structure: that is `write-architecture`. Not for a folder with no Gradatim project: that is `init-project`.

## Reads and writes

| Document | Path | Use |
|---|---|---|
| Agent file | `AGENTS.md` | reads |
| Agent docs | `docs/agents/<topic>.md` | reads |
| Research index | `docs/research/README.md` | reads |
| Research report | `docs/research/NN-<topic>.md` | reads |
| Concept | `docs/MAIN_CONCEPT.md` | reads |
| Decisions index | `docs/decisions/README.md` | reads |
| Decision session | `docs/decisions/NN-<topic>.md` | reads |
| Architecture's records | `docs/decisions/architecture.md` | reads |
| MVP | `docs/MVP.md` | reads, changes |
| Roadmap | `docs/ROADMAP.md` | reads, changes |
| Phase | `docs/PHASE-<k>.md` | reads, changes |
| Overview | `docs/artifacts/NN-overview.html` | reads, changes |
| Architecture | `docs/ARCHITECTURE.md` | reads, changes |
| Release record | `docs/RELEASES.md` | reads |
| Sprint rules and index | `docs/sprints/README.md` | reads, changes |
| Sprint README | `docs/sprints/sprint-<n>/README.md` | reads |
| Task file | `docs/sprints/sprint-<n>/<ID>-<slug>.md` | reads |
| Design | `docs/plans/<ID>-<slug>-design.md` | reads |
| Issue | `docs/issues/YYYY-MM-DD-<ID>-<topic>.md` | reads |
| Deferred item | `docs/deferred-items/YYYY-MM-DD-<origin>-<topic>.md` | reads |
| Review report | `docs/artifacts/NN-review-sprint-<n>.html` | reads, creates |

It reads the code, and runs the project's own commands to see the app. Its ideas look may search the web, with nothing of the project or the user in a search's words. It writes none of the project's own files and no `CLAUDE.md`, and makes no git write. A pick's change to a decision goes through the change (`../method/references/change.md`). It never changes a sealed document.

## Steps

1. **Start.** Open each reply with the line `**Gradatim · review**`, the reply to the user's last answer too, with what you found below it. Read the map of the host you run in, `../method/references/host-<host>.md`. The project's `AGENTS.md` is this folder's, the main repository's that it names, or, in a folder no repository holds, the one in a repository just below it with the line "The documents flow top-down: …"; each `docs/` path is then that repository's. If none holds that line, this folder holds no Gradatim project: stop, as "Stop" says. If the user didn't ask for this step, as with a remark on the code or a screen, answer what they did say, then say in a line that it would review the project and write a report in `docs/artifacts/`, and wait for the yes. With no sprint `closed` in `docs/sprints/README.md`, stop, since a report is named after the last closed sprint. Then, each in a reply of its own:
   - **A draft:** a `docs/artifacts/NN-review-sprint-<n>.html` that no row of the rules' `## Reviews` links is a stopped run's. Ask first:

     ```
     A stopped review left its draft: `docs/artifacts/<file>`, with <n> items.
     1. Go on from it (Recommended): its items go to the picks
     2. Start over: the looks run again, and the draft is rewritten
     ```

     On 1, go on at Picks, with the draft's items and scope.
   - **The scope:** the sprints closed after the one the last row of `## Reviews` names, or all of them on a first review, or a direction the user names, such as the UI alone, which narrows the looks to it. Where no sprint has closed since the last review, ask:

     ```
     No sprint has closed since the last review, which came after sprint <n>.
     1. Stop here (Recommended): a review is open once 40 dev-days have closed since the last one
     2. Review anyway: the code and the screens as they are now
     ```

     On 1, stop, as "Stop" says.

   The capabilities (`../method/references/capabilities.md`), the contract (`../method/references/contract.md`) and the documents (`../method/references/documents.md`) hold the details: read one when a step needs it. Done when the scope is known, or the user chose to go on from the draft.
2. **Look.** Four looks, each a review that the others shouldn't colour: the code's structure, the UI as a user meets it, the features against the plan, and ideas for new features. Hand them to four fresh subagents, all at once: the code's on the model your host's map gives a code review, and the UI's, the features' and the ideas' each on the model your host's map gives a report. Each brief says to read [the looks' brief](assets/look.md) by its absolute path and follow its part, or for the ideas [their own brief](assets/ideas.md), and gives its look, the absolute paths of the project and its commands doc, the scope, and today's date. Only the UI's look builds or serves the app, or runs its browser tests, since two would fight over a port. A host with no subagents runs the looks here, one after another, from the same briefs, and keeps each look's candidates apart. A direction the user named runs only the looks it needs: for new features alone, the ideas' look. Where the sprint rules turn GitHub issues on, run `--titles` first, as `../method/references/trackers.md` says, give the ideas' look the path it prints, and delete that file once the look is back. Done when each look's candidates are back.
3. **Report.** Make one list from the candidates:
   - merge those with one root, a gap and an idea too, which then stays a gap, without the mark; and drop one with no evidence you can open: a file and line, a screen, a story's id, or for what other products offer a page's title and address;
   - drop one that a `planned` story, an open issue or a deferred item already holds; one that a task's close left at the user's word stays, and names that close;
   - give each its route: **decide**, or **architecture** for the stack and the modules, only for a change of the project's direction, as the change (`../method/references/change.md`) says; else **a story**, which names each decision it changes and each choice it leaves open;
   - badge each with its level. `critical`: users or their data are at risk now, or a delivered story doesn't work; never a new idea. `strong`: it costs something now, and the change is clear. `moderate`: a clear gain that can wait for the next phase. `optional`: polish. A new idea takes `new` beside its level, moderate or optional, and says the need it serves and what shows the gap;
   - rank them by level, from critical down, each level by what an item wins for its size, and give each its size in dev-days;
   - draw a mockup for an item that changes a screen, and a diagram where one shows a change to the code's structure.

   Write it by the kit (`../method/references/artifacts.md`), from its template (`../method/assets/review-report.html`), to `docs/artifacts/NN-review-sprint-<n>.html`: `NN` the next free number in `docs/artifacts/`, and `<n>` the last closed sprint. A draft you go on from keeps its file. Then run `node <this skill's folder>/../method/scripts/wrap-artifact.mjs <the file>`, and fix each fault it names. Done when the wrap prints "no fault".
4. **Picks.** Ask in plain text, since a dialog would cover the list, with the items as bullets, so that a bare number is always an option, and end your reply:

   ```
   **The picks**
   - <rank> · <level>< · new> · <title>: about <n> dev-days<; it changes D<n>><; through <decide or architecture>: <why>>
   The report: `docs/artifacts/NN-review-sprint-<n>.html`, to open in a browser.

   Which items should I plan?
   1. The critical and the strong ones: items <ranks> (Recommended)
   2. All of them
   3. None: the report alone
   4. Only those you name, such as "items 2 and 5"
   ```

   With neither, leave out the first option, and recommend "None". Done when the user chose.
5. **Write.** Each pick takes the route its item shows. A critical or a strong pick's story joins the milestone under way, the first with a `planned` story, before the first `planned` story its dependencies allow and after the picks ranked above it, so that the next sprint takes it first. A moderate pick's joins the next phase, and an optional one's the last phase, each at its list's end; where no phase follows, the last milestone. With no question before them, read [the rows](assets/rows.md), write what the change (`../method/references/change.md`) writes with the output for each pick's change, then in this order:
   1. **The stories,** each in its milestone's document, with a change-log row.
   2. **The roadmap:** each story in its list, the rows' sums and the plan's total, with a row.
   3. **The modules:** each story's id in its module's Stories cell of the architecture, with a row.
   4. **The overview,** made again in place, as concept makes it on a later run, then wrapped. Steps 1 to 4 are skipped where no pick is a story.
   5. **The review's row** in the rules' `## Reviews`, with its change-log row: the report is final from here.
   6. **The checks:** `node <this skill's folder>/../method/scripts/check-plan.mjs <the project's folder>`, then `check-architecture.mjs` and `check-design.mjs` from the same folder. Fix each fault in what this step wrote; a fault that needs a choice goes back to the user.

   Done when the marks are written, and the checks end with "0 faults".
6. **Next step.** Take the next step from the cycle's Next column (`../method/references/cycle.md`): decide or architecture where a pick goes there, then new sprint; with a sprint open, its "add a task" for a critical or a strong pick. Name each that applies, in that order, and say of each whose `../<skill>/SKILL.md` doesn't exist that it isn't installed yet. End in plain text, since a dialog would cover the summary: first what each look read and ran; each story, with its id, title, milestone, module, size, "Depends on", "Decisions" and what it leaves open; each milestone's new sum and the plan's new total; each decision a pick changed, with its note; and each pick through decide or architecture. Then:

   ```
   **Review: done.**
   **Report:** `docs/artifacts/NN-review-sprint-<n>.html`, <n> items, final, to open in a browser.
   **Picks:** <each pick by its rank: a story <id> in <milestone>, or decide's or architecture's>, or none.
   **Written:** <each file this step changed>.
   **Chosen for you:** <each call the user didn't make, such as a story's place, with its reason>, or nothing.
   **Left:** <the items not picked, by rank>, or nothing.
   **Next:** <decide, architecture or new sprint>, with `<its skill>`: <why>.

   Are you satisfied with this, and do we agree on it?
   1. Yes: go on in a new session with `<the first that is installed>` (Recommended)
   2. Yes: start it here
   3. Not yet: say what to change
   ```

   With none installed, keep only "Yes" and "Not yet". Where your tool list has the tool that your host's map names for publishing, add the line "**To publish it,** say so: <what the map says publishing makes>" above the question, and publish the report as it is only at the user's word. "Not yet" may move a pick, change a story, change the picks, or change the report, which you write and wrap again; run the checks, and end with this reply again, saying what changed. Start the skill here only at "2". Done when the reply ends.

## Stop

- If `AGENTS.md` has no line "The documents flow top-down: …", write nothing, and reply:

  ```
  **Gradatim · review**

  **Review: stopped.** This folder holds no Gradatim project: <what you found>. Nothing was written.
  **Next:** init, with `init-project`: it sets the project up.
  1. Start `init-project` now (Recommended)
  2. Stop here
  ```
- If no sprint is closed, write nothing, and reply:

  ```
  **Gradatim · review**

  **Review: stopped.** No sprint has closed yet: <what you found>. A review looks at what the sprints built, so nothing was written.
  **Next:** <new sprint, or the step for the open sprint's next task>, with `<its skill>`: <why>.
  1. Start `<its skill>` now (Recommended)
  2. Stop here
  ```
- If the user stops at a question, write nothing more, and reply:

  ```
  **Gradatim · review**

  **Review: stopped.** <Where it stopped, and why>. <The draft stays at `docs/artifacts/<file>`, and the next review offers to go on from it; or: Nothing was written.>
  **Next:** <review again, with `review-project`, to go on from the draft; or the cycle's next step for the project's state, with its skill>.
  ```

In each, offer only a skill whose `../<skill>/SKILL.md` exists, or say it isn't installed, with no option.
