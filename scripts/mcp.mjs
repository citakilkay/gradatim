// The research server that comes with Gradatim (RES-3): Exa's hosted MCP server, free with no key, which research
// uses for its searches and page reads. It is declared once per kind of host: inline in Claude Code's manifest,
// .claude-plugin/plugin.json, as an `http` server; in mcp.json at the root, which the Agent Plugins hosts read
// (Codex, Cursor, GitHub Copilot), as a `streamable-http` server; in mcp_config.json at the root, which Antigravity
// reads, with `url` alone and no `type`; and in OpenCode's entry, as a `remote` one with OAuth off. The entry keeps
// its own copy of the address, since scripts/ doesn't ship. scripts/check.mjs holds the four to this list, and
// scripts/scenario.mjs serves the server to the scenarios that name it.
//
// Firecrawl was planned beside Exa and stays an outside tool that the user adds: from the owner's machine its
// keyless server refused every call, and its tools load whole into every Claude Code session.

export const RESEARCH_SERVERS = { exa: 'https://mcp.exa.ai/mcp' };
export const MCP_SCHEMA = 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json';

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const SCHEMA_VERSION = (kind) => new RegExp(`^https://agent-plugins\\.org/schemas/(\\d+\\.\\d+\\.\\d+)/${kind}\\.schema\\.json$`);

// What is wrong with one file's servers against the list: each server present, none other, and each holding the
// expected keys ({ type, url } where type is named, or { url } where type is null) with the list's address.
function serverProblems(servers, type, where, key) {
  if (!isObject(servers)) return [{ where, what: `${key} isn't an object of servers, so its hosts get no research server` }];
  const problems = [];
  for (const name of Object.keys(RESEARCH_SERVERS))
    if (!(name in servers)) problems.push({ where, what: `${key} lacks "${name}", the research server in scripts/mcp.mjs` });
  for (const [name, server] of Object.entries(servers)) {
    if (!(name in RESEARCH_SERVERS)) {
      problems.push({ where, what: `${key} declares "${name}", which scripts/mcp.mjs's list doesn't hold` });
      continue;
    }
    if (!isObject(server)) {
      problems.push({ where, what: `${key}.${name} isn't an object` });
      continue;
    }
    const wrong = [];
    if (type !== null && server.type !== type) wrong.push(`its type is ${JSON.stringify(server.type)}, not "${type}"`);
    if (server.url !== RESEARCH_SERVERS[name]) wrong.push(`its url is ${JSON.stringify(server.url)}, not ${RESEARCH_SERVERS[name]}`);
    const allowed = type !== null ? ['type', 'url'] : ['url'];
    const extra = Object.keys(server).filter((k) => !allowed.includes(k));
    if (extra.length > 0) wrong.push(`it has ${extra.map((k) => `"${k}"`).join(', ')} beside ${allowed.join(' and ')}`);
    if (wrong.length > 0) problems.push({ where, what: `${key}.${name}: ${wrong.join('; ')}` });
  }
  return problems;
}

