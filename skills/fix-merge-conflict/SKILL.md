---
name: fix-merge-conflict
description: "Resolves the conflicts of a merge or a rebase by what each side meant, checks the result and commits it. Use when the user asks for Gradatim's fix conflict step, or, in a Gradatim project, to fix or resolve merge conflicts, or to bring a branch up to date with its base."
license: MIT
---

# Fix conflict

**Gradatim's skills need each other, so take the whole set:** the command is in the README of `citakilkay/gradatim` on GitHub. If there is no `../method/` folder beside this skill's own, it was installed alone: write nothing, tell the user that and where the command is, and stop.

A step of Gradatim's cycle for any time. Where git stopped a merge or a rebase on conflicts, or a branch can't merge into its base, it resolves each conflict by what each side's task meant, shows that no side's change was dropped, and finishes the merge. Opening the pull request is draft PR's, and merging it is the user's.

This skill writes only what "Reads and writes" lists, and makes only the git and GitHub writes its steps name.

**A usual run:** git's state, each side's commits and tasks, and each conflicted file's three versions, read; the resolutions; the check script, the gate and the project's check; one commit, or the rebase continued; the closing question. Make routine calls yourself, and ask only where a step says, or where two readings of the request would lead to different work.

## When to use

- The user calls this step by its name, as Gradatim's fix conflict, in any git repository. In a Gradatim project, also when they ask to fix or resolve merge conflicts, to finish a merge or a rebase that git stopped, or to bring a branch up to date with its base.
- Not for a plain ask about conflicts in a repository with no Gradatim project: that stays the host's own. Not for opening a pull request: that is `draft-pr`, and merging one is the user's. Not for a cherry-pick or a revert.

## Reads and writes

| Document | Path | Use |
|---|---|---|
| Agent file | `AGENTS.md` | reads |
| Agent docs | `docs/agents/<topic>.md` | reads |
| Sprint rules and index | `docs/sprints/README.md` | reads |
| Sprint README | `docs/sprints/sprint-<n>/README.md` | changes |
| Task file | `docs/sprints/sprint-<n>/<ID>-<slug>.md` | changes |
| Design | `docs/plans/<ID>-<slug>-design.md` | changes |

It also reads git: each side's commits, and each conflicted file's three versions. It changes any other document git stopped on only to resolve it, and renumbers a task both sides took, as the map's rule 2 says. Of the project's own files it writes only those git stopped on, and it writes no `CLAUDE.md`.

## Steps

1. **Start.** Open each reply with the line `**Gradatim · fix conflict**`, with what you found below it. Read the map of the host you run in, `../method/references/host-<host>.md`: if it says Gradatim is made for another model than yours, say so once, above the heading, as it words it. The project's `AGENTS.md` is this folder's, the main repository's that it names, or, in a folder no repository holds, the one in a repository just below it with the line "The documents flow top-down: …"; each `docs/` path is then that repository's. If none holds that line, this folder holds no Gradatim project: go on only where the user called this step by its name, from the two sides and their commits alone, reading nothing in it but git, the files git stopped on and `AGENTS.md`'s rules and commands, and writing only those files and the merge; else leave this skill, with no heading, and do what they asked as you would without it. If the user didn't ask for this step, as with a remark on a pull request that can't merge, answer what they did say, then say in a line what the step would do, its commit among it, and wait for the yes.
   - **Under way:** a merge, where `git rev-parse -q --verify MERGE_HEAD` finds one; a rebase, where `git status` says one is in progress, since `REBASE_HEAD` alone can outlive a rebase that ended. The files git stopped on come from `git diff --name-only --diff-filter=U`.
   - **The sides,** exact: name each by its branch and, in a project, by its task, never "ours" or "theirs", which swap in a rebase. In a merge, `git show :2:<path>` is HEAD's branch and `:3:` is `MERGE_HEAD`'s. In a rebase, `:2:` is the branch being rebased onto and `:3:` is `REBASE_HEAD`, the commit being replayed. `:1:` is the base.
   - **The base:** the pull request's, from `gh pr list --head <branch> --json baseRefName`; else the one the development cycle's Pull requests line names; else the remote's default branch, from `git ls-remote --symref origin HEAD`.
   - **Rules:** the user's rules about git, in `AGENTS.md`, the agent docs and their own words. One that bars git writes leaves every git write to them, so the run resolves only what git already stopped on; one that asks first holds the commit for the closing yes.

   The capabilities (`../method/references/capabilities.md`), the contract (`../method/references/contract.md`) and the documents (`../method/references/documents.md`) hold the details: read one when a step needs it. Done when you know what is under way, or that nothing is, with the two sides and the base, and nothing stops the run.
2. **Merge the base in,** only where nothing is under way, exact:

   ```
   git fetch origin
   git merge-tree --write-tree --name-only --no-messages HEAD origin/<base>
   ```

   Exit 0: the branch merges cleanly, so stop, as "Stop" says. Exit 1: name the files listed after its first line, the ones git will stop on, then run `git merge --no-edit origin/<base>`. Where `git merge` refuses because open writes touch its files, stop, and name them. A rebase runs only at the user's own words: for a branch stacked on one that was squash-merged, `git rebase --onto origin/<base> <that branch> <this branch>`, so that the commits the squash holds aren't replayed. Done when git has stopped on the conflicts.
