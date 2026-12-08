# The sprint README

*The template of `docs/sprints/sprint-<n>/README.md`, which the new sprint step creates. A task's status is in its own file, and close sprint seals the README. Its Parent line, its header rows, its parts and the five columns of its board are fixed, since `check-sprint` and the sync read them. The Status is `open` in the first draft, as it is once the sprint is listed in the rules.*

````markdown
# Sprint <n>

Parent: [the architecture](../../ARCHITECTURE.md)

| | |
|---|---|
| Status | `open` |
| Opened | YYYY-MM-DD |
| Goal | <One sentence: what a user can do when the sprint is done.> |
| Capacity | <days> of about <a> to <b> dev-days |

## Scope

<The agreed paragraph: the modules with their codes, the scope, and the total against the size. Then each merge or split of a story, with its reason.>

## Board

| Task | Title | Story | Depends on | Days |
|---|---|---|---|---|
| [<CODE>-<n>](<CODE>-<n>-<slug>.md) | <Title> | <Story ids, or the milestone> | <Task ids, or —> | <days> |

## Log

| Date | Event |
|---|---|
| YYYY-MM-DD | Opened by the new sprint step: <the tasks, by id>, <days> dev-days |
````

- **The board** lists the tasks in the order of work. A task's Story is its story ids joined by ", ", or the milestone for a setup task. Its Days are the plan's estimate, which a design that moves it leaves as it is, and the Capacity's first number is their sum.
- **The Scope** names only tasks that have files.
- **The log** holds the sprint's own events: its opening, each task added, as "Add a task" wrote <ID>: <n> dev-days, and its close.
