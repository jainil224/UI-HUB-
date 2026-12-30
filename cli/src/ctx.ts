import type { McpClient } from './mcp.js';
import type { DeviceFlowOptions, DeviceFlowResult } from './auth/deviceFlow.js';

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
}