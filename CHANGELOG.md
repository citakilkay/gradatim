# Changelog

Every notable change to Gradatim, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-31

A project that you already have needs no change.

### Added

- Tasks as GitHub issues. A project's tasks can show on GitHub: each task as an issue and each sprint as a milestone, with GitHub's own progress bar. Where your project's `origin` is on GitHub, a new sprint asks once; your answer is a line in the sprint rules, and no later step asks again. With a yes, the steps keep the issues up to date through your own `gh`: a task being built has the label `in-progress`, a closed task's issue is closed, and a deferred task's issue stays open, outside the milestone. The Markdown files stay the source of truth: nothing is read back into them, and what you change on GitHub stays as you left it. [The install guide](docs/guides/install.md#tasks-as-github-issues) says what goes out, what comes in and how to see the issues on a board.
- With issues on, a new sprint lists the open GitHub issues that no task holds, and a task can take one by its number. A review's look for new features reads the open issues' titles.

### Changed

- What only a skill's author needs, the writing rules, the checklist and the skill template, is no longer installed with the skills, where a step at work in your project could open it. It is in the repository, in `docs/authoring/`.
- Build task and close task say the same in fewer words. Where one of them can't go on, its message has one form, whatever the reason.

### Fixed

- Opening a draft pull request: the last message says why the pull request has an explainer page, as it says why one has none. It often left that out. For a task that isn't closed, the description gives the task's status under "Risks" too.
- Adding a small task to a sprint no longer brings a new story with it where a story of your plan holds the work, such as what a user sees while a page loads. Your plan then stays as it was.

## [1.7.0] - 2026-12-23

### Added

- A review now proposes new features too. A fourth look reads your concept, your plan, your decisions and your research reports, and proposes up to five ideas, each with the need it serves and what in today's product shows the gap. Where an idea rests on what comparable products offer and none of your reports covers it, the look searches the web, at most five times, with nothing of your project or of you in a search's words, and cites each page. Ask for "new features alone" to run only that look.
- A review's report has four levels in place of two: critical, strong, moderate and optional, with a "new" mark on an idea. A new idea is never critical or strong.

### Changed

- A review comes by the work closed, not by the number of sprints. A sprint's close counts the dev-days of the tasks completed since the last review: from 40 it says that a review is open and keeps its next step, and from 50 it offers the review. A task deferred at a close doesn't count. You can still start a review at any time.
- A review's picks recommend the critical and the strong items. A critical or a strong pick's story goes first in the milestone under way, a moderate one's joins the next phase, and an optional one's the last phase. In a draft that an earlier version left, an optional pick used to join the next phase; it now joins the last.
- A review keeps a finding that you left as it is at a task's close, and names that close, so that you can weigh it again.
- The check of a project's sprints prints the dev-days closed since the last review, while no sprint is open.

## [1.6.3] - 2026-12-23

### Added

