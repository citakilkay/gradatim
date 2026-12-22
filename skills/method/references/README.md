# Gradatim's method

*The index of the method that every Gradatim skill reads. Each part is written by the task beside it, which also names its file and adds it here.*

| Part | Written by |
|---|---|
| [The cycle](cycle.md): the steps in order, their loops, where unplanned work enters, and where a project stands | MTH-1 |
| [The documents](documents.md): each document a project gets, the one step that creates it, the hierarchy, the ids, the statuses and sealing | MTH-1 |
| [The contract](contract.md): the hard lines every skill keeps when it starts, asks, writes its output and then asks whether the user is satisfied, with the next step, and uses git | MTH-2, MTH-5, TSK-2, MTH-17 |
| [The checklist](checklist.md) each skill passes before its task closes | MTH-2, MTH-7 |
| [The sync](sync.md): how a change reaches every document it made stale, run in the session by decide, architecture, close task and close sprint, and by design task, build task and new sprint's "add a task" for a change, with its check in `../scripts/check-project.mjs`, which runs every check a project's documents call for: the links, ids, statuses, seals and slots of `../scripts/check-docs.mjs` always, and the plan's, the architecture's, the sprints' and the designs', the release record's and the demos' where those exist | MTH-3, TSK-3, MTH-7, MTH-12, MTH-13, SPR-3, MTH-10 |
| [The change](change.md): how design task, build task, close task, new sprint's "add a task", review, concept and architecture take a change that comes up while they run, which work becomes a new task, and which change goes to decide | MTH-12, SPR-3, MTH-16, TSK-4 |
| [The quick start](quick-start.md): how init starts Gradatim in a project in progress, ending on one closing question before the first task's design | MTH-11, MTH-17 |
| [The artifacts](artifacts.md): how a step makes, shows and keeps current the HTML page it presents, with the kit's look and templates in `../assets/` and its scripts in `../scripts/` | MTH-4, PRQ-1 |
| [The capabilities](capabilities.md) a skill may use, and the way without each, with the kinds of a subagent's job | FND-4, TSK-2, PRQ-1, MTH-7, MTH-13, TSK-6, RES-3, TSK-7, RES-4 |
| The app runner, `../scripts/app.mjs`: how build task and close task start a project's app on a free port, use one already up, and stop only what they started; the demo's runner takes its server code from it | TSK-7 |
| A map of each host's tools, `host-<host>.md`, listed in [the capabilities](capabilities.md#the-maps), with the model each kind of a subagent's job runs on, and how the user adds an MCP server | FND-4, MTH-7, MTH-13, RES-3, RES-4 |
| [The writing rules](writing-rules.md) for a skill: portability, the skill file, style, and how much initiative each step leaves the model | FND-4, MTH-2, MTH-5, TSK-2, MTH-7, MTH-13, RES-3 |
| [The outside tools](optional-tools.md): what each adds and gets, and how to turn it off or set it up | FND-4, RES-3, RES-4 |
| The templates, in `../assets/`: [the skill template](../assets/skill-template.md), which every skill starts from; and the artifact kit, with its look, [artifact.css](../assets/artifact.css), the templates of [the overview](../assets/overview.html), [a PR's explainer](../assets/pr-explainer.html) and [a review report](../assets/review-report.html), and [the catalogue of its parts](../assets/parts.html) | MTH-2, MTH-4, MTH-7, MTH-15 |
