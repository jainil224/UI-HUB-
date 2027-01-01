import crypto from 'node:crypto';
import { getCollection } from './mongo.js';

export type VisualOptionKind = 'component' | 'template' | 'build-section';
export type VisualOptionSection = 'components' | 'templates' | 'build-with-uihub';

export interface VisualOption {
  rank: number;
  copyPromptId: string;
  kind: VisualOptionKind;
  section: VisualOptionSection;
  id: string;
  name: string;
  description: string;
  category: string;
  isPremium: boolean;
  access: 'free' | 'premium-available' | 'premium-required';
  previewImageUrl: string | null;
  videoUrl: string | null;
  pageUrl: string;
  buildCommand: string;
  why: string;
}

export interface VisualSelectionRecord {
  reviewId: string;
  uid: string;
  tier: string;
  query: string | null;
  createdAt: number;
  expiresAt: number;
  selectionToken: string;
  options: VisualOption[];
}

export interface PublicVisualSelection {
  reviewId: string;
  query: string | null;
  expiresAt: number;
  reviewUrl: string;
  options: VisualOption[];
}

const COLLECTION = 'visual_selection_ids';
const TTL_MS = 24 * 60 * 60 * 1000;
const memory = new Map<string, VisualSelectionRecord>();
let ttlIndexReady = false;

function randomCode(): string {
  const hex = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

export function formatCopyPromptId(): string {
  return `UH-${randomCode()}`;
}

export function formatReviewId(): string {
  return `UH-R${randomCode().slice(1)}`;
}

export function extractSelectionId(input: string | null | undefined): string | null {
  if (!input) return null;
  const m = /\b(UH-[A-Z0-9]{4}-[A-Z0-9]{4})\b/i.exec(input);
  return m ? m[1].toUpperCase() : null;
}

async function ensureTtlIndex(): Promise<void> {
  if (ttlIndexReady) return;
  try {
    const col = await getCollection(COLLECTION);
    await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    await col.createIndex({ 'options.copyPromptId': 1 }, { unique: true, sparse: true });
    ttlIndexReady = true;
  } catch {
    // Mongo is optional for local/dev; in-memory store still works.
  }
}

export async function createVisualSelection(input: {
  uid: string;
  tier: string;
  query: string | null;
  selectionToken: string;
  options: VisualOption[];
}): Promise<VisualSelectionRecord> {
  await ensureTtlIndex();
  const now = Date.now();
  const used = new Set<string>(memory.keys());
  for (const opt of input.options) used.add(opt.copyPromptId);

  let reviewId = formatReviewId();
  while (used.has(reviewId)) reviewId = formatReviewId();

  const record: VisualSelectionRecord = {
    reviewId,
    uid: input.uid,
    tier: input.tier,
    query: input.query,
    createdAt: now,
    expiresAt: now + TTL_MS,
    selectionToken: input.selectionToken,
    options: input.options,
  };

  memory.set(reviewId, record);
  for (const opt of record.options) memory.set(opt.copyPromptId, record);

  try {
    const col = await getCollection(COLLECTION);
    await col.updateOne({ reviewId }, { $set: record }, { upsert: true });
  } catch {
    // Graceful degradation: in-memory cache serves this process.
  }
  return record;
}

async function findRecord(key: string): Promise<VisualSelectionRecord | null> {
  const normalized = key.trim().toUpperCase();
  const cached = memory.get(normalized);
  if (cached) {
    if (cached.expiresAt > Date.now()) return cached;
    memory.delete(normalized);
    return null;
  }
  try {
    const col = await getCollection(COLLECTION);
    const doc = await col.findOne(
      { $or: [{ reviewId: normalized }, { 'options.copyPromptId': normalized }] },
      { projection: { _id: 0 } }
    );
    if (!doc) return null;
    const record = doc as unknown as VisualSelectionRecord;
    if (record.expiresAt <= Date.now()) return null;
    memory.set(record.reviewId, record);
    for (const opt of record.options) memory.set(opt.copyPromptId, record);
    return record;
  } catch {
    return null;
  }
}

export async function getVisualSelection(key: string): Promise<VisualSelectionRecord | null> {
  return findRecord(key);
}

export async function getVisualSelectionPublic(reviewId: string): Promise<PublicVisualSelection | null> {
  const record = await findRecord(reviewId);
  if (!record || record.reviewId !== reviewId.trim().toUpperCase()) return null;
  return {
    reviewId: record.reviewId,
    query: record.query,
    expiresAt: record.expiresAt,
    reviewUrl: `https://www.uihub.codes/mcp/review/${record.reviewId}`,
    options: record.options,
  };
}

export function findOptionInRecord(record: VisualSelectionRecord, key: string): VisualOption | null {
  const normalized = key.trim().toUpperCase();
  return record.options.find((o) => o.copyPromptId === normalized) || null;
}

/** Test/maintenance helper to clear the in-memory store. */
export function clearVisualSelectionMemory(): void {
  memory.clear();
}