- The install guide says how to have Gradatim [in one project only](docs/guides/install.md#claude-code) on Claude Code.
- A place for what you have to say about Gradatim: on GitHub, a new issue offers a short form for a problem and one for an idea, and a question goes to Discussions. The README, the site and [the install guide](docs/guides/install.md#when-something-goes-wrong) link both.
- Closing a project's first task gives the address of the issues page once, in its last message.

### Changed

- In a project that doesn't use Gradatim, an ordinary request, such as "What should I do next?", gets your agent's ordinary answer. There a step runs only when you name it. In a project set up with Gradatim, your own words still start a step.
- Building a task, closing a task or a sprint and recording a demo no longer start, stop or restart an app of yours, such as Docker Desktop. Where your project's checks need one that is closed, the step asks you to start it. Building or closing a task first goes on with everything that doesn't need it, and waits for your word before the commit.
- Closing a task: the review now holds the work against the task's scope too. An item under "In" that nothing built is a high finding, unless a decision replaced it.
- When you stop the concept step at a question, it says whether the plan is in your documents or only in the chat, and so whether the next run goes on from it or asks again.

### Fixed

- Building a task: the last message says whether the steps were built in your session or in subagents, and why. It sometimes left that out.
- Writing the architecture: the build and the hosting get a module of their own, so your first sprint plans the project's setup as a task. They could end up inside the app's shell.
- The check of a project's documents no longer reports a broken link inside a line that a research report quotes from another file. The report's own links are checked as before.

## [1.6.2] - 2026-12-22

### Changed

- A demo no longer says yes by itself when the app asks something, such as "Delete this book?". Its walkthrough names each question it may say yes to, with `demo.accept`. Any other gets a no, and the run stops and shows the question. An older walkthrough that relied on the yes needs that line before it records again.
- A demo signs in only with a throwaway account made for it, never a real one, since the password is committed with the walkthrough.
- On Google Antigravity, a step asks you before a command leaves the terminal's sandbox, and says why.

## [1.6.1] - 2026-12-22

### Added

- Another way to install, for an agent that reads skills: `npx skills add citakilkay/gradatim --skill "*" -g` adds the whole set. [The install guide](docs/guides/install.md#another-agent-that-reads-skills) says how to update and remove it, and what a plugin install adds.

### Changed

- A skill installed without the others says so, names where the whole set is, and stops.

## [1.6.0] - 2026-12-22

### Changed

- Gradatim no longer adds Exa to your host as an MCP server, so no session lists Exa's tools because Gradatim is installed. The plugin ships no `mcp.json` and no `mcp_config.json`, and its OpenCode entry adds no server.
- Research still searches and reads pages through Exa's free service, with no key or setup, on all six hosts. It now reaches Exa through a script of its own, only while research runs: no other step and no other session sends Exa anything. A host that asks before each command asks before each of these calls.
- To keep research from Exa: the line `Research doesn't use Exa.` in your project's `AGENTS.md`, or `GRADATIM_EXA=off` in your environment. A switch that you set in your host for Gradatim's Exa server, on 1.3.0 to 1.5.4, no longer applies: use one of these two instead, as [the install guide](docs/guides/install.md#exa) shows.

## [1.5.4] - 2026-12-20

### Changed

- Skills name the files they read from another skill by path, not by link, so every link in a skill stays in its own folder, as GitHub Copilot's marketplace asks.

## [1.5.3] - 2026-12-19

### Changed

- On Codex, a step asks in plain text outside Plan mode and in a `codex exec` run, expects a commit to need your approval in Codex's sandbox, and does a subagent's job itself when the job doesn't reach the subagent. The install guide's Codex part says what to expect, and what to set first with DeepSeek's models.
- On OpenCode, a step that waits for a subagent's reply no longer starts it in the background, where an `opencode run` cut it off.
- The user docs name Cursor as "Cursor (now Grok Build)", and the install guide gives the plugin folders of the `grok` command.
- GitHub Copilot installs Gradatim from its marketplace, in two lines, since a direct install from a repository is deprecated there.
- The install guide says which git fix conflict needs, and how to turn the research server off on Copilot's CLI and in Cursor.

### Fixed

- The documents' check no longer calls a link of the wrong case a missing file on Linux: it says the case is wrong, and names the file GitHub sees.
- Build task lists each of the task's criteria with its evidence or what is open, and records your word on what is yours to check even when you give it with a yes, amending its commit.
- Decide gives a reason for every recommended option.
- Concept offers its recommended cut first.

## [1.5.2] - 2026-12-17

### Added

- Three pages on the site, each titled as a question developers ask: how Gradatim's cycle maps to an Agile team's jobs and events, how it compares with other plugins for a whole project, and how it keeps a project's documents in sync with the code.

## [1.5.1] - 2026-12-17

### Added

- [Gradatim's site](https://citakilkay.github.io/gradatim/), with a page for each step's guide, the install guide and the worked example, each also in Markdown, with a sitemap and an `llms.txt`. The manifests' homepage is now the site.

## [1.5.0] - 2026-12-14

### Added

- Google Antigravity as a sixth supported host (the desktop App, the CLI `agy` and IDE extensions), with `.antigravity-plugin/plugin.json`, `mcp_config.json` declaring Exa's keyless hosted research server (auto-namespaced as `gradatim_exa`), and the Antigravity host map.

## [1.4.3] - 2026-12-10

### Changed

- A sprint's board shows each task's status again, in a Status column that `build-task`, `close-task` and `close-sprint` keep beside the task's header, and the documents' check names a board whose status differs from the task's. A sprint opened under 1.4.1 or 1.4.2 keeps its board as it is; the next sprint has the column. Where each task has a branch of its own, a merge can now stop on those cells.

### Fixed

- `close-sprint` offers the release after a sprint whose closed tasks are only setup work: any change a closed task made to your project's files counts as something to ship.

## [1.4.2] - 2026-12-09

### Added

- `fix-merge-conflict`, a step for any time: where git stops a merge or a rebase on conflicts, it resolves each one by what each side's task meant, lists with a check of its own any line a side added that the result lost, runs your gate and the project's check, commits, then asks. Where nothing is under way, it brings your base into the branch itself. A number both branches took goes to the side merged later, a sealed document comes back as it was sealed, and two changes that exclude each other, a lock file or a binary file get a question. A rebase and its force-push run only at your word, and a push waits for your yes. Called by its name, it also works in a repository with no Gradatim project.

### Changed

- `method` names a merge or a rebase that git has stopped, and offers `fix-merge-conflict` for it. `draft-pr` names the files where a branch can't merge into its base, with `fix-merge-conflict`.

### Fixed

- Where two branches gave one task number to two tasks, the documents' check no longer takes the open task's design as sealed when the other task closes: a design is sealed with the task file of its own name.

## [1.4.1] - 2026-12-08

### Added

- One check of a project's documents, which you can run yourself or in CI with `npx --yes "github:citakilkay/gradatim#v<version>" check`, as the install guide shows. It runs every check the documents call for, prints each fault once and exits with 1 on a fault.

### Changed

- Each sync runs that one check: the checks of the plan, the architecture, the sprints and the designs, the release record and the demos too, beside the links, ids, statuses and seals. So a fault left in the plan or the architecture between steps shows at the next sync, which fixes it where it may and names the step for the rest.
- A task's status is in its file alone. The sprint's board keeps the order, the stories, the dependencies and the plan's days, and its README's log only the sprint's own events: opened, a task added, closed. So two task branches merge with no conflict in Gradatim's documents. An older sprint's Status column stays, and no check reads it.
- `draft-pr` writes no row: git shows a pull request's state, up once origin holds its branch and merged once your base holds the task's file closed. By hand, it ends on its closing question, with no ask for the link.
- `build-task` starts from your base, brought up to date with origin without switching to it, even while the last pull request waits, and takes what is open along. It stacks only where your base lacks what the task needs, and leaves the rebase after a squash merge to you.
- `ship-release` commits its record on its own, unpushed, where tasks are built on your base. Elsewhere the next task's build takes it into its branch.

## [1.4.0] - 2026-12-07

### Added

- A project of several repositories, such as a backend and a frontend in one folder: `init-project` asks which repository is the main one, writes its `AGENTS.md` there, and a short `AGENTS.md` in each other one that points to it, with nothing written above them and no `git init`. Every later step starts in the folder above them, or in any of them, and reads and writes the main one's documents.
- `research-topics` reads the code of every repository in one report, with each repository's commit in its header and the other repositories' files as `../<name>/…`, whose quotes its check finds at that repository's commit.
- `design-task` takes a change, a fix or new work that no task of the open sprint holds yet: at one yes it adds the task to the sprint and writes its design, then names `build-task` for it. Ask for it with the command or in your own words. Stopped before that yes, it writes nothing.

### Changed

- `design-task` offers the design of a task of about a day or less in one part, so such a task takes two answers where no main idea is open.
- In a design, a build or a close, work unrelated to the task becomes a new task on the sprint's board at once, with no question, and the step goes on with its own task. In a build or a close, so does a change to the task that needs a new main idea or adds more than about a day. Your word wins either way.
- `build-task` and `close-task`, asked for new work that no task holds, point to `design-task`.
- `init-project`'s look opens only the agent files, the READMEs, the manifests, the documents under `docs/` and the host's own files, such as its hooks. Any other file it names by its path, and opens only at your word.
- `build-task` commits in each repository a task changed, with the same message.
- Every step writes its work first, then asks once, at its end: "Are you satisfied with this, and do we agree on it?", after what it wrote, what it chose for you, what is open, and the next step. "1" leaves the next step to a new session, recommended, "2" starts it here, and "Not yet" changes what was written, amending the step's commit while no push holds it. A push, a release or a published page still waits for your yes, and so does a commit under a rule of yours that asks first.
- `design-task` still offers its design in parts, each approved in turn: the last part's yes, or "write it", writes the design, and the closing question follows.
- `ship-release` still asks before it ships, and ends with the closing question once the release is out and checked, or rolled back.
- `close-sprint` on the last task's open pull request commits its close, and pushes it at your yes.
- `method` and `init-project` offer the next step in a new session first, and start it here only at "2".

## [1.3.1] - 2026-12-03

### Added

- A script that starts a project's app on a free port, uses one that is already up, and stops only what it started. `build-task`, `close-task` and `record-demo` use it.

### Changed

- `build-task` and `close-task` check each acceptance criterion themselves: they run the app, look at it in a browser they drive, with a phone's screen and touch emulated where a criterion names a phone, and read back what they wrote. A check goes to you only where nothing on your machine can make it, such as your own account, production or a payment: once, as numbered steps under "Yours to check" in the summary, and no reply waits for it. Your word with the yes is its evidence; without it, the criterion is left to you, and the task closes `completed-as-partial`.
- `design-task` no longer names your own look in a browser or on a phone as a criterion's proof.
- `review-project` writes each pick as a story at its yes, with a dated note under each decision it changes and what it leaves open for its task's design. A strong pick goes before the first planned story it can, so the next sprint takes it first. Only a pick that changes the project's direction goes to `decide-direction`, or to `write-architecture` for the stack and the modules, and new sprint is the next step.
- `decide-direction` writes its change through the plan itself: the stories, the roadmap, the overview and the modules' rows, then the sync. It names `write-concept` only to cut the MVP again, and `write-architecture` only for a new stack or redrawn modules.
- `write-concept` and `write-architecture` take a change to a decision's detail in the same run, with a dated note under it, and stop only on a change of the project's direction. `write-concept` also writes a new MVP story's id into its module's row in the architecture.

## [1.3.0] - 2026-12-03

### Added

- Research searches and reads pages through Exa, a hosted search service that comes with Gradatim in its free form, with no key or setup, on all five hosts. Exa gets the topics' words and the pages' addresses, nothing about you, and may use the queries to train its models: research says so once a run, with how to turn it off. Past Exa's free limit or an error, it goes on with Firecrawl where you added it, then with your host's web search, and says so. [The install guide](docs/guides/install.md#exa) gives each host's way to turn Exa off.
- `record-demo` asks where a demo's data comes from before it records, when a page the demo is about would show none: seed data, another address that holds data, or the pages as they are.

### Changed

- A demo explains itself while it plays: captions near the top of the video say what the viewer sees and why, after each beat's card and at each action that matters. Each caption stays long enough to read, and steps aside while the cursor works under it. A beat's card now shows its title alone; a walkthrough written before still records, with its card's line as the beat's first caption.

### Fixed

- Research no longer reads GitHub through your signed-in GitHub CLI: it reads GitHub's public pages by search and fetch, as any site's.
- `draft-pr`'s last message names a demo's video by its walkthrough's name on any machine, a clone included, and says that a draft for a task that isn't closed is merged after the task's close.
- After Gradatim starts from a project in progress, the documents' check no longer reports your project's own decision ids, such as D2, as stale: an id below the first of Gradatim's decisions is your project's own.

## [1.2.0] - 2026-12-02

### Changed

- `design-task` opens with a short brief: the facts behind the task's decisions, the questions ahead and the calls it made for you. Each option says what it changes and what it costs.
- `design-task` offers the design in a few short parts, one a message, before it writes any file. Say yes for the next part, "write it" to approve the rest, or what to change. At your yes to the last part, the design is written, checked and marked.
- A design you stop midway is kept as a draft that names the parts you approved, and the next run shows only the open ones.
- The pages Gradatim makes, the overview, a pull request's explainer and a review report, read as short briefings: a bar at the top with a link to each section, a note beside each section's number, and a picture where it says more than a paragraph: what a user does as a flow, the parts a pull request changes as lanes, and a review's items in one strip, each as wide as its size.
- A page loads its fonts, Spectral and IBM Plex, from Google Fonts where it is opened online, and reads in your system's fonts offline. Nothing else comes from the network, and no page runs a script.

## [1.1.1] - 2026-12-01

### Added

- On Claude Code, `init-project` asks whether to keep Gradatim up to date, where you installed it from its marketplace and haven't chosen yet. At your yes it turns on Claude Code's auto-update for Gradatim's marketplace alone, the switch under Marketplaces in `/plugin`, where you can turn it off again. Claude Code then installs each new version in the background. Its desktop app turns that updater off in its own sessions, so there a new version arrives through a session started in a terminal.

## [1.1.0] - 2026-12-01

### Added

- When research proposed the topics, its summary ends with the model's own read of your idea, from the whole research: go, no-go or go if, with the findings behind it and what would change it. It binds nothing, picks no option, and no file holds it.
- In a repository that Gradatim didn't set up, `draft-pr` runs when you call it by its name: it reads only git, GitHub and your rules, opens the draft, and writes nothing there. A plain ask for a pull request there stays your host's own.

### Changed

- Every research report, comparison and report on your code opens with a TL;DR of three to five short bullets, each ending with the findings it rests on, and research's summary shows each report's TL;DR. Reports your research index already lists keep their Summary.
- A step does its work in your session unless a fresh context serves it better. `build-task` builds a task's steps here or in subagents, as the task calls for, and says which, and why, in one line.
- The sync that carries a change down your documents runs in your session, after decide, architecture, a task's design, build and close, and a sprint's close.
- `draft-pr` opens a draft for any two branches you name, whatever the sprint's state, and for a task that isn't closed yet, which its description notes under "Risks". It writes the sprint's row, with its agreement, only for a closed task of the open sprint; anywhere else it writes nothing in your project, and its last message asks you to say what to change.
- `write-architecture` asks you to choose a `Light` (recommended) or `Strict` testing bar when existing code does not already settle it, and `design-task`, `build-task` and `close-task` follow it (with any testing rule in `AGENTS.md` winning). Under `light`, `build-task` writes tests first only for logic that can break unseen (calculations, edge-case rules, money, kept data, security and shared seams, or a small zero-dependency check script where no test runner exists) and shows UI layout, copy, wiring and configuration in a live browser or by numbered steps with no new browser tests or kept screenshots; `close-task`'s reviewer judges coverage against that bar.
- `new-sprint` adds a task to the open sprint in one step, with one agreement. Where no story of your plan holds the work, it writes the story with the task, in the MVP or the phase, the roadmap, its module's stories and the overview. A task that goes against a decision or the plan's order is added in the same run, with a dated note under the decision and the sync that brings your documents in line. Only a change of your project's direction goes to `decide-direction`, or to `write-architecture` for the stack and the modules.

## [1.0.2] - 2026-11-28

### Changed

- Where a rule of yours bars git writes, `build-task` and `close-task` give their commands on the branch they would use themselves, such as the task's own branch from your development cycle, with `git switch -c` first where the branch is new.
- `close-task` names `draft-pr` next wherever your development cycle's Pull requests line opens a pull request for each task, under such a rule too.
- `new-sprint` lists the tasks that only its larger scope adds above the options, so that each option stays on one line.

## [1.0.1] - 2026-11-26

### Added

- An icon, for the plugin directories and hosts that show one.

### Changed

- On Claude Code, Gradatim's description now says it is a Claude Code plugin, and its marketplace's description names Gradatim.

## [1.0.0] - 2026-11-26

The first public release.

### Added

- Fourteen skills, one for each step of the cycle: `init-project`, `research-topics`, `decide-direction`, `write-concept`, `write-architecture`, `new-sprint`, `design-task`, `build-task`, `close-task`, `draft-pr`, `close-sprint`, `ship-release`, `review-project` and `record-demo`. Beside them, `method` tells where a project stands and which step comes next, and `hello` checks an install. Architecture writes its documents from the stack and structure you choose and designs nothing on its own: it asks you about a choice that is hard to undo. A demo records the feature you ask for, or the whole UI.
- The method every skill shares: the cycle and its loops; the map of the documents a project gets, each with the one step that creates it; the contract every step keeps, which drafts first, waits for your agreement before anything is final, and ends by naming the next step; and the sync, which carries a change down the documents it touches.
- Checks that need only Node 20 or later, with no install: a project's links, ids, statuses and seals; its plan, architecture, sprints, designs and release record; a research report's quotes; and a demo's walkthrough.
- HTML artifacts: a project's overview, a large pull request's explainer and a review's ranked report, each a standalone page. Where your host can publish and your rules allow it, a page is published on claude.ai.
- A project that already has code: its code is read once into a cited report, Gradatim's documents go to `docs/gradatim/` where your files already hold its paths, and a quick start reaches the first task's design with one agreement.
- Five hosts: Claude Code, Codex, GitHub Copilot, OpenCode and Cursor. On Claude Code, Codex and Copilot, Gradatim installs from its own marketplace as `gradatim@gradus`.
- On Claude Code, a subagent runs on the model its job's kind calls for. Your own rule on a subagent's model wins.
- A guide for each skill in `docs/guides/`, with the install guide and a worked example. The README shows the cycle as a text chart that names each step's command, and its table gives an example call for each skill.

## [0.1.0] - 2026-10-28

A private development version.
