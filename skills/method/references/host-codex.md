# Codex

*The map from each capability in [capabilities.md](capabilities.md) to Codex's tools. Checked on 2026-12-17: Codex CLI 0.178.0 on Windows, tried here in `codex exec` runs with DeepSeek Flash, from hello to a sprint's close. The desktop app, the IDE extension and web search are from Codex's docs, as FND-1's research found them on 2026-10-28.*

| Capability | Tool | Notes |
|---|---|---|
| Ask the user | `request_user_input` | Only in Plan mode: 1 to 3 questions, each with 2 to 3 options. Outside Plan mode, ask in plain text |
| Hand work to a subagent | `spawn_agent`, then the wait tool beside it | The user's settings cap how many run at once. See "A subagent's job" |
| Search the web | `web_search` | From the docs: cached results by default, live ones with `--search`. Among DeepSeek's models only `deepseek-v4-pro` has it, at search prices |
| Fetch a page | None | Use a research tool's fetch, or ask the user for the text |
| Research tools | Gradatim's Exa, and the MCP servers the user added | |
| Drive a browser | The desktop app's browser | Not in Codex CLI or the IDE extension: there, the project's own Playwright through the shell, or an MCP server such as Playwright MCP |
| Run a command | The shell, in a sandbox | It writes only in the workspace, and `.git` is read-only there: a git write needs the command's approval |
| Show an artifact | The desktop app's HTML preview | The CLI has no preview: give the file's path |
| Keep a todo list | `update_plan` | Per the source. Where it isn't listed, as with DeepSeek's models, keep the list in your reply |
| Start another Gradatim skill | None | Read `../<skill>/SKILL.md`. Codex lists the skills as `gradatim:<skill>` |

## Calling Gradatim's skills

The user types `$` and picks the skill, as `$gradatim:<skill>`, or opens the `/skills` picker. Codex may also start a skill on its own when the task matches the skill's description.

## A subagent's job

With DeepSeek's models under Codex's newer subagent protocol, which their model catalog selects, a subagent's job never reaches it: it asks what to do, or takes up the project's next step by itself. When a subagent's reply shows that it got no job, start no other: do the job here, and say so once.

## The instruction file

Codex reads `AGENTS.md`: first the one in the user's Codex folder, then each from the repository's root down to the working folder, and none above the repository. An `AGENTS.override.md` in a folder takes the place of its `AGENTS.md`. All of them together are capped at 32 KiB, so keep `AGENTS.md` short and point to other files. Nothing needs to be added.

## MCP servers

Gradatim's `mcp.json` declares Exa, which comes with the plugin and needs no setup or sign-in. To turn it off, set `enabled = false` under `[plugins."gradatim@gradus".mcp_servers.exa]` in the user's `config.toml`. To add a server: `codex mcp add <name> <command> [arguments]`, or an entry under `[mcp_servers]` in `config.toml`.

## When nobody can answer

A `codex exec` run has no question tool. Ask in plain text and end the reply: the run ends there, and the user answers with `codex exec resume <session id> "<answer>"`.
