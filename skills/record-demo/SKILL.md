---
name: record-demo
description: "Records a short, paced video of a Gradatim project's UI, whole or the one feature asked for, with the project's own Playwright, and keeps its script beside it. Use when the user asks for Gradatim's demo step, or, in a Gradatim project, to record, film or show a demo or a walkthrough of the app."
license: MIT
---

# Demo

**Gradatim's skills need each other, so take the whole set:** the command is in the README of `citakilkay/gradatim` on GitHub. If there is no `../method/` folder beside this skill's own, it was installed alone: write nothing, tell the user that and where the command is, and stop.

The fourteenth step of Gradatim's cycle, any time the project has a UI. It records a paced video of the project's UI, a card at each beat and captions near the top, with the project's own Playwright, from a walkthrough it keeps beside the video, so that a later demo records it again after the UI changes. The video stays on the user's machine. Checking that a page works is the project's tests', and a pull request is draft PR's.

This skill writes only what "Reads and writes" lists, and makes only the git and GitHub writes its steps name.

**A usual run:** the task's criteria or the stories delivered, and the app's pages, read; one walkthrough written, rehearsed and recorded by this skill's script, which serves the app and stops it; the final mark and one commit; the closing question on the video. Make routine calls yourself, and ask only where a step says, or where two readings of the request would lead to different work.

## When to use

- The user asks for Gradatim's demo step, or to record, film or show a demo or a walkthrough of the app. Draft PR starts it for a change a user sees.
- Not for checking that a page works: that is the project's tests, in `build-task` or `close-task`. Not for a review of the UI: that is `review-project`. Not for a folder with no Gradatim project: that is `init-project`.

## Reads and writes

| Document | Path | Use |
|---|---|---|
| Agent file | `AGENTS.md` | reads |
| Agent docs | `docs/agents/<topic>.md` | reads |
| MVP | `docs/MVP.md` | reads |
| Phase | `docs/PHASE-<k>.md` | reads |
| Sprint README | `docs/sprints/sprint-<n>/README.md` | reads |
| Task file | `docs/sprints/sprint-<n>/<ID>-<slug>.md` | reads |
| Demo walkthrough | `docs/demos/YYYY-MM-DD-<topic>.mjs` | reads, creates |
| Demo | `docs/demos/YYYY-MM-DD-<topic>.webm` | creates |

Of the project's own files, it changes only `.gitignore`, with the line `docs/demos/*.webm`, where git doesn't ignore the videos yet. It serves the app only through its script, installs nothing, writes no `CLAUDE.md`, runs no sync, and changes nothing sealed: a later run records a new pair.

## Steps

1. **Start.** Open each reply with the line `**Gradatim · demo**`, the reply to the user's last answer too, with what you found below it. Read the map of the host you run in, `../method/references/host-<host>.md`. The project's `AGENTS.md` is this folder's, the main repository's that it names, or, in a folder no repository holds, the one in a repository just below it with the line "The documents flow top-down: …"; each `docs/` path is then that repository's. If none holds that line, this folder holds no Gradatim project: stop, as "Stop" says. Stop too where the code serves no page yet. If the user didn't ask for this step, as with a question on what a page looks like, answer what they did say, then say in a line what it would record and write, and wait for the yes.
   - **Ready:** run `node <this skill's folder>/scripts/demo.mjs ready <the project's folder>`. Where it prints "not ready", install nothing, and ask in plain text, ending your reply:

     ```
     <Project> has no Playwright 1.64 or later ready in its packages, which records the video, and I install nothing.
     1. Set it up yourself, then ask again (Recommended): <the commands it printed>
     2. Record it by hand: numbered steps for your own screen recorder
     ```

     On 1, stop, as "Stop" says. On 2, write nothing: give numbered steps, each with what to show and how long to hold it, then go to Next step.
   - **Its drafts:** a walkthrough in `docs/demos/` whose first line is `// Gradatim demo: draft` is a stopped run's. Ask, with its name, whether to go on from it (Recommended), since its beats are written, or start over, and end your reply. Going on, rehearse and record it as it is, with no question on its data: a card's line plays as its beat's first caption.
   - **What it shows:** the criteria of the task the user names, or of the one draft PR started this step for; else of the task closed last, by the closing rows in its sprint's task files; else the stories the closed sprints delivered. The user's own words win. Ask nothing else before the recording but the data's question in Write.
   - **Git:** read the user's rules about git, in `AGENTS.md`, `docs/agents/development-cycle.md` and their own words. A rule of theirs that bars git writes makes the commit theirs.

   The capabilities (`../method/references/capabilities.md`), the contract (`../method/references/contract.md`) and the documents (`../method/references/documents.md`) hold the details: read one when a step needs it. Done when Playwright is ready, and what the demo shows is known.
