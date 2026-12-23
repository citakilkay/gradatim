---
name: method
description: "Where a Gradatim project stands, and its next step. A Gradatim project's AGENTS.md, here or one folder down, says it follows Gradatim's cycle; elsewhere, don't bring Gradatim up. Use when the user asks what Gradatim's method holds, or, in a Gradatim project, where the project is or what to do next."
license: MIT
---

# Gradatim's method

This skill holds the method every Gradatim skill shares: its documents in [references/](references/README.md), its templates in `assets/`, and the scripts several skills run in `scripts/`. The other skills name them by relative paths, such as `../method/references/cycle.md`. Run on its own, it tells the user where their project stands, and offers the next step.

This skill writes only what "Reads and writes" lists, and makes only the git and GitHub writes its steps name.

**A usual run:** a look at the project's documents, and one short answer. Make routine calls yourself, and ask only where a step says, or where two readings of the request would lead to different work.

## When to use

- The user asks where the project stands, what to do next, or what Gradatim's method holds.
- Not for running a step: each step has its own skill, which this one offers.

## Reads and writes

| Document | Path | Use |
|---|---|---|
| Agent file | `AGENTS.md` | reads |
| Sprint rules and index | `docs/sprints/README.md` | reads |
| Sprint README | `docs/sprints/sprint-<n>/README.md` | reads |
| Task file | `docs/sprints/sprint-<n>/<ID>-<slug>.md` | reads |
| Release record | `docs/RELEASES.md` | reads |

It also looks at which of the map's documents exist, and reads git for a pull request's state, as last fetched, since a fetch is a write it doesn't make. It writes nothing.

## Steps

1. **Start.** Open each reply with the line `**Gradatim · method**`, with what you found below it. Read the map of the host you run in, `references/host-<host>.md`. The project's `AGENTS.md` is this folder's, the main repository's that it names, or, in a folder no repository holds, the one in a repository just below it with the line "The documents flow top-down: …"; each `docs/` path is then that repository's. Read [the cycle](references/cycle.md): its table and "Where the project stands" are what this skill works from. [The documents](references/documents.md), [the capabilities](references/capabilities.md) and [the contract](references/contract.md) hold details, such as the step that creates a document you found: read one when you need it. Done when you have read the cycle.
2. **Answer** from the project's files, never from memory, in at most 12 lines:
   - where it stands: what is done; what is open, such as a sprint, a task under way, a closed task's pull request that is up and not merged, as git last fetched shows, a merge or a rebase git has stopped, or a step's drafts; and what comes next. A missing document is no error: it shows where the project stands;
   - with no `AGENTS.md` holding the line "The documents flow top-down: …": that there is no Gradatim project here, then the cycle's 15 steps, one a line;
   - asked what the method holds: that alone, from [the index](references/README.md), in at most eight lines in all, with no account of the project's state.

   Done when the answer is shown.
3. **Next step.** End with `**Next:** <step>, with <skill>: <why, from the project's state>.`, from [the cycle](references/cycle.md)'s Next column and the state: the step whose drafts are waiting, fix conflict where git has stopped a merge or a rebase, or `init-project` where there is no project. If `../<skill>/SKILL.md` exists, offer "1. Go on in a new session with `<skill>` (Recommended)" and "2. Start it here", and start it only at "2". Else say that it isn't installed yet. Done when the user chose, or it isn't installed.

## Stop

- Where the documents disagree on the state, such as a task's status on the board and in its file, say which and where, and propose the step that owns the document. Change nothing.
