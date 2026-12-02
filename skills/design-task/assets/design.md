# The design

*The template of a task's design, `docs/plans/<ID>-<slug>-design.md`: the task file's name with `-design`. The design task step creates it, build task follows it, and the sync keeps it true while its task is open. Its title, its opening line, its parts, the steps' headings with their Done when, the criteria's table, the estimate's figure and the change log are fixed, since `check-design`, the build and the sync read them. The design is final once its task's Design row links it, which the yes writes.*

````markdown
# <ID> · <The task's title>: design

*The design of task [<ID>](../sprints/sprint-<n>/<the task's file>), for <its story ids, or the milestone it serves>. Written by the design task step on YYYY-MM-DD.*

## The idea

- <Today and after: what happens today, and what happens once the task is built, as a rule with one worked example> (decision <k>).
- <A main idea, in one sentence: what the build does, and why> (decision <k>).
- <An edge that changes behaviour, and what happens there> (decision <k>).
- <A call made for the user, which they may overturn, with its reason> (chosen for the user).

## The user's decisions

1. **<The decision.>** *Over:* <what it was chosen over, and why>.

## Steps

### 1. <What the step delivers>

- <A behaviour the step adds, at the level of the modules.>

**Done when:** <what proves it, by the project's testing bar: a test that fails first, a reusable script, a browser look, the user's look or a command's output>.

## Acceptance criteria

| # | Criterion | Step | Shown by |
|---|---|---|---|
| 1 | <A criterion of the task, as its file words it> | <the steps that deliver it> | <by the project's testing bar: a test that fails first, a reusable script, a browser look, the user's look or a command's output> |

## The estimate

<n> dev-days: unchanged, or moved from <the board's figure>, because <why>. <The story's figure, or the milestone's>.

## Documents

**With this design:** <what the yes writes: the Design row, a log row in the task and in the sprint's README, any criterion added or changed, and the days if they moved>.

**At the close:** <the documents the build will make stale, such as the commands or the architecture's seams>.

## Watch for

- <A risk, and how the build guards against it.>
- <A fact the build confirms at its source before it relies on it.>

## Change log

| Date | Change |
|---|---|
| YYYY-MM-DD | Written by the design task step. |
````

- **A stopped run's draft:** a sentence in its opening line, after the date, names the parts approved in the chat and the parts still open, by number and title, such as "Stopped before the agreement: part 1 of 3, the idea, approved; parts 2 and 3, the steps and the criteria, open." The yes takes the sentence out.
- **The idea:** three to ten bullets, opening with today and after, as a rule with one worked example. An edge that changes behaviour is a bullet too, and a call's bullet carries its reason. Each ends with "(decision k)", with a decision of the project that holds, by its id, or with "(chosen for the user)".
- **The user's decisions** are numbered 1, 2… and cited as "(decision 2)". A `D` and a number names a decision of the project's index, and the check reads it so.
- **The steps:** each a `### k.` heading, two to six bullets of behaviour, and its **Done when:** with its proof. The build reads the code, and picks the files and the names.
- **The criteria:** one row for each criterion of the task, and for each one the design adds. The yes writes the added ones into the task, marked.
- **The estimate:** the figure that the board's Days hold once the yes writes it.
- **Ids in the text** name only what has a file. An issue or a deferred item goes by its file name, in backticks, never a link, since the file is deleted later.
