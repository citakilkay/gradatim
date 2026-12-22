# Antigravity

*The map from each capability in [capabilities.md](capabilities.md) to Google Antigravity's tools: the App, the CLI `agy` and IDE extensions. Checked on 2026-12-14: Antigravity App (2.0) live here; CLI and IDE extensions from antigravity.google/docs.*

| Capability | Tool | Notes |
|---|---|---|
| Ask the user | `ask_question` | One or more questions per call, options unnumbered with recommended first; the tool adds Other. Unavailable in subagents and headless CLI runs |
| Hand work to a subagent | `invoke_subagent` | Use type self for jobs that write files or run commands (research reports, builds), and research or self for read-only lookups and reviews; runs asynchronously, wait for its reply. Continue a subagent by id with `send_message`. Leave model unset or inherit so subagents keep the session's model |
| Search the web | `search_web` | Built-in web search with summary and URL citations |
| Fetch a page | `read_url_content` where listed (CLI and SDK); none in the App | In the App, fetch with a command outside the sandbox, or ask the user to paste |
| Research tools | Exa through research's own script, and the MCP servers the user added | In the App the script runs outside the sandbox, as the quote check does. A server's tools are lazy-loaded by default: read the tool's schema from the MCP folder named in the system prompt, then invoke it with `call_mcp_tool` |
| Drive a browser | The built-in browser subagent (`invoke_subagent`, type browser, on flash), or an MCP server such as Chrome DevTools MCP or Playwright MCP | Clean built-in webview in the App and CLI; IDE extensions run /browser against the user's local Chrome (use an MCP browser server for a clean browser there). On Windows in the App, start a local app server as a daemon outside the sandbox (see Run a command) so the browser subagent can reach it, then stop it with `manage_task` |
| Run a command | `run_command` | Sandboxed by default in the App and IDE (no network, no writes outside the workspace; global plugin scripts still run inside the sandbox). Ask to bypass the sandbox only for network (such as research's script for Exa and its quote checks) or a local server reachable across commands. On Windows in the App, a finite command ends detached child processes on exit even outside the sandbox, so app.mjs start won't stay up: start the app directly as a daemon outside the sandbox and stop it with `manage_task`. CLI sandbox is off by default. Antigravity sets GIT_EDITOR=false, overriding git -c core.editor=true: clear GIT_EDITOR and bypass the sandbox on Windows before git rebase --continue |
| Show an artifact | None for publishing | Give the HTML file's path as a clickable file link and say to open it in a browser; don't replace project artifact files with inline widgets or session artifacts |
| Keep a todo list | `update_steps`, with `update_focus` for status summaries | Live checklist of 3 to 12 steps for multi-step runs |
| Start another Gradatim skill | None | Read `../<skill>/SKILL.md` and follow it. Antigravity has no skill tool, and plugin skills share bare names with workspace skills |

## Calling Gradatim's skills

Type `/` and pick the skill (`/<skill>`), or ask in plain words. Antigravity loads skills progressively from their descriptions. Plugin skills expose bare names (`hello`, `init-project` and so on). A workspace skill in `.agents/skills/` wins over global plugins.

## The instruction file

Antigravity reads `AGENTS.md` and `GEMINI.md` walking up from the working folder to the repository root (24,000-byte cap per file, 20,000-token aggregate rules budget). `CLAUDE.md` does not hide `AGENTS.md`. Nothing needs to be added.

## Hooks, settings and a project's skills

Project customizations live in `.agents/` (also `.agent/`, `_agents/` or `_agent/`): `hooks.json`, `rules/`, `skills/` and `plugins/`. Global config lives in `~/.gemini/config/`, and CLI settings in `~/.gemini/antigravity-cli/settings.json`. `PreToolUse` hooks block via a `"deny"` decision with a reason. Gradatim changes none of them.

## MCP servers

Gradatim declares none. Add your own servers in `~/.gemini/config/mcp_config.json` or `.agents/mcp_config.json` (`url` or `serverUrl` for Streamable HTTP; legacy SSE is unsupported).

## Surfaces

- **Antigravity App:** desktop app; global config in `~/.gemini/config/`; built-in `browser` subagent; no `read_url_content`; sandbox on by default.
- **Antigravity CLI (`agy`):** terminal agent; settings in `~/.gemini/antigravity-cli/settings.json`; plugins in `~/.gemini/config/plugins/` (and CLI installs in `~/.gemini/antigravity-cli/plugins/`); built-in `browser` subagent and `read_url_content`; sandbox off by default (`--sandbox`).
- **IDE extensions:** global config in `~/.gemini/config/`; `/browser` drives local Chrome (144+) via Chrome DevTools MCP instead of a built-in clean webview (use Playwright MCP for an isolated browser); sandbox on by default.

## When nobody can answer

Headless CLI runs (`agy -p`) do not offer `ask_question`. Ask in plain text and end the reply; the user continues with `agy -c`.