3. **Read.** For each side, its commits since the merge base, with `git log --oneline <merge base>..<side>`, and, in a project, the task files and designs those commits change; for each file git stopped on, its three versions; and the development cycle's "Before a merge" and "Pull requests" lines. With no project, the commits' messages say what each side meant. Done when you can say what each side meant in each conflict.
4. **Resolve.** Write each file git stopped on as both sides meant it:
   - **Logs:** both rows, in the order of their dates. **Boards:** both rows, each where its side added it, with the capacity and the days from the board's sum.
   - **A number both sides took:** the side merged later, the branch where the base comes in and the replayed commits in a rebase, takes the next free number in its module, across every sprint, drafts counted: in its file names, its heading, its board and log rows, its design and every link to them. Write each file under its new name, delete the old one, and stage both by path. The branch keeps its name: say so. **A sealed task's number, or a doubled `D<n>`,** since decisions are append-only: a question.
   - **A sealed document:** put back as its seal's commit holds it, with `node <this skill's folder>/../method/scripts/check-seals.mjs <the project's folder> --put-back`, which makes no git write. Name the other side's change, as a later choice to record above it.
   - **Code:** by what each side's task meant. Keep both where both can stand.
   - **Not guessed,** a question each, its options ending the reply, with nothing staged or committed before the answer: two changes that exclude each other, with both tasks' aims and the recommended one first; a lock file, where the recommended option is to make it again with the project's package manager from the merged manifest; a binary file.

   Where one side's version wins whole, write it from `git show :2:<path>` or `:3:<path>` as a file, never through a shell redirect, which can re-encode it. Done when each conflict has its resolution or its question.
5. **Check.** Run, and fix what it names:

   ```
   node <this skill's folder>/scripts/check-merge.mjs <the project's folder>
   ```

   It lists each line a side added that the result lacks, each line a side removed that the result keeps, and each conflict marker left. Put each listed line back, or name it with its reason in the closing reply, such as a renumbered task's old rows. Then the gate, the development cycle's "Before a merge" commands, or with no project the test command `AGENTS.md` names, if any; then, in a project, `node <this skill's folder>/../method/scripts/check-project.mjs <the project's folder>`, to "0 faults". In a rebase, check-merge runs at each stop, and the gate and the project's check once it ends. Fix a failure the merge caused by what each side meant; name one that was there before the merge, and commit nothing over it without the user's word. Done when no marker is left, each listed line is put back or named, the gate passes and the project's check shows "0 faults".
6. **Finish,** exact, with no ask for leave before it. A merge:

   ```
   git add <each path you wrote or deleted>
   git commit -m "<one or two sentences>"
   ```

   A rebase: `git add <each path you wrote or deleted>`, then `git -c core.editor=true rebase --continue`, which opens no editor in any shell. At each stop after it, Resolve and run check-merge again. Never run `git merge --abort`, `git rebase --abort` or `--skip`, `git checkout --ours` or `--theirs`, `git restore` or a reset but at the user's own words. Where a rule of the user's bars git writes, run none: the closing reply gives these commands. Where it asks first, the commit waits for the closing yes. Done when the merge is committed or the rebase has ended, or, under the user's rule, its commands are ready.
7. **Next step.** Take the next step from the cycle's Next column (`../method/references/cycle.md`): the step the user was on, by the project's state, such as build task for a task that is `in-progress` with no "Built by" row. With no Gradatim project there is none. End in plain text, since a dialog would cover the summary:

   ```
   **Fix conflict: done.**
   **Merged:** <base> into <branch>, or <branch> rebased onto <base>: one line for each file git stopped on, how it was resolved; any file a renumber moved; and each line check-merge listed, with the choice and its reason.
   **Checks:** check-merge: no marker; the gate: <commands> pass; the project's check: 0 faults.
   **Git:** the commit "<message>", pushed at your yes where origin holds the branch; after a rebase, `git push --force-with-lease` is yours to run or to ask for. Or, under your rule, the commands to run.
   **Next:** <the step the user was on>, with `<its skill>`.

   Are you satisfied with this, and do we agree on it?
   1. Yes: go on in a new session with `<skill>` (Recommended)
   2. Yes: start it here
   3. Not yet: say what to change
   ```

   With no Gradatim project: no **Next:** line, and the options "1. Yes (Recommended)" and "2. Not yet: say what to change". Offer only a skill whose `../<skill>/SKILL.md` exists; else say it isn't installed, and keep only "Yes" and "Not yet". At a yes after a merge, push where origin holds the branch, with `git push`, never forced; after a rebase, push only at the user's own words. That reply, however short, opens with the heading too. "Not yet": make the change, run the checks again, and amend with `git commit --amend -m "<message>"`, which keeps a merge's two parents, or amend the rebase's last commit, while no push holds it; then end with this reply again, saying what changed. Start the skill here only at "2". Done when the reply ends.

## Stop

- If this folder is no git repository, a cherry-pick or a revert is under way, nothing is under way and the branch merges cleanly into its base, or the base can't be told, write nothing, and reply:

  ```
  **Gradatim · fix conflict**

  **Fix conflict: stopped.** <The reason>: <what you found>. Nothing was written.
  **Next:** <the step that clears it, or the step the user was on>, with `<its skill>`: <why>.
  1. Start `<its skill>` now (Recommended)
  2. Stop here
  ```

  With no Gradatim project, end on the reason, with no **Next:** line and no option.
- If the user says stop, leave the merge or the rebase as it stands, and say so: giving it up with git's own `--abort` is theirs to run.

In each, offer only a skill whose `../<skill>/SKILL.md` exists, or say it isn't installed, with no option.
