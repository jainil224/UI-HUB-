import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
  port: number;
  nodeEnv: string;
  mcpServerUrl: string;
  publicAssetBaseUrl: string;
  templateSelectionSecret: string;
  apiKeyPrefix: string;
  rateLimitFree: number;
  rateLimitPro: number;
  firebase: {
    projectId?: string;
    clientEmail?: string;
    privateKey?: string;
  };
  mongoUri: string;
  mongoDbName: string;
  redisUrl?: string;
  allowedOrigins: string[];
  adminEmails: string[];
  observability: {
    alertsSchedulerEnabled: boolean;
    alertsIntervalMs: number;
    diagnosticsRetentionDays: number;
    linkCheckEnabled: boolean;
    linkCheckAllowedHosts: string[];
  };
}

function parseList(value: string | undefined): string[] {
  return (value || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function cleanPrivateKey(key: string | undefined): string | undefined {
  if (!key) return undefined;
  let cleaned = key.trim();
  if ((cleaned.startsWith('"') && cleaned.endsWith('"')) || (cleaned.startsWith("'") && cleaned.endsWith("'"))) {
    cleaned = cleaned.slice(1, -1);
  }
  return cleaned.replace(/\\n/g, '\n');
}

const config: AppConfig = {
  port: parseInt(process.env.PORT || process.env.MCP_PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mcpServerUrl: process.env.MCP_SERVER_URL || 'https://ui-hub-mcp.onrender.com',
  publicAssetBaseUrl: (process.env.PUBLIC_ASSET_BASE_URL || process.env.SITE_URL || 'https://www.uihub.codes').replace(/\/$/, ''),
  templateSelectionSecret: process.env.TEMPLATE_SELECTION_SECRET || process.env.MCP_TEMPLATE_SELECTION_SECRET || 'uihub-template-selection-v1',
  apiKeyPrefix: process.env.MCP_API_KEY_PREFIX || 'uh_live_',
  rateLimitFree: parseInt(process.env.MCP_RATE_LIMIT_FREE || '150', 10),
  rateLimitPro: parseInt(process.env.MCP_RATE_LIMIT_PRO || '10000', 10),
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: cleanPrivateKey(process.env.FIREBASE_PRIVATE_KEY),
  },
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
  mongoDbName: process.env.MONGODB_DB || 'uihub',
  redisUrl: process.env.REDIS_URL,
  allowedOrigins: parseList(process.env.MCP_ALLOWED_ORIGINS),
  adminEmails: parseList(process.env.MCP_ADMIN_EMAILS),
  observability: {
    alertsSchedulerEnabled: !['false', '0', 'off'].includes((process.env.MCP_ALERTS_SCHEDULER_ENABLED || '').trim().toLowerCase()),
    alertsIntervalMs: parseInt(process.env.MCP_ALERTS_INTERVAL_MS || '60000', 10),
    diagnosticsRetentionDays: parseInt(process.env.MCP_DIAGNOSTICS_RETENTION_DAYS || '90', 10),
    linkCheckEnabled: ['true', '1', 'on'].includes((process.env.MCP_LINKCHECK_ENABLED || '').trim().toLowerCase()),
    linkCheckAllowedHosts: parseList(process.env.MCP_LINKCHECK_ALLOWED_HOSTS),
  },
};

export default config;
