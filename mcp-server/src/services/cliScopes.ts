/**
 * Server-enforced scopes for CLI browser sessions (`uh_cli_` tokens).
 * API keys (`uh_live_`) have `scopes === undefined` and are unaffected.
 * Scope labels/descriptions describe real, enforced backend capabilities only.
 */
export const CLI_SCOPES = ['components:read', 'code:read', 'prompts:read', 'usage:read'] as const;
export type CliScope = (typeof CLI_SCOPES)[number];

export interface ScopeInfo {
  id: CliScope;
  label: string;
  description: string;
}

export const SCOPE_CATALOG: ScopeInfo[] = [
  {
    id: 'components:read',
    label: 'Search and browse UI HUB',
    description: 'Search components, templates, and animations and view metadata, categories, dependencies, and install plans.',
  },
  {
    id: 'code:read',
    label: 'Retrieve permitted code',
    description: 'Retrieve component, template, and animation details and source code allowed by your plan (premium items still require Pro).',
  },
  {
    id: 'prompts:read',
    label: 'Retrieve AI prompts and plans',
    description: 'Retrieve AI prompts, build prompt packs, and website restyle plans allowed by your plan.',
  },
  {
    id: 'usage:read',
    label: 'View account CLI usage',
    description: 'View your account plan and daily CLI usage information.',
  },
];

const CODE_TOOLS = new Set([
  'get_component',
  'get_template',
  'get_component_code',
  'get_component_bundle',
  'get_template_source',
  'get_template_bundle',
  'get_animation_code',
]);

const PROMPT_TOOLS = new Set([
  'get_ai_prompts',
  'get_codex_prompt',
  'get_build_section_pack',
  'plan_website_restyle',
]);

export function isCliScope(value: unknown): value is CliScope {
  return typeof value === 'string' && (CLI_SCOPES as readonly string[]).includes(value);
}

export function sanitizeScopes(input: unknown, fallback: CliScope[] = [...CLI_SCOPES]): CliScope[] {
  if (!Array.isArray(input)) return [...fallback];
  const out: CliScope[] = [];
  for (const item of input) {
    if (isCliScope(item) && !out.includes(item)) out.push(item);
  }
  return out;
}

export function scopeCatalogFor(scopes: readonly string[]): ScopeInfo[] {
  return SCOPE_CATALOG.filter((s) => scopes.includes(s.id));
}

/** Required scope for a tool call on a scoped CLI session. Unknown tools default safely. */
export function requiredScopeForTool(toolName: string): CliScope {
  if (CODE_TOOLS.has(toolName)) return 'code:read';
  if (PROMPT_TOOLS.has(toolName)) return 'prompts:read';
  return 'components:read';
}

export function sessionHasScope(userScopes: readonly string[] | undefined, required: string): boolean {
  if (userScopes === undefined) return true;
  return userScopes.includes(required);
}
