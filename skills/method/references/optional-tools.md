# Outside tools

*Services and tools from outside Gradatim that make some steps better. Gradatim declares one, Exa, where a host takes a plugin's MCP servers; the user adds the others. Each step works without them, as [capabilities.md](capabilities.md) says. Checked on 2026-12-02, at each tool's own page.*

| Tool | What it adds | What it gets, and its limits | Used for |
|---|---|---|---|
| Exa | Web search by meaning that returns the pages' content, and reading of known pages | Comes with Gradatim, with no key and no setup. It gets a search's words and a page's address, sent from the user's network as any web request is. Free use is rate-limited, and needs a direct IPv4 connection. Exa may use the queries to train its models | Research |
| Firecrawl | Search, scrape and parse pages as clean text, PDFs too, including pages that block a plain fetch | The user adds it, with a sign-in or a key: its keyless form refused every call on 2026-12-02. It gets a search's words and a page's address, and keeps no page past the request. Its hosted parse uploads a local file, so research never sends it one | Research |
| Playwright MCP | A real browser that the agent drives through the page's structure: open, click, type, fill forms and take screenshots | The user adds it. Node.js 18 or later, no key and no cost | Checking a UI when a task is built or closed, and looking at the whole UI in a review. A demo records with the project's own Playwright, since a video the agent drives keeps its pauses |

## Exa

Gradatim declares Exa's hosted server, `https://mcp.exa.ai/mcp`, in its keyless form, so research uses it with no setup. Research's first reply that uses it says what goes to it and how to turn it off, which the host's map gives under "MCP servers". With a key of their own, the user adds Exa as a server of their own with its key, and turns Gradatim's off. [Exa's MCP page](https://exa.ai/docs/get-started/exa-mcp) and [its privacy policy](https://exa.ai/privacy-policy).

## Setting one up

Each tool's own page gives its setup for each host, and the host's map says where its MCP servers go.

- **Firecrawl:** [its MCP page](https://docs.firecrawl.dev/mcp-server). It is hosted at `https://mcp.firecrawl.dev/v2/mcp-oauth`, with a sign-in, or at `https://mcp.firecrawl.dev/v2/mcp`, with a key. Its tools load whole into every session on some hosts, so a user may keep it for the projects that need it.
- **Playwright MCP:** [its README](https://github.com/microsoft/playwright-mcp). It runs on the user's machine as `npx @playwright/mcp@latest`.

Keys go in the host's MCP settings or in the environment, never in the project's files. A skill offers the setup, and runs it only if the user says yes.

## How a skill tells that one is there

Its tools are in the tool list, named after it. Firecrawl's names hold `firecrawl`, Exa's end in `_exa`, and Playwright MCP's start with `browser_`, after any prefix the host adds. On some hosts an MCP server's tools are listed by name only until they are loaded, or sit behind a tool that runs code; the map says how to reach them.
