# Cursor (now Grok Build)

*The map from each capability in [capabilities.md](capabilities.md) to the tools of Cursor, which its docs, now at docs.grok.com, call Grok Build: the editor, and the `grok` command in a terminal. Checked on 2026-10-28, from Cursor's docs and changelog; MCP servers on 2026-12-02, and skills, subagents and a run with nobody to answer on 2026-12-17, from Grok Build's docs. From the docs alone: not tried.*

| Capability | Tool | Notes |
|---|---|---|
| Ask the user | Ask questions | The agent keeps working while it waits, so do nothing that depends on the choice until the answer comes |
| Hand work to a subagent | The Task tool: the built-in Explore and Browser, `general-purpose` in a terminal, or custom ones | Two levels deep: a subagent that another subagent started can't start its own |
| Search the web | Web | |
| Fetch a page | None found in the editor | Fetch it with a command, or ask the user for the text |
| Research tools | Gradatim's Exa, and the MCP servers the user added | |
| Drive a browser | Browser | Built in, in a pane of the editor |
| Run a command | Run shell commands | In a sandbox where possible; the user's Run Mode decides what asks first |
| Show an artifact | The Browser pane | Canvases show Cursor's own components, not any HTML file: open the file in the Browser pane, or give its path |
| Keep a todo list | To-dos | |
| Start another Gradatim skill | None | Read `../<skill>/SKILL.md`. A plugin's skills go by their own names, as `/<skill>` |

## Calling Gradatim's skills

The user types `/` in the chat and picks the skill, as `/<skill>`, which then applies to that one message. The host may also start a skill on its own when its description fits the task.

## The instruction file

The host reads `AGENTS.md` at the root and in subfolders, where the closer file wins, together with its own rules in `.cursor/rules/`, which must be `.mdc` files. Nothing needs to be added.

## MCP servers

Gradatim's `mcp.json` declares Exa, which comes with the plugin. The host asks the user before it uses an MCP tool, unless the user changed that, and **Customize** switches each server on and off. To add a server: `.cursor/mcp.json` in the project, or the same file in the user's home folder.

## When nobody can answer

From the docs: a `grok -p` run has nobody to answer, and the docs don't say what a question does there. Ask in plain text and end the reply.
