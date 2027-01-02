import { Request } from 'express';

export type PlanTier = 'FREE' | 'PRO' | 'ELITE' | 'ADMIN';

export interface McpUser {
  userId: string;
  email: string;
  name?: string;
  tier: PlanTier;
  keyId: string;
  keyPrefix: string;
  keyStatus: 'active' | 'revoked' | 'expired';
  /** Present only on scoped CLI browser sessions; undefined on API keys. */
  scopes?: string[];
  authType?: 'api_key' | 'cli_session';
}

export interface ApiKeyRecord {
  id: string;
  user_id: string;
  key_hash: string;
  key_prefix: string;
  name: string;
  created_at: Date | number;
  last_used_at?: Date | number | null;
  expires_at?: Date | number | null;
  revoked_at?: Date | number | null;
  status: 'active' | 'revoked' | 'expired';
}

/** Why an API key failed validation (or none if it is valid). */
export type ApiKeyValidationReason =
  | 'INVALID_PREFIX'
  | 'NOT_FOUND'
  | 'REVOKED'
  | 'EXPIRED'
  | 'DB_ERROR';

export interface ApiKeyValidationResult {
  record: ApiKeyRecord | null;
  reason?: ApiKeyValidationReason;
}

export interface ComponentSummary {
  id: string;
  name: string;
  description?: string;
  category: string;
  framework: string;
  styling: string;
  tags: string[];
  previewUrl?: string;
  isPremium: boolean;
}

export interface ComponentDetail extends ComponentSummary {
  code?: string;
  dependencies: string[];
  installation?: string;
  usageExample?: string;
}

export interface TemplateSummary {
  id: string;
  name: string;
  description?: string;
  category: string;
  framework: string;
  isPremium: boolean;
  tags: string[];
}

export interface TemplateDetail extends TemplateSummary {
  code?: string;
  dependencies: string[];
  structure?: string[];
}

export interface AnimationSummary {
  id: string;
  name: string;
  description?: string;
  category: string;
  framework: string;
  isPremium: boolean;
  tags: string[];
}

export interface AnimationDetail extends AnimationSummary {
  code?: string;
  dependencies: string[];
  usageExample?: string;
}

/** AI prompt sets available for a component, keyed by tool/model. */
export interface AiPrompts {
  claude?: string;
  antigravity?: string;
  lovable?: string;
}

export interface ComponentPropDefinition {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface ComponentVibeMeta {
  behavior: string;
  states: { from: string; to: string };
  cssProperties: string[];
  description?: string;
  libraries?: string[];
  requirements?: string[];
}

/** Full component metadata: props + vibe, mirrored from frontend componentConfig. */
export interface ComponentMetadata {
  id: string;
  name: string;
  props: ComponentPropDefinition[];
  vibe: ComponentVibeMeta;
  hasDetailedMetadata: boolean;
  vibePrompt?: string;
}

export interface TemplateCatalogItem {
  id: string;
  title: string;
  description: string;
  category: string;
  badge?: string;
  framework: string;
  styling: string;
  animation: string;
  isPro: boolean;
  previewImage?: string;
  /** Animated video preview (public path, e.g. /assets/template-previews/x.webm). */
  previewVideo?: string;
  /** Generated static poster used for MCP image previews (public path). */
  posterImage?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  codeUrl?: string;
  previewGradient: string;
  accentColor: string;
  stats: { pages: number; rating: number; downloads: string };
  features: string[];
  promptPreview: string;
}

export interface BuildWithUIHubSection {
  slug: string;
  templateId: string;
  componentIds: string[];
}

export interface BuildSectionCatalogItem {
  id: string;           // build section slug (public selection id)
  slug: string;
  templateId: string;
  title: string;
  description: string;
  category: string;
  componentIds: string[];
  framework: string;
  styling: string;
  animation: string;
  isPro: boolean;
  previewImage?: string;
  previewVideo?: string;
  posterImage?: string;
  liveDemoUrl?: string;
  previewGradient: string;
  accentColor: string;
  promptPreview: string;
  sourceAvailable: boolean;
}

export interface McpRequestContext {
  user?: McpUser;
  ip?: string;
  /** Per-request correlation id (best-effort cross-request correlation). */
  correlationId?: string;
  client?: { name?: string; version?: string };
  sessionId?: string;
}

export interface AuthenticatedRequest extends Request {
  user?: McpUser;
  apiKeyId?: string;
}

export interface MCPError {
  error: string;
  message: string;
  details?: unknown;
}

export type McpContentBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; data: string; mimeType: string }
  | { type: 'resource_link'; uri: string; name: string; description?: string; mimeType?: string };

export type McpToolResult = {
  content: McpContentBlock[];
  isError?: boolean;
  /** MCP Apps metadata (e.g. ui.resourceUri for an interactive HTML app resource). */
  _meta?: Record<string, unknown>;
};

export interface McpTool {
  name: string;
  description: string;
  inputSchema: object;
  handler: (args: Record<string, unknown>, context: McpRequestContext) => Promise<unknown>;
}
