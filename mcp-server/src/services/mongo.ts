import { MongoClient, Db, Collection, Document } from 'mongodb';
import config from '../config/env.js';

export type StringKeyDoc = Document & { _id?: string };

let client: MongoClient | null = null;
let database: Db | null = null;
let connecting: Promise<MongoClient> | null = null;

function hostFromUri(u: string): string {
  try {
    const m = /@([^\/?#]+)/.exec(u);
    return m ? m[1] : (u.replace(/^mongodb(\+srv)?:\/\//, '').split('/')[0] || u);
  } catch {
    return u;
  }
}

function assertSafeLocalMongoConfig(): void {
  if (String(process.env.LOCAL_E2E_MODE || '').toLowerCase() !== 'true') return;
  const configuredUri = config.mongoUri || '';
  const configuredDb = config.mongoDbName || '';
  const host = hostFromUri(configuredUri);
  const hostWithoutPort = host.split(':')[0].replace(/^\[|\]$/g, '').toLowerCase();
  const loopback = hostWithoutPort === 'localhost' || hostWithoutPort === '127.0.0.1' || hostWithoutPort === '::1';
  if (!configuredUri) {
    throw new Error('[LOCAL_E2E_MODE] MONGODB_URI is required and must point to a local loopback MongoDB.');
  }
  if (!loopback || /mongodb\.net|\.mongo\.cosmos\.azure\.com|mongodb\+srv/i.test(configuredUri)) {
    throw new Error(`[LOCAL_E2E_MODE] Refusing non-local MongoDB host "${host}". Use mongodb://127.0.0.1:27017/uihub_cli_dev.`);
  }
  if (configuredDb !== 'uihub_cli_dev') {
    throw new Error(`[LOCAL_E2E_MODE] Refusing MongoDB database "${configuredDb || '(unset)'}". Use MONGODB_DB=uihub_cli_dev.`);
  }
}

/**
 * Returns a shared MongoClient, connecting once and reusing the pool.
 */
export async function getClient(): Promise<MongoClient> {
  assertSafeLocalMongoConfig();
  if (client) return client;
  if (connecting) return connecting;

  connecting = (async () => {
    try {
      client = new MongoClient(config.mongoUri, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 8000,
      });
      await client.connect();
      database = client.db(config.mongoDbName);
      console.log(`[Mongo] Connected to MongoDB database: "${config.mongoDbName}"`);
      return client;
    } catch (error: any) {
      console.error('[Mongo] MongoDB connection failed:', error?.message);
      throw error;
    } finally {
      connecting = null;
    }
  })();

  return connecting;
}

/**
 * Returns the connected database handle.
 */
export async function getDb(): Promise<Db> {
  const c = await getClient();
  return c.db(config.mongoDbName);
}

/**
 * Returns a named collection handle.
 */
export async function getCollection(name: string): Promise<Collection<StringKeyDoc>> {
  const db = await getDb();
  return db.collection<StringKeyDoc>(name);
}

export const mongoService = { getClient, getDb, getCollection };
export default mongoService;