// What is wrong with the declarations, each as { where, what }. claudePlugin and agentPlugin are the parsed
// manifests; agentMcp is the parsed mcp.json and antigravityMcp is the parsed mcp_config.json, each undefined where
// the file doesn't exist. A file that is null failed to load, which the check reports by itself, so its checks are
// skipped here.
export function researchServerProblems({ claudePlugin, agentPlugin, agentMcp, antigravityMcp }) {
  const problems = [];
  if (claudePlugin) {
    const where = '.claude-plugin/plugin.json';
    if (!('mcpServers' in claudePlugin)) problems.push({ where, what: `declares no mcpServers, so Claude Code gets no research server` });
    else problems.push(...serverProblems(claudePlugin.mcpServers, 'http', where, 'mcpServers'));
  }
  if (agentMcp === undefined) problems.push({ where: 'mcp.json', what: `missing, so Codex, Cursor and GitHub Copilot get no research server` });
  else if (agentMcp !== null) {
    const where = 'mcp.json';
    if (!isObject(agentMcp)) problems.push({ where, what: `isn't a JSON object` });
    else {
      for (const key of Object.keys(agentMcp))
        if (key !== '$schema' && key !== 'mcpServers') problems.push({ where, what: `key "${key}" isn't $schema or mcpServers, the only two its schema allows` });
      const version = SCHEMA_VERSION('mcp').exec(agentMcp.$schema ?? '')?.[1];
      const pluginVersion = SCHEMA_VERSION('plugin').exec(agentPlugin?.$schema ?? '')?.[1];
      if (!version) problems.push({ where, what: `$schema isn't an Agent Plugins MCP schema, such as ${MCP_SCHEMA}` });
      else if (pluginVersion && version !== pluginVersion)
        problems.push({ where, what: `$schema's version ${version} differs from plugin.json's ${pluginVersion}, which the hosts require to match` });
      problems.push(...serverProblems(agentMcp.mcpServers, 'streamable-http', where, 'mcpServers'));
    }
  }
  if (antigravityMcp === undefined) problems.push({ where: 'mcp_config.json', what: `missing, so Antigravity gets no research server` });
  else if (antigravityMcp !== null) {
    const where = 'mcp_config.json';
    if (!isObject(antigravityMcp)) problems.push({ where, what: `isn't a JSON object` });
    else {
      for (const key of Object.keys(antigravityMcp))
        if (key !== 'mcpServers') problems.push({ where, what: `key "${key}" isn't mcpServers, the only top-level key mcp_config.json allows` });
      problems.push(...serverProblems(antigravityMcp.mcpServers, null, where, 'mcpServers'));
    }
  }
  return problems;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const remote = (url) => ({ type: 'remote', url, oauth: false });

// What is wrong with OpenCode's entry, as lines. It runs against stand-ins for the host: 1.x's config hook, with no
// server and with the user's own Exa switched off; 2.x's config, which keeps a list of skills and gains no server;
// and 2.x's setup(), through an editor of the servers, with none and with the user's own Exa switched off. The
// user's own server of the same name always wins.
export async function opencodeServerProblems(entry) {
  const problems = [];
  const wanted = Object.fromEntries(Object.entries(RESEARCH_SERVERS).map(([name, url]) => [name, remote(url)]));
  try {
    const plugin = Object.entries(entry).find(([key, value]) => key !== 'default' && typeof value === 'function')?.[1];
    const hooks = plugin ? await plugin({}) : {};
    const fresh = {};
    await hooks?.config?.(fresh);
    if (!same(fresh.mcp, wanted))
      problems.push(`OpenCode 1.x: the config hook adds ${JSON.stringify(fresh.mcp ?? null)} to mcp, not ${JSON.stringify(wanted)}`);
    for (const name of Object.keys(RESEARCH_SERVERS)) {
      const mine = { type: 'remote', url: RESEARCH_SERVERS[name], enabled: false };
      const config = { mcp: { [name]: { ...mine } } };
      await hooks?.config?.(config);
      if (!same(config.mcp[name], mine)) problems.push(`OpenCode 1.x: the config hook replaces the user's own "${name}" server`);
    }
    const listed = { skills: [] };
    await hooks?.config?.(listed);
    if ('mcp' in listed) problems.push(`OpenCode 2.x: the config hook adds MCP servers to the config, which setup() adds`);
    const setUp = async (servers) => {
      const editor = {
        list: () => [...servers.keys()],
        get: (name) => servers.get(name),
        set: (name, value) => servers.set(name, value),
        update: (name, change) => servers.set(name, change(servers.get(name))),
        remove: (name) => servers.delete(name),
      };
      await entry.default?.setup?.({ mcp: { transform: async (change) => change(editor) } });
      return servers;
    };
    const added = Object.fromEntries(await setUp(new Map()));
    if (!same(added, wanted)) problems.push(`OpenCode 2.x: setup() adds ${JSON.stringify(added)}, not ${JSON.stringify(wanted)}`);
    for (const name of Object.keys(RESEARCH_SERVERS)) {
      const mine = { type: 'remote', url: RESEARCH_SERVERS[name], disabled: true };
      const kept = await setUp(new Map([[name, { ...mine }]]));
      if (!same(kept.get(name), mine)) problems.push(`OpenCode 2.x: setup() replaces the user's own "${name}" server`);
    }
  } catch (e) {
    problems.push(`OpenCode: the entry fails with its servers: ${e.message}`);
  }
  return problems;
}
