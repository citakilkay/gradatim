# Add a task

*A part of new sprint (`../SKILL.md`). Design task, build task and close task each follow it on their own, for a task they add or work they split off; each then goes back to its step, so this part holds all it needs. It writes only the files "Reads and writes" lists in `../SKILL.md`, and what [the change](../../method/references/change.md) allows for a change it takes.*

**What it takes:** an urgent bug, a task the user asks for, or work split off in a task's design, build or close, with whatever the plan, the architecture or a decision needs for it, in one step. Read the board, the plan's stories, the modules table and the decisions index, and no code: what the user's words leave open goes into the task's questions for the brainstorm.

**The sprint** is the one `docs/sprints/README.md` lists `open`. With none open, run new sprint's whole flow from its Start, with this work first.

**A change:** a task against a decision that holds, the plan's order or the architecture is yours unless it changes the project's direction, as [the change](../../method/references/change.md) says under "Whose it is". Search `docs/` and `AGENTS.md` once for its ids and terms, then say it at the top of your reply, as the change says. The concept, the plan and the architecture are living, never sealed: the sync brings them in line. A change of direction stops: write nothing, and stop with your step's reply.

**The task:**
- its module and code, from the architecture's modules table, which the sprint rules' Code table copies;
- its story, by the work:
  - work a story holds, a bug in it, groundwork for it, or a part of it that its text leaves out, such as what a user sees while it works or when it fails: that story's id;
  - something a user gets that no story holds: a new story, written with the task. It is not a change;
  - a chore that serves no story: the milestone, `the MVP` or `phase <k>`, as a setup task's;
  - followed from build task or close task, for a change to its task or a criterion moved from it: that task's story or milestone, and no new story;
- its id, the next number in its module across all sprints, drafts counted;
- its dependencies, its days and its Takes: the open issues or deferred items it takes, by file name in backticks, a GitHub issue as `` `#12` ``, or —.

Build its file from `../assets/task.md`.

**A new story** joins the milestone under way, the first with a `planned` story, after its last story, under the next id there:

```markdown
### <M<n> or P<k>.<n>> · <Title>

Status: `planned` · Estimate: <the task's days> dev-days · Depends on: <ids, or —> · Decisions: <ids, or none, the user's word>

<What a user gets, in one or two sentences.> Done when <what a user can see once it is built>.
```

**Its place:** an urgent bug, a release's fix, or a task that design task designs goes before the first `to-do` task that its dependencies allow. Any other task goes after its last dependency.

**Write it**, with no question before it, in this order:
- each change, as the change says: its note or record, then [the sync](../../method/references/sync.md) where it reaches beyond this task;
- a new story: its heading and line; in the roadmap, its id in its milestone's list after the stories it depends on, the milestone's sum and the plan's total; its id in its module's Stories cell in the architecture; a change-log row in each. Then the overview, where one exists, made again in place by [the kit](../../method/references/artifacts.md): the plan's total, the milestone's bar and dev-days, the story in its milestone's track, and a change-log row; then the wrap;
- the task file, its row on the sprint's board in its place, the new Capacity, and a log row in the sprint's README: "Add a task" wrote <ID>: <n> dev-days;
- on each issue or deferred item it takes, `Status: addressed by <ID>` and a log row;
- then run `node <this file's folder>/../../method/scripts/check-sprint.mjs <the project's folder>`, and after a new story or a change `check-plan.mjs` and `check-architecture.mjs` from the same folder, and fix each fault until each ends with "0 faults";
- where the sprint rules turn GitHub issues on, send, as `../../method/references/trackers.md` says.

Then go back to the step that sent you here, or to Next step. Its closing reply names the task, with its id, title, story, days, dependencies and Takes, its place on the board, and the new capacity against the sprint's size; a new story's line, with its place in the roadmap and its module; and each change, with what you wrote for it.
