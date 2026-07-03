export interface GlossaryEntry {
  id: string;
  term: string;
  def: string;
}

// Single source of truth for the hover tooltips and the Glossary page.
export const glossary: Record<string, GlossaryEntry> = {
  sandbox: {
    id: 'sandbox',
    term: 'sandbox',
    def: `An isolated, temporary computer — with its own filesystem, memory, and processes — where code runs without touching the host machine or any network beyond what is explicitly allowed. If it misbehaves, you throw the whole thing away.`,
  },
  ephemeral: {
    id: 'ephemeral',
    term: 'ephemeral',
    def: `Short-lived and disposable: created for one job and destroyed afterward, keeping no state. The opposite of persistent.`,
  },
  persistent: {
    id: 'persistent',
    term: 'persistent',
    def: `Kept around between sessions rather than wiped after each task. Persistent memory is what lets Claude Tag stop re-asking for context.`,
  },
  'agent-loop': {
    id: 'agent-loop',
    term: 'agent loop',
    def: `The cycle an AI agent runs: read the situation, decide an action, take it with a tool, observe the result, and repeat until the task is done. Often called ReAct — reason plus act.`,
  },
  ambient: {
    id: 'ambient',
    term: 'ambient mode',
    def: `A setting in which the agent acts on its own initiative — watching a channel and speaking up — instead of only responding when directly addressed. Off by default.`,
  },
  routine: {
    id: 'routine',
    term: 'routine',
    def: `A saved trigger that starts Claude Tag automatically: on a schedule, on a repository event (like a new pull request), or across the turns of one long thread.`,
  },
  'prompt-injection': {
    id: 'prompt-injection',
    term: 'prompt injection',
    def: `An attack that hides malicious instructions inside content the agent reads — a message, a document, a web page — tricking it into following the attacker instead of the user.`,
  },
  egress: {
    id: 'egress',
    term: 'egress',
    def: `Outbound network traffic leaving the sandbox. "Default-deny egress" means every destination is blocked until an admin explicitly adds it to an allowlist.`,
  },
  'service-account': {
    id: 'service-account',
    term: 'service account',
    def: `A non-human identity that software uses to authenticate to other systems, with its own permissions kept separate from any employee's personal login.`,
  },
  'agent-identity': {
    id: 'agent-identity',
    term: 'Agent Identity',
    def: `Anthropic's model in which Claude acts as its own service account with its own scoped permissions, rather than borrowing a specific person's account. Every action is attributable to Claude.`,
  },
  'agent-proxy': {
    id: 'agent-proxy',
    term: 'Agent Proxy',
    def: `The component that keeps credentials in a separate store and attaches them to a request only at the network boundary — so the model and the sandbox never see the secret itself.`,
  },
  mcp: {
    id: 'mcp',
    term: 'MCP',
    def: `Model Context Protocol: an open standard for connecting AI models to external tools and data sources through one uniform interface.`,
  },
  connector: {
    id: 'connector',
    term: 'connector',
    def: `A configured link to an outside system (Google Drive, GitHub, a Git repo) that gives the agent tools to read from or act on it.`,
  },
  workspace: {
    id: 'workspace',
    term: 'workspace',
    def: `In Slack, an organization's whole space; a channel is one room inside it. Claude Tag scopes its memory and permissions to these units — the channel and the workspace.`,
  },
  pr: {
    id: 'pr',
    term: 'pull request',
    def: `A proposed set of code changes submitted for review before being merged into a shared codebase. Abbreviated PR.`,
  },
  'spend-cap': {
    id: 'spend-cap',
    term: 'spend cap',
    def: `A limit on how many tokens — the units of text a model reads and writes, and what usage is billed in — an agent may consume. Over-budget work is declined, not silently cut short.`,
  },
  multiplayer: {
    id: 'multiplayer',
    term: 'multiplayer',
    def: `One shared agent per channel that everyone can see and hand work to, rather than a private one-on-one chatbot per person.`,
  },
};
