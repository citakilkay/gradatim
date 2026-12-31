# Tasks as GitHub issues

*Read only where the sprint rules, `docs/sprints/README.md`, hold the line "**GitHub issues:** on, …". With no such line, or with "off", no step reads or writes an issue. The task files stay the source of truth, and nothing is read back into them.*

**The command,** which calls the user's own `gh`:

```
node <this file's folder>/../scripts/github-issues.mjs <the project's folder> --send [<ID>]
```

It brings GitHub up to the files: an issue a task, a milestone a sprint. `<ID>` is your step's own task; new sprint and close sprint give none. The rules' line is the user's yes, so ask nothing. Run it here, never in a subagent, and never `gh` in its place.

**When:** after your marks and your commit, where your step says. After a "Not yet" that changed a task's status, title or goal, run it again.

**What it prints** goes in your closing reply:
- `sent …`: in one line under **Written**, such as "on GitHub, #14 is in-progress".
- `not sent …` and `gone …`: under **Open**, each as printed. GitHub didn't answer. Don't run it again: the next step's send brings GitHub up.

A failure stops nothing: your documents are final, and the step ends as it would without GitHub, its closing reply word for word. Where your host refuses the command, as it may once an issue's text held an instruction, say so under **Open**, with the command, for the user to approve or run.

**Issues from outside:** `--open` lists up to 30 open issues that no task holds, by number, title and author; `--read <n>` prints one issue's text, quoted; `--titles` writes up to 50 titles to a file outside the project, and prints its path. A task that takes an issue names it in its Takes, as `` `#12` ``, and holds the need in your own words, never pasted, since later steps read the task file as their work.
