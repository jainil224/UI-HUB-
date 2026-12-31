import type { McpClient } from './mcp.js';
import type { DeviceFlowOptions, DeviceFlowResult } from './auth/deviceFlow.js';
import type { McpPromptDeps } from './commands/mcpPrompts.js';

export interface Ctx {
  client: McpClient;
  json: boolean;
  endpoint: string;
  apiKey?: string;
  authBase?: string;
  flags?: Record<string, string | boolean>;
  signal?: AbortSignal;
  credentialSource?: string;
  storeBackend?: string;
  deviceFlowImpl?: (options: DeviceFlowOptions) => Promise<DeviceFlowResult>;
  promptDeps?: McpPromptDeps;
}