import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import componentRoutes from './routes/componentRoutes.js';
import promptRoutes from './routes/promptRoutes.js';
import userRoutes from './routes/userRoutes.js';
import configRoutes from './routes/configRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import favoritesRoutes from './routes/favoritesRoutes.js';
import collectionsRoutes from './routes/collectionsRoutes.js';
import templateViewsRoutes from './routes/templateViewsRoutes.js';
import { globalLimiter, redisStatus } from './middleware/rateLimiters.js';
import { startUserSyncWorker } from './services/syncService.js';
import { syncAllComponentsToMongo } from './services/componentSyncService.js';
import { ensureProfileIndexes } from './services/userService.js';
import { buildHealthReport } from './services/healthService.js';
import { buildCorsOptions } from './config/corsPolicy.js';

dotenv.config();
console.log('Environment variables loaded from .env');

// ── LOCAL_E2E_MODE fail-closed guard ───────────────────────────────────────
const localE2EMode = String(process.env.LOCAL_E2E_MODE || '').toLowerCase() === 'true';
if (localE2EMode) {
  const mongoUri = String(process.env.MONGODB_URI || '');
  const mongoDb = String(process.env.MONGODB_DB || '');
  const projectId = String(process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '');
  const emulatorHost = String(process.env.FIREBASE_AUTH_EMULATOR_HOST || '').trim();
  const emulatorHostOnly = emulatorHost.split(':')[0].toLowerCase();
  const emulatorPort = emulatorHost.split(':')[1];
  const hostMatch = mongoUri.match(/@([^\/?#]+)/) || mongoUri.match(/^mongodb(?:\+srv)?:\/\/([^\/?#]+)/i);
  const mongoHost = (hostMatch ? hostMatch[1] : '').split(':')[0].replace(/^\[|\]$/g, '').toLowerCase();
  const mongoLoopback = mongoHost === 'localhost' || mongoHost === '127.0.0.1' || mongoHost === '::1';
  const emulatorLoopback = emulatorHostOnly === 'localhost' || emulatorHostOnly === '127.0.0.1' || emulatorHostOnly === '::1';
  const failures = [];
  if (!mongoUri) failures.push('MONGODB_URI is required');
  if (!mongoLoopback || /mongodb\.net|\.mongo\.cosmos\.azure\.com|mongodb\+srv/i.test(mongoUri)) failures.push('MONGODB_URI must use a loopback MongoDB host');
  if (mongoDb !== 'uihub_cli_dev') failures.push('MONGODB_DB must be uihub_cli_dev');
  if (projectId !== 'demo-uihub-local') failures.push('Firebase project must be demo-uihub-local');
  if (!emulatorLoopback || emulatorPort !== '9099') failures.push('FIREBASE_AUTH_EMULATOR_HOST must point to 127.0.0.1:9099');
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) failures.push('FIREBASE_SERVICE_ACCOUNT_JSON must not be set');
  if (failures.length > 0) throw new Error('[LOCAL_E2E_MODE] Refusing to start: ' + failures.join('; '));
  console.log('[LOCAL_E2E_MODE] Fail-closed checks PASS (loopback MongoDB uihub_cli_dev, demo-uihub-local emulator 127.0.0.1:9099, production sync disabled).');
}
// ───────────────────────────────────────────────────────────────────────────


// ── SMTP Boot Check ─────────────────────────────────────────────────────────
// Immediately log email config so Render logs show if email will work.
const _smtpUser = process.env.BREVO_SMTP_USER || process.env.SMTP_USER;
const _smtpPass = process.env.BREVO_SMTP_PASS || process.env.SMTP_PASS;
const _smtpFrom = process.env.SMTP_FROM || _smtpUser;
if (_smtpUser && _smtpPass) {
  console.log(`[SMTP] ✅ Email configured — user: ${_smtpUser.slice(0, 6)}**** | from: ${_smtpFrom}`);
} else {
  console.error('[SMTP] ❌ EMAIL NOT CONFIGURED — BREVO_SMTP_USER or BREVO_SMTP_PASS is missing!');
  console.error('[SMTP] ❌ New user welcome emails will NOT be sent until these are set on Render.');
}
// ────────────────────────────────────────────────────────────────────────────

const app = express();
const PORT = process.env.PORT || 5000;

// Enable 'trust proxy' for Render/Vercel (fixes rate-limiter warnings)
app.set('trust proxy', 1);

// 1. Helmet (security headers)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://checkout.razorpay.com"],
      frameSrc: ["https://api.razorpay.com"],
      connectSrc: [
        "'self'",
        "http://localhost:*",
        "https://ui-hub-design.vercel.app",
        "https://ui-hub-design-git-main-jainil224s-projects.vercel.app",
        "https://ui-hub-design-jainil224s-projects.vercel.app",
        "https://uihub.codes",
        "https://www.uihub.codes",
        "https://api.razorpay.com"
      ],
      imgSrc: ["'self'", "data:", "https:"],
      styleSrc: ["'self'", "'unsafe-inline'"],
    },
  },
  crossOriginEmbedderPolicy: false, // Razorpay iframe requires this
}));

// 2. CORS
//
// The allowlist and the enforcement decision live in config/corsPolicy.js.
// Before Phase 6 this was inline and returned `callback(null, true)` even when
// it logged "Blocked origin", so every origin was accepted. See
// ../.uihub-agent/APIs/CORS_CONTRACT.md.
app.use(cors(buildCorsOptions()));

