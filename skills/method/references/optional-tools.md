# Outside tools

*Services and tools from outside Gradatim that make some steps better. Research reaches one, Exa, through a script of its own, only while it runs; the user adds the others, and signs in to GitHub's CLI themselves. Each step works without them, as [capabilities.md](capabilities.md) says. Checked on 2026-12-02, at each tool's own page; Exa on 2026-12-21.*

| Tool | What it adds | What it gets, and its limits | Used for |
|---|---|---|---|
| Exa | Web search by meaning that returns the pages' content, and reading of known pages | Research reaches it through its own script, with no key and no setup, and no other step does. It gets a search's words and a page's address, sent from the user's network as any web request is. Free use is rate-limited, and needs a direct IPv4 connection. Exa may use the queries to train its models | Research |
| Firecrawl | Search, scrape and parse pages as clean text, PDFs too, including pages that block a plain fetch | The user adds it, with a sign-in or a key: its keyless form refused every call on 2026-12-02. It gets a search's words and a page's address, and keeps no page past the request. Its hosted parse uploads a local file, so research never sends it one | Research |
| Playwright MCP | A real browser that the agent drives through the page's structure: open, click, type, fill forms and take screenshots | The user adds it. Node.js 18 or later, no key and no cost | Checking a UI when a task is built or closed, and looking at the whole UI in a review. A demo records with the project's own Playwright, since a video the agent drives keeps its pauses |
| GitHub's CLI, `gh` | A draft pull request; and, where the sprint rules turn it on, each task as an issue and each sprint as a milestone | The user installs it and signs in. Issues go through a script of the method, which calls only `gh api`, for the one repository the rules name. It sends each task's title, goal, days and file link, which whoever can see the repository sees, and reads the open issues' titles, and one issue's text when the user takes it. It needs the right to label issues, and no other scope | Draft PR; new sprint, build task, close task, close sprint and the review |

## Exa

Research's own script reaches Exa's hosted service, `https://mcp.exa.ai/mcp`, in its keyless form, so research uses it with no setup, and only while it runs. Gradatim declares no MCP server, so no session lists Exa's tools, and no other step sends anything to Exa. Research says once in each run what goes to Exa and how to keep research from it:

- the line `Research doesn't use Exa.` in the project's `AGENTS.md`, for that project;
- `GRADATIM_EXA=off` in the environment, for every project on the machine.

With a key of their own, the user adds Exa as an MCP server of their own, and research uses that one. [Exa's MCP page](https://exa.ai/docs/get-started/exa-mcp) and [its privacy policy](https://exa.ai/privacy-policy).

## Setting one up

Each tool's own page gives its setup for each host, and the host's map says where its MCP servers go.

- **Firecrawl:** [its MCP page](https://docs.firecrawl.dev/mcp-server). It is hosted at `https://mcp.firecrawl.dev/v2/mcp-oauth`, with a sign-in, or at `https://mcp.firecrawl.dev/v2/mcp`, with a key. Its tools load whole into every session on some hosts, so a user may keep it for the projects that need it.
- **Playwright MCP:** [its README](https://github.com/microsoft/playwright-mcp). It runs on the user's machine as `npx @playwright/mcp@latest`.

Keys go in the host's MCP settings or in the environment, never in the project's files. A skill offers the setup, and runs it only if the user says yes.

## How a skill tells that one is there

Its tools are in the tool list, named after it. Firecrawl's names hold `firecrawl`, Exa's end in `_exa`, and Playwright MCP's start with `browser_`, after any prefix the host adds. Research's own way to Exa is in no tool list: its script says whether it is on. On some hosts an MCP server's tools are listed by name only until they are loaded, or sit behind a tool that runs code; the map says how to reach them.