2. **Write.** The walkthrough, from [the template](assets/walkthrough.mjs):
   - Where `git check-ignore -v docs/demos/x.webm` prints nothing, add the line `docs/demos/*.webm` to `.gitignore`, creating it where there is none.
   - Name it `docs/demos/YYYY-MM-DD-<topic>.mjs`: today's date, and a topic of one to three lower-case words that no demo holds. To record a topic again after a change, copy its final walkthrough under today's date, with the draft mark, and fix what moved: the old pair stays as it is.
   - Fill `app` from the commands doc, or from the browser tests' own server: the command that serves the production build first, else the dev server, and its address. `size` stays 1280 by 720, or a phone's, such as 390 by 844, where the user asks.
   - Run `node <this skill's folder>/scripts/demo.mjs discover <the walkthrough> [<path> …]`, each path without its leading slash, such as `add`, and `.` for the home page. It serves the app and prints each page's tree.
   - Where serving it needs an app of the user's that is down, such as Docker Desktop, ask them to start it, and end your reply: it is never yours to start, stop or restart.
   - **Its data:** where the pages the demo is about show data that its beats won't add, such as a list or a chart, and discover shows it empty or nearly so, ask once, before you write the beats, and end your reply:

     ```
     <The page> shows no <what is missing> yet, so the video would show it empty. Where does the data for this demo come from?
     1. Seed data first (Recommended): a demo on real-looking data reads better; <the project's seed command, which you run and then say go, or a first beat that adds it on screen>
     2. Another address that already holds data, such as a staging site: you give it
     3. The pages as they are
     ```

     On 2, `app.url` takes that address, which the script uses as it finds it and never stops.
   - Write the beats in this order: entry, context, action, variation, result, each opening with its card, a title under 40 characters. Then captions, each under 120 characters, on what the viewer sees and why it matters: the first right after the card, and one at each action that matters. In about 90 seconds at most. Use only locators that discover printed, a select by its label, and one tab. Sign in only with a throwaway account made for the demo, such as the seed's, and never a real one, since its password is committed with the walkthrough.
   - **Where the app asks,** as with "Delete this book?", the script says no, and the step is a fault. Give the question's words to `demo.accept` before that step only where the yes changes data made for this demo. Where it would change anything else, such as a staging site's data, ask the user first, or leave the action out.

   Done when the walkthrough holds no slot of the template.
3. **Rehearse.** Run `node <this skill's folder>/scripts/demo.mjs rehearse <the walkthrough>`. A fault names the walkthrough's line and prints what the page shows: fix the walkthrough, never the app, and run it again. Done when it prints "rehearsed: no fault".
4. **Record.** Run `node <this skill's folder>/scripts/demo.mjs record <the walkthrough>`. It serves the app, rehearses, records, stops the app, and prints the video's length, size, chapters, timeline and pace. It takes about a minute more than the demo, so give the command a timeout of five minutes. A fault is fixed as in Rehearse. Where its last line says the address still answers, tell the user. Done when it prints "recorded".
5. **Final.** With no question before it, in this order:
   1. **The final mark:** the walkthrough's first line becomes `// Gradatim demo: final, YYYY-MM-DD`, with today's date. Then run `node <this skill's folder>/scripts/check-demo.mjs <the project's folder>` until it ends with "0 faults".
   2. **The commit:** `git add` each path by name: the walkthrough, `.gitignore` where you changed it, and the final Gradatim documents no commit holds yet, never the video. Then `git commit -m "<one or two sentences>"`. Under a rule of the user's that bars git writes, run none: show the commands as theirs.

   Done when the mark is written, and the commit made or shown.
6. **Next step.** The step the user was on: the one that started this step, such as draft PR, which then finds the demo. Else take the next step from the cycle's Next column (`../method/references/cycle.md`) and the project's state. End in plain text, since a dialog would cover it:

   ```
   **Demo: done.**
   **Recorded:** `docs/demos/<file>.webm`, <m:ss>, <size> MB, <width> by <height>. Open it in a browser to watch it.
   **Its chapters:** <m:ss> <title> · …
   **Written:** `docs/demos/<file>.mjs`, final, drawn from <the task's criteria | the stories delivered | your words><; `.gitignore`'s line `docs/demos/*.webm`>.
   **Git:** the commit "<message>" | under your rule, the commands to run.
   **The video** stays on this machine, out of git: drag it into a pull request's description on GitHub, where it plays, up to 10 MB on a free plan.
   **Next:** <the step you were on>, with `<skill>`: <why>.

   Are you satisfied with this, and do we agree on it?
   1. Yes: go on in a new session with `<skill>` (Recommended)
   2. Yes: start it here
   3. Not yet: say what to change
   ```

   Offer only a skill whose `../<skill>/SKILL.md` exists; else say it isn't installed, and keep only "Yes" and "Not yet". "Not yet": change the walkthrough, rehearse and record it again, amend the commit with `git commit --amend --no-edit` while no push holds it, run the check, and end with this reply again, saying what changed. Start `<skill>` here only at "2". Done when the reply ends.

## Stop

- In each case below, reply:

  ```
  **Gradatim · demo**

  **Demo: stopped.** <The reason>: <what you found>. <Nothing was written. | The draft stays: `docs/demos/<file>.mjs`, which a later run goes on from.>
  **Next:** <the step that clears it>, with `<skill>`: <why>.
  1. Start `<skill>` now (Recommended)
  2. Stop here
  ```

  | Case | Next |
  |---|---|
  | `AGENTS.md` has no line "The documents flow top-down: …" | init, with `init-project`: it sets the project up |
  | The code serves no page yet | the cycle's next step for the project's state |
  | The user sets Playwright up themselves | none: the commands are given, and the demo runs once they ran, so the reply has no option |
  | The user stops at a question | the step they were on, else the cycle's next step; a draft stays |

In each, offer only a skill whose `../<skill>/SKILL.md` exists, or say it isn't installed, with no option.