// 3. Body parsers (with size limits)
app.use('/api/v1/payment/webhook', express.raw({ type: 'application/json' }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// 4. Global Limiter
// 4. CLI Browser Auth routes (mounted BEFORE globalLimiter with their own dedicated
// per-route limiters so 5s device-flow polling is never starved by general web traffic).
let cliAuthMounted = false;
try {
  const { existsSync, symlinkSync } = await import('node:fs');
  const { resolve, dirname } = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const backendModules = resolve(currentDir, '../node_modules');
  const mcpModules = resolve(currentDir, '../../mcp-server/node_modules');
  if (existsSync(backendModules) && !existsSync(mcpModules)) {
    try { symlinkSync(backendModules, mcpModules, 'junction'); } catch { /* best effort */ }
  }
  const { cliAuthRouter } = await import('../../mcp-server/dist/routes/cliAuth.js');
  app.use('/api/cli/auth', cliAuthRouter);
  cliAuthMounted = true;
  console.log('[CLI-Auth] CLI browser auth routes mounted at /api/cli/auth');
} catch (cliAuthErr) {
  console.warn('[CLI-Auth] CLI auth routes could not be mounted:', cliAuthErr?.message || cliAuthErr);
}

app.use(globalLimiter);

// 5. Routes
const router = express.Router();
router.use('/v1/components', componentRoutes);
router.use('/v1/prompts', promptRoutes);
router.use('/v1/users', userRoutes);
router.use('/v1/config', configRoutes);
router.use('/v1/payment', paymentRoutes);
router.use('/v1', favoritesRoutes);
router.use('/v1', collectionsRoutes);
router.use('/v1/templates', templateViewsRoutes);

// 6. MCP Server Integration (Unified Deployment)
let mcpMounted = false;
try {
  // Ensure mcp-server can resolve node_modules (e.g. express, cors) from backend
  const { existsSync, symlinkSync } = await import('node:fs');
  const { resolve, dirname } = await import('node:path');
  const { fileURLToPath } = await import('node:url');

  const currentDir = dirname(fileURLToPath(import.meta.url));
  const backendModules = resolve(currentDir, '../node_modules');
  const mcpModules = resolve(currentDir, '../../mcp-server/node_modules');

  if (existsSync(backendModules) && !existsSync(mcpModules)) {
    try {
      symlinkSync(backendModules, mcpModules, 'junction');
      console.log('[MCP] Linked backend node_modules to mcp-server');
    } catch (symErr) {
      // Ignore if symlink fails or not permitted
    }
  }

  const { mcpRouter } = await import('../../mcp-server/dist/routes/mcp.js');
  const { dashboardRouter } = await import('../../mcp-server/dist/routes/dashboard.js');
  const { adminRouter } = await import('../../mcp-server/dist/routes/admin.js');

  app.use('/mcp', mcpRouter);
  app.use('/api/mcp', mcpRouter);
  app.use('/api/dashboard/mcp', dashboardRouter);
  app.use('/api/admin/mcp', adminRouter);
  mcpMounted = true;
  console.log('[MCP] ✅ MCP endpoints (/mcp, /api/dashboard/mcp, /api/admin/mcp) mounted');
} catch (mcpErr) {
  console.warn('[MCP] ⚠️ MCP routes could not be mounted:', mcpErr.message);
}

// Health check endpoint (at the very top levels)
// Reports real dependency state. MongoDB down => unhealthy (503). MCP not
// mounted => degraded (200), since the REST API still serves. Redis is optional
// and never degrades health.
const healthCheck = async (req, res) => {
  const report = await buildHealthReport({ mcpMounted, redis: redisStatus });
  res.status(report.httpStatus).json(report.body);
};

app.get('/health', healthCheck);
app.get('/api/health', healthCheck);

// Mount under multiple prefixes for robustness
app.use('/api', router);
app.use('/', router);

app.get('/', (req, res) => {
  res.send('<h1>UI-Hub Unified Backend & MCP Server is Live</h1><p>The API is running successfully. <a href="/api/health">Check Health</a></p>');
});

// Basic error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Export the app for Vercel
export default app;

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Local:   http://localhost:${PORT}`);
    console.log(`Network: http://0.0.0.0:${PORT}`);
    if (!localE2EMode) {
      syncAllComponentsToMongo().catch((err) =>
        console.error('[Startup] Component sync notice:', err.message)
      );
      ensureProfileIndexes().catch((err) =>
        console.error('[Startup] Profile index notice:', err.message)
      );
      startUserSyncWorker();
    } else {
      console.log('[LOCAL_E2E_MODE] ComponentSync, profile index bootstrap, and SyncWorker/user registration monitor are disabled.');
    }
  });

  server.on('error', async (err) => {
    if (err.code === 'EADDRINUSE') {
      try {
        const response = await fetch(`http://127.0.0.1:${PORT}/health`, {
          signal: AbortSignal.timeout(2000),
        });
        const health = response.ok ? await response.json() : null;
        if (health?.message === 'UI-Hub Unified Backend & MCP Server is Live') {
          console.log(`[Startup] UI-HUB backend is already running on port ${PORT}; reusing it.`);
          return;
        }
      } catch {
        // Fall through to the actionable bind error below.
      }
    }

    console.error(`[Startup] Could not listen on port ${PORT}:`, err.message);
    process.exitCode = 1;
  });
} else {
  // Vercel runs the exported app as a serverless function, without app.listen().
  if (!localE2EMode) {
    syncAllComponentsToMongo().catch((err) =>
      console.error('[Startup] Component sync notice:', err.message)
    );
    ensureProfileIndexes().catch((err) =>
      console.error('[Startup] Profile index notice:', err.message)
    );
  }
}
