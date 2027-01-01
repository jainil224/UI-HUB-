import crypto from 'node:crypto';
import { getCollection } from './mongo.js';
const COLLECTION = 'visual_selection_ids';
const TTL_MS = 24 * 60 * 60 * 1000;
const memory = new Map();
let ttlIndexReady = false;
function randomCode() {
    const hex = crypto.randomBytes(4).toString('hex').toUpperCase();
    return `${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}
export function formatCopyPromptId() {
    return `UH-${randomCode()}`;
}
export function formatReviewId() {
    return `UH-R${randomCode().slice(1)}`;
}
export function extractSelectionId(input) {
    if (!input)
        return null;
    const m = /\b(UH-[A-Z0-9]{4}-[A-Z0-9]{4})\b/i.exec(input);
    return m ? m[1].toUpperCase() : null;
}
async function ensureTtlIndex() {
    if (ttlIndexReady)
        return;
    try {
        const col = await getCollection(COLLECTION);
        await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
        await col.createIndex({ 'options.copyPromptId': 1 }, { unique: true, sparse: true });
        ttlIndexReady = true;
    }
    catch {
        // Mongo is optional for local/dev; in-memory store still works.
    }
}
export async function createVisualSelection(input) {
    await ensureTtlIndex();
    const now = Date.now();
    const used = new Set(memory.keys());
    for (const opt of input.options)
        used.add(opt.copyPromptId);
    let reviewId = formatReviewId();
    while (used.has(reviewId))
        reviewId = formatReviewId();
    const record = {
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
    for (const opt of record.options)
        memory.set(opt.copyPromptId, record);
    try {
        const col = await getCollection(COLLECTION);
        await col.updateOne({ reviewId }, { $set: record }, { upsert: true });
    }
    catch {
        // Graceful degradation: in-memory cache serves this process.
    }
    return record;
}
async function findRecord(key) {
    const normalized = key.trim().toUpperCase();
    const cached = memory.get(normalized);
    if (cached) {
        if (cached.expiresAt > Date.now())
            return cached;
        memory.delete(normalized);
        return null;
    }
    try {
        const col = await getCollection(COLLECTION);
        const doc = await col.findOne({ $or: [{ reviewId: normalized }, { 'options.copyPromptId': normalized }] }, { projection: { _id: 0 } });
        if (!doc)
            return null;
        const record = doc;
        if (record.expiresAt <= Date.now())
            return null;
        memory.set(record.reviewId, record);
        for (const opt of record.options)
            memory.set(opt.copyPromptId, record);
        return record;
    }
    catch {
        return null;
    }
}
export async function getVisualSelection(key) {
    return findRecord(key);
}
export async function getVisualSelectionPublic(reviewId) {
    const record = await findRecord(reviewId);
    if (!record || record.reviewId !== reviewId.trim().toUpperCase())
        return null;
    return {
        reviewId: record.reviewId,
        query: record.query,
        expiresAt: record.expiresAt,
        reviewUrl: `https://www.uihub.codes/mcp/review/${record.reviewId}`,
        options: record.options,
    };
}
export function findOptionInRecord(record, key) {
    const normalized = key.trim().toUpperCase();
    return record.options.find((o) => o.copyPromptId === normalized) || null;
}
/** Test/maintenance helper to clear the in-memory store. */
export function clearVisualSelectionMemory() {
    memory.clear();
}
//# sourceMappingURL=selectionIdService.js.map