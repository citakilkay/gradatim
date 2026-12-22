// No MCP server comes with Gradatim (RES-4). A host connects a server that a plugin declares when a session starts,
// whatever the session is for, and no manifest scopes one to a skill. So no manifest declares one, no MCP file sits at
// the root, and OpenCode's entry leaves the user's servers as they are. Research reaches Exa through a script of its
// own, skills/research-topics/scripts/exa.mjs, only while it runs. scripts/check.mjs holds the plugin to this rule.
//
// From 1.3.0 to 1.5.4 Exa's hosted server was declared in four places (RES-3, FND-8): Claude Code's manifest, a root
// mcp.json for the Agent Plugins hosts, a root mcp_config.json for Antigravity, and OpenCode's entry.

// The files that declare a plugin's servers at its root, with the hosts that read each.
const MCP_FILE_READERS = {
  'mcp.json': 'Codex, Cursor and GitHub Copilot',
  'mcp_config.json': 'Antigravity',
  '.mcp.json': 'Claude Code and Copilot CLI',
};
export const MCP_FILES = Object.keys(MCP_FILE_READERS);

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const RULE = `no MCP server comes with Gradatim: a host would connect it at every session's start`;

// What is wrong with the declarations, each as { where, what }. manifests maps each manifest's path to its parsed
// JSON; one that failed to load is null or undefined, which the check reports by itself, so it is skipped here.
// rootFiles holds the names that exist at the plugin's root.
export function declaredServerProblems({ manifests = {}, rootFiles = [] }) {
  const problems = [];
  for (const [where, manifest] of Object.entries(manifests))
    if (isObject(manifest) && 'mcpServers' in manifest) problems.push({ where, what: `declares mcpServers, and ${RULE}` });
  for (const name of MCP_FILES)
    if (rootFiles.includes(name)) problems.push({ where: name, what: `exists at the root, where ${MCP_FILE_READERS[name]} read a plugin's servers, and ${RULE}` });
  return problems;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const copy = (value) => JSON.parse(JSON.stringify(value));

// The user's own servers, as each OpenCode keeps them: one of Exa's name, switched off, and one of another name.
const USERS_SERVERS = {
  exa: { type: 'remote', url: 'https://mcp.exa.ai/mcp', enabled: false },
  docs: { type: 'local', command: ['node', 'docs-server.mjs'] },
};

// What is wrong with OpenCode's entry, as lines. It runs against stand-ins for the host: 1.x's config hook, with no
// server and with the user's own; 2.x's config, which keeps a list of skills; and 2.x's setup(), through an editor of
// the servers, with none and with the user's own. The entry may read the servers; it adds, changes and removes none.
export async function opencodeServerProblems(entry) {
  const problems = [];
  try {
    const plugin = Object.entries(entry).find(([key, value]) => key !== 'default' && typeof value === 'function')?.[1];
    const hooks = plugin ? await plugin({}) : {};
    const fresh = {};
    await hooks?.config?.(fresh);
    if ('mcp' in fresh) problems.push(`OpenCode 1.x: the config hook adds ${JSON.stringify(fresh.mcp)} to mcp, and ${RULE}`);
    const mine = { mcp: copy(USERS_SERVERS) };
    await hooks?.config?.(mine);
    if (!same(mine.mcp, USERS_SERVERS)) problems.push(`OpenCode 1.x: the config hook changes the user's own servers to ${JSON.stringify(mine.mcp ?? null)}`);
    const listed = { skills: [] };
    await hooks?.config?.(listed);
    if ('mcp' in listed) problems.push(`OpenCode 2.x: the config hook adds ${JSON.stringify(listed.mcp)} to mcp, and ${RULE}`);
    const setUp = async (before) => {
      const servers = new Map(Object.entries(copy(before)));
      const editor = {
        list: () => [...servers.keys()],
        get: (name) => servers.get(name),
        set: (name, value) => servers.set(name, value),
        update: (name, change) => servers.set(name, change(servers.get(name))),
        remove: (name) => servers.delete(name),
      };
      await entry.default?.setup?.({ mcp: { transform: async (change) => change(editor) } });
      return Object.fromEntries(servers);
    };
    const added = await setUp({});
    const kept = await setUp(USERS_SERVERS);
    if (!same(added, {})) problems.push(`OpenCode 2.x: setup() adds ${JSON.stringify(added)} to the servers, and ${RULE}`);
    else if (!same(kept, USERS_SERVERS)) problems.push(`OpenCode 2.x: setup() changes the user's own servers to ${JSON.stringify(kept)}`);
  } catch (e) {
    problems.push(`OpenCode: the entry fails with the user's servers: ${e.message}`);
  }
  return problems;
}
