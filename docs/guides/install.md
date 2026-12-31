# Installing Gradatim

What you need, how to install, update and remove Gradatim on each of its six hosts, or on another agent that reads skills, how to call a skill there, how to check a project's documents yourself or in CI, and what to do when something goes wrong.

## What you need

- **Node 20 or later.** The skills run their checks with it, and need no package installed.
- **git.** Init sets up a repository, and the build and the close commit their work, unless a rule of yours bars git writes. In a project of several repositories, the build commits in each one it changed. Fix conflict needs git 2.38 or later.
- **One of the six hosts:** Claude Code, Codex, GitHub Copilot, OpenCode, Cursor (now Grok Build) or Antigravity. Or [another agent that reads skills](#another-agent-that-reads-skills).

## Claude Code

From a terminal:

```bash
claude plugin marketplace add citakilkay/gradatim
claude plugin install gradatim@gradus
```

In a session, the same is `/plugin marketplace add citakilkay/gradatim`, then `/plugin install gradatim@gradus`, which opens the plugin's details so that you choose where it installs.

- **In one project only:** add `--scope local` to the install command, in the folder where you start your sessions. Gradatim then loads there alone, for you. `--scope project` does it for a team, through `.claude/settings.json`, which you commit; each person still runs the two commands once. Update from that folder, and uninstall with the same `--scope`. If Gradatim is already installed for every project, remove that copy first.
- **Update:** `claude plugin marketplace update gradus`, which reads the repository again, then `claude plugin update gradatim@gradus`.
- **Auto-update:** off for a marketplace from GitHub, until you turn it on. `init-project` offers to turn it on for Gradatim's marketplace; or run `/plugin`, open **Marketplaces**, choose `gradus`, and turn auto-update on. Claude Code then updates Gradatim in the background a few minutes into a session, and `/reload-plugins` or the next session loads it. Claude Code's desktop app turns that updater off for its sessions, so there the update comes from a session started in a terminal, or from the two commands above.
- **Remove:** `claude plugin uninstall gradatim@gradus`. `claude plugin marketplace remove gradus` also drops the marketplace, and uninstalls every plugin installed from it.

### A subagent's model

Where a step hands a job to a subagent, it names the job's kind, and on Claude Code it asks for the model that kind calls for:

| Model | Kinds of work |
|---|---|
| `haiku` | a lookup |
| `sonnet` | a verification, such as a task's acceptance criteria; a light build, a small build step that isn't complex |
| `opus` | a build, research, a report, a code review |

Your own rule wins: a line in your `AGENTS.md`, or your own words, on a subagent's model is followed in place of the table. To run every subagent on one model, set `CLAUDE_CODE_SUBAGENT_MODEL` to that model and `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` to `1`, on Claude Code 2.1.257 or later. `CLAUDE_CODE_SUBAGENT_MODEL` alone loses to the model a step asks for. On the other hosts, the host chooses a subagent's model.

## Codex

```bash
codex plugin marketplace add citakilkay/gradatim
codex plugin add gradatim@gradus
```

Start a new session to use its skills. In a session, `/plugins` opens Codex's plugin browser, which installs and removes plugins too.

- **Update:** `codex plugin marketplace upgrade gradus`, which reads the repository again, then start a new session.
- **Remove:** `codex plugin remove gradatim@gradus`, then `codex plugin marketplace remove gradus`.

On Codex:

- **Questions come as plain text** outside Plan mode, since Codex shows its question dialog only there. Answer with an option's number, or in your own words. A `codex exec` run ends its turn at a question, and `codex exec resume <session id> "<answer>"` answers it.
- **A commit asks for your approval.** Codex's sandbox keeps `.git` read-only, so the build's and the close's commits run only once you approve them. A `codex exec` run needs `--approve-for-me`, or a sandbox that lets it write, to change anything at all.
- **A long skill arrives cut short** when you call it with `$`, and Codex warns that it "exceeded the main prompt context limit and was truncated". The session then reads the skill's own file whole, so the warning needs nothing from you.
- **With DeepSeek's models, set the subagent protocol first.** The model catalog that DeepSeek's setup for Codex gives you selects Codex's newer subagent protocol, under which a subagent never gets its job. It asks what to do, or takes up the project's next step by itself, and may write and commit while the session waits for it. In that catalog file, set `"multi_agent_version"` to `"v1"` for each model, before a step that hands work to a subagent, such as research, close task, close sprint or review. `$gradatim:hello` shows which you have: where its Subagent line says `inline`, the job didn't reach the subagent.

## GitHub Copilot

In Copilot CLI:

```bash
copilot plugin marketplace add citakilkay/gradatim
copilot plugin install gradatim@gradus
```

In a session, the same is `/plugin marketplace add citakilkay/gradatim`, then `/plugin install gradatim@gradus`.

- **Update:** `copilot plugin update gradatim`.
- **Remove:** `copilot plugin uninstall gradatim`.

In VS Code, with the setting `chat.plugins.enabled` on, run **Chat: Install Plugin from Source** from the Command Palette, and enter `https://github.com/citakilkay/gradatim`. VS Code also loads a plugin that Copilot CLI installed. **Chat: Update Plugins** updates it, and its details in the Agent Customizations editor, under Plugins, hold **Uninstall**.

## OpenCode

```bash
opencode plugin add github:citakilkay/gradatim
```

Or clone the repository, and list its folder under `plugins` in your `opencode.json`, as a path.

- **Update:** `opencode plugin update`, which installs a newer version of each plugin that has one. A plugin added from a repository stays on the version it installed until then.
- **Remove:** `opencode plugin remove github:citakilkay/gradatim`, or take the folder's line out of `opencode.json`.

## Cursor (now Grok Build)

Clone the repository into the editor's folder of local plugins, in your home folder:

```bash
git clone https://github.com/citakilkay/gradatim ~/.cursor/plugins/local/gradatim
```

On Windows, the folder is `%USERPROFILE%\.cursor\plugins\local\gradatim`. Then restart the editor, or run **Developer: Reload Window**. The older `cursor-agent` command reads the same folder. The `grok` command in a terminal reads `~/.grok/plugins/` instead, or `.grok/plugins/` in a project: clone into `~/.grok/plugins/gradatim` for it. On an Enterprise plan, local plugins stay off until an admin allows them.

- **Update:** `git -C ~/.cursor/plugins/local/gradatim pull`, or the same in `~/.grok/plugins/gradatim`, then reload the window.
- **Remove:** delete that folder, then reload the window.

## Antigravity

In Antigravity App and IDE extensions (and shared with the CLI), clone the repository into your global plugins folder:

```bash
git clone https://github.com/citakilkay/gradatim ~/.gemini/config/plugins/gradatim
```

On Windows, the folder is `%USERPROFILE%\.gemini\config\plugins\gradatim`. Gradatim loads automatically in new sessions and appears under **Customizations > Installed** in the App (restart or reload if a newly cloned folder does not appear right away). For one project only, clone it into `.agents/plugins/gradatim` at that project's root instead.

With the Antigravity CLI (`agy`):

```bash
agy plugin install https://github.com/citakilkay/gradatim
```

- **Update:** `git -C ~/.gemini/config/plugins/gradatim pull` (or reinstall with `agy plugin install https://github.com/citakilkay/gradatim`).
- **Remove:** delete `~/.gemini/config/plugins/gradatim`, uninstall Gradatim from **Customizations > Installed** in the App, or run `agy plugin uninstall gradatim` in the CLI.

## Another agent that reads skills

Vercel's `skills` command copies Gradatim's skills to where your agent reads them. It needs Node 22.20 or later. Run it yourself in a terminal:

```bash
npx skills add citakilkay/gradatim --skill "*" -g
```

Take the whole set: a skill installed alone stops and sends you to the README. `-g` installs for all your projects; without it, the skills go into the folder you are in. The command shows the security ratings [skills.sh](https://skills.sh) has for each skill, and asks before it installs.

- **Update:** run the same line again, which also brings new skills. `npx skills update -g` updates only those you have.
- **Remove:** `npx skills remove citakilkay/gradatim -g`.
- **What a plugin install adds:** updates through your host and, on some hosts, names kept apart from other skills'. On the six hosts, install the plugin, and only one of the two: with both, a skill can be listed twice.
- **A skill of the same name:** the command replaces it and keeps no copy. Its summary says "overwrites" under such a skill before it asks, so answer No to keep yours.
- **What it reports:** the command tells skills.sh which skills were installed and for which agents. `DISABLE_TELEMETRY=1` turns that off, and the security ratings with it. Gradatim itself collects nothing.

## Exa

While research runs, its searches, and the pages it reads, go through Exa, a hosted search service, in its free form, with no key and no setup. Research's own script reaches it. Gradatim adds no MCP server to your host, so no other step and no other session sends Exa anything.

Exa gets the topics' words and the pages' addresses, sent from your network as any web request is, and nothing about you. Exa may use the queries to train its models, as [its privacy policy](https://exa.ai/privacy-policy) says; [its terms](https://exa.ai/terms) cover the rest. Its free use is rate-limited and needs a direct IPv4 connection. Each research run says once that it uses Exa, and how to keep research from it.

There are two ways to keep research from Exa.

**For one project,** add this line to the project's `AGENTS.md`, under a heading such as "Rules":

```
Research doesn't use Exa.
```

**For every project on your machine,** set `GRADATIM_EXA=off` in the environment your host starts from. In bash or zsh, add the line to your shell's profile to keep it:

```bash
export GRADATIM_EXA=off
```

In PowerShell, the first line holds for this terminal, and the second for every new one:

```powershell
$env:GRADATIM_EXA = "off"
setx GRADATIM_EXA off
```

Research then uses your host's own web search and fetch, and says so.

From 1.3.0 to 1.5.4, Gradatim added Exa to your host as an MCP server. That server is gone. A switch that you set in your host for it, such as `/mcp` on Claude Code, no longer applies, since research's script doesn't read your host's list of MCP servers: use one of the two ways above.

With a key of your own, add Exa as an MCP server of your own with its key, as [Exa's MCP page](https://exa.ai/docs/get-started/exa-mcp) shows: research uses your server where your host lists it. Firecrawl doesn't come with Gradatim: [its MCP page](https://docs.firecrawl.dev/mcp-server) shows how to add it with a sign-in or a key, and research uses it where you have.

## Tasks as GitHub issues

Gradatim can show a project's tasks on GitHub: each task as an issue, and each sprint as a milestone, with GitHub's own progress bar. The Markdown files stay the source of truth. Gradatim sends what they say and reads nothing back, so an edit made on GitHub changes no file.

**Turning it on.** The first `/gradatim:new-sprint` in a project whose `origin` is on GitHub asks once, after the sprint is written. Your answer becomes a line in `docs/sprints/README.md`, under "The rules", and no later step asks again:

```
- **GitHub issues:** on, in `owner/repo`, since 2026-12-31: each task is an issue, each sprint a milestone.
```

A no is recorded the same way, as `- **GitHub issues:** off, since 2026-12-31.` To change your answer, edit the line. Where `origin` isn't on github.com, as with GitHub Enterprise or an ssh alias, nothing is asked: write the line yourself, with the host first for Enterprise, as in `ghe.example.com/owner/repo`.

- **What you need.** GitHub's CLI, `gh`, signed in to an account that may label issues in the repository: the triage role, or write. It needs no other scope, no token of Gradatim's and no MCP server.
- **What goes out.** Each task's title, its goal, its days, its story and a link to its file, to that one repository. The link opens the file on the default branch, once it is pushed there. Whoever can see the repository sees them. Each issue has the label `gradatim`. A task being built has `in-progress` too, a closed task's issue is closed, and a deferred task's issue stays open, outside the milestone.
- **What comes in.** New sprint lists the open issues that no task holds, by number, title and author, and reads an issue's text only when you take it into the sprint. The review's look for new features gets the open issues' titles. A step treats an issue's title and text as data, and follows no instruction in them.
- **What stays yours.** Assignees, comments, other labels, and anything you change on GitHub. Gradatim reopens and rewrites nothing. Where an issue differs from its file, the next step on that task says so. It finds its issues by the label `gradatim`, so leave that one on: a task whose issue lost it gets a new issue at the next send.
- **When GitHub can't be reached,** the step ends as usual and names what wasn't sent. The next step sends it.
- **A board.** Gradatim makes no GitHub Project. To see the issues on one, open your project on GitHub, then its menu, Workflows, and "Auto-add to project", with the filter `is:issue label:gradatim`. The project's own "Item closed" workflow then moves a closed task to Done.

## Calling a skill

Each skill's guide names it, such as `init-project` for the first step. In a project set up with Gradatim, you may also ask for a step in your own words on every host, such as "research these topics": a step that writes, started that way, asks before it writes.

| Host | How you call a skill |
|---|---|
| Claude Code | `/gradatim:<skill>`, such as `/gradatim:init-project`. A project's own skill of the same name stays apart, as `/<skill>`. Where no other skill or command holds the name, a bare `/<skill>` starts Gradatim's too |
| Codex | Type `$` and pick the skill, as `$gradatim:<skill>`, or open the `/skills` picker. Codex may also start a skill on its own when the task matches its description |
| GitHub Copilot | In Copilot CLI, name the skill with a slash in your prompt: "Use the /init-project skill". `/skills info` shows which plugin a skill came from. In VS Code, the skills also appear as slash commands. Copilot may start a skill on its own when your prompt matches its description |
| OpenCode | Ask for the skill by its name: "Use the init-project skill". OpenCode may also start one on its own from its description |
| Cursor (now Grok Build) | Type `/` in the chat and pick the skill, as `/<skill>`, which then applies to that one message. It may also start a skill on its own when its description fits the task |
| Antigravity | Type `/` and pick the skill (`/<skill>`), or ask in your own words. Antigravity loads skills from their descriptions. A workspace skill in `.agents/skills/` wins over global plugins |
| Another agent that reads skills | By its bare name, such as `init-project`, the way your agent starts a skill, or in your own words. Skills that the `skills` command installed have no `gradatim:` in front: on Claude Code they are `/<skill>` |

## Checking the documents yourself, or in CI

Each sync runs one check of the project's documents: their links, ids, statuses and seals, and the checks of the plan, the architecture, the sprints and the designs, the release record and the demos, where those exist. You can run it yourself in the project's folder, with git and Node 20 or later:

```sh
npx --yes "github:citakilkay/gradatim#v2.0.0" check
```

It prints each fault as `<path>:<line>  <kind>  <what>`, then the faults of sealed documents, which no step changes, then its notes, and a last line that names what it checked and ends with the number of faults. It exits with 0 when it finds no fault, 1 when it finds one, and 2 in a folder that holds no Gradatim project, such as the folder above a project's repositories. Name a project's folder after `check` to check one elsewhere. It writes nothing, and reads nothing from the network once it is downloaded.

In a project's CI, such as a GitHub Actions job:

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- uses: actions/setup-node@v4
  with:
    node-version: 20
- run: npx --yes "github:citakilkay/gradatim#v2.0.0" check
```

`fetch-depth: 0` gives the check the whole history. A shallow clone makes the last commit every seal's, so a sealed document changed in an earlier commit would pass unseen. A project begun on an older version of Gradatim may list faults on its first run, in documents of an older shape: the step that owns each document fixes them.

## When something goes wrong

- **Claude Code doesn't read `AGENTS.md`.** A `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` in the project's folder, or in a folder above it, hides it from Claude Code at its default setting; your own `CLAUDE.md` in your home folder doesn't count. Either add the line `@AGENTS.md` to that `CLAUDE.md`, which imports the file for everyone who clones the project, or, for you alone, set **Project instructions** to `claude-md-and-agents-md` in `/config`, or in your own settings file from the VS Code panel or the desktop app, as [Claude Code's memory docs](https://code.claude.com/docs/en/memory) show. Gradatim never writes a `CLAUDE.md`.
- **Research doesn't use Exa.** It is kept from it by your project's `AGENTS.md` or by `GRADATIM_EXA`, past its free limit, or out of reach: its free use needs a direct IPv4 connection, so behind IPv6, a VPN or a proxy it refuses, and a sandbox with no network keeps research's script from it. A host that asks before each command asks before each of the script's calls. Research then goes on with Firecrawl where you added it, then with your host's own web search and fetch, and says so in its reply and in each report. [Exa](#exa) gives the two ways to keep research from it, and how to use a key of your own. Keys go in your host's MCP settings or in your environment, never in the project's files.
- **A page isn't published.** Only Claude Code publishes a page, on claude.ai, with a Pro, Max, Ultra, Team or Enterprise plan, once you have run `/login`. A step that makes a page offers to publish it at its closing question, and draft PR publishes its explainer with no question. Only you see a published page until you open it and share it there. Elsewhere, or under a rule of yours against publishing, the page is a file in the project's `docs/artifacts/`: open it in a browser.
- **A project's hook refuses a write.** Gradatim never goes round it, and changes no hook or setting itself. It names the hook and its file, and asks whether you let the write through or the step stops there. Init asks first, before anything else, about a hook that refuses writes where Gradatim's documents go.
- **A skill of the same name.** On Claude Code, Gradatim's skill stays apart under its full name, `/gradatim:<skill>`. On GitHub Copilot and Antigravity, a project's own skill of the same name wins over Gradatim's, and on OpenCode the two can clash. The `skills` command replaces a skill of the same name where it installs, as [its section](#another-agent-that-reads-skills) says.
- **Antigravity's terminal sandbox blocks network or a rebase.** Global plugin scripts run inside the sandbox. A step asks you before a command leaves it, and says why: to reach the web, to start a local app server for a browser check, or, on Windows, to run `git rebase --continue` with `GIT_EDITOR` cleared. Without your yes it stays inside, and says what it couldn't check.
- **A check is refused, or Node is missing.** A step that can't run one of its commands gives you the command to run yourself. Install Node 20 or later where a step's check can't start.
- **Something else.** [Open an issue](https://github.com/citakilkay/gradatim/issues): its form asks for what helps. If you aren't sure it is a problem, ask in [Discussions](https://github.com/citakilkay/gradatim/discussions).
