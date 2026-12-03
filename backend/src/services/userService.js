import { getCollection, executeWithRetry } from './mongoService.js';
import { isOwnCloudinaryUrl } from './cloudinaryService.js';
import { AI_CREDITS } from '../config/plans.js';

const USERS_COLLECTION = 'users';

export const PREMIUM_AI_TOOLS = ['advance', 'antigravity', 'claude', 'codex'];
export const MAX_FREE_AI_TRIALS = AI_CREDITS.freeDaily;
export const TRIAL_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

const DAY_MS = 24 * 60 * 60 * 1000;
const UNLIMITED_CREDIT_EMAILS = new Set([
  'jainil11199@gmail.com',
  'jainil224@gmail.com',
  'jainilpatel2224@gmail.com',
]);

export const USERNAME_RE = /^(?=.*\d)[A-Z][A-Za-z0-9_-]{2,14}$/;
export const USERNAME_RULE_MESSAGE =
  'Username must be 3-15 characters, start with a capital letter, include at least one number, and use only letters, numbers, hyphen or underscore.';
export const DISPLAY_NAME_MAX = 15;

/** Legacy unique index on the (formerly lowercased) username field. */
const LEGACY_USERNAME_INDEX = 'username_1';

/** Thrown by profile mutations so routes can map a cause to an HTTP status. */
export class ProfileError extends Error {
  constructor(message, code, status = 400) {
    super(message);
    this.name = 'ProfileError';
    this.code = code;
    this.status = status;
  }
}

/**
 * User Service
 * Handles server-side user logic and Pro status verification via MongoDB.
 */

const readTs = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value.getTime();
  if (value._seconds) return value._seconds * 1000;
  if (typeof value === 'number') return value;
  return new Date(value).getTime();
};

/**
 * Finds a user document by email or uid.
 * Reads are flexible: matches on the `_id` (email or uid) or the stored `uid`/`email` fields.
 * @returns {Promise<{ data: object|null }>}
 */
const findUserData = async (uid, email) => {
  return executeWithRetry(async (db) => {
    const users = db.collection(USERS_COLLECTION);
    const emailKey = (email || '').trim().toLowerCase();

    if (emailKey) {
      const byEmail = await users.findOne({ $or: [{ _id: emailKey }, { email: emailKey }] });
      if (byEmail) return { data: byEmail };
    }
    if (uid) {
      const byUid = await users.findOne({ $or: [{ _id: uid }, { uid }] });
      if (byUid) return { data: byUid };
    }
    return { data: null };
  });
};

/**
 * Checks if a user has Elite status based on their email.
 * @param {string} email
 * @returns {Promise<boolean>}
 */
export const checkEliteStatus = async (email) => {
  if (!email) return false;
  const userEmail = email.trim().toLowerCase();
  console.log(`[UserStatus] checkEliteStatus for: "${userEmail}"`);

  // Explicit Elite override for admin/test accounts
  if (userEmail === 'jainil11199@gmail.com' || userEmail === 'jainil224@gmail.com' || userEmail === 'jainilpatel2224@gmail.com') {
    console.log(`[UserStatus] MATCH FOUND for ${userEmail} via hardcoded ELITE override`);
    return true;
  }
  console.log(`[UserStatus] No hardcoded match for ${userEmail}`);

  try {
    const user = await executeWithRetry(async (db) => {
      return db.collection(USERS_COLLECTION).findOne({ $or: [{ _id: userEmail }, { email: userEmail }] });
    });
    if (!user) return false;
    return user.status === 'ELITE';
  } catch (error) {
    console.error('[UserStatus] Error checking Elite status from MongoDB:', error);
    return false;
  }
};

/**
 * Checks if a user has Pro status based on their email.
 * @param {string} email
 * @returns {Promise<boolean>}
 */
export const checkProStatus = async (email) => {
  if (!email) {
    console.warn('[UserStatus] checkProStatus called with null/undefined email');
    return false;
  }

  const userEmail = email.trim().toLowerCase();
  console.log(`[UserStatus] checkProStatus for: "${userEmail}"`);

  // Explicit Pro override for admin/test accounts
  if (userEmail === 'jainil11199@gmail.com' || userEmail === 'jainil224@gmail.com' || userEmail === 'jainilpatel2224@gmail.com') {
    console.log(`[UserStatus] MATCH FOUND for ${userEmail} via hardcoded 1-year PRO override`);
    return true;
  }
  console.log(`[UserStatus] No hardcoded Pro match for ${userEmail}`);

  try {
    const user = await executeWithRetry(async (db) => {
      return db.collection(USERS_COLLECTION).findOne({ $or: [{ _id: userEmail }, { email: userEmail }] });
    });

    if (!user) {
      console.log(`[UserStatus] User ${userEmail} not found in MongoDB. Defaulting to free.`);
      return false;
    }

    // Elite, Ultimate and Lifetime users are automatically Pro
    if (user.status === 'ELITE') return true;
    if (user.status === 'PRO') return true;
    if (user.status === 'ULTIMATE') return true;
    if (user.status === 'LIFETIME') return true;
    if (user.planType === 'ultimate' || user.planTier === 'ultimate') return true;
    if (user.planType === 'lifetime' || user.planTier === 'lifetime') return true;
    // Custom plan users are also considered Pro (have some paid access)
    if (user.planType === 'custom' || user.planTier === 'custom') return true;

    // Check for premium access with expiry (legacy support)
    if (user.proExpiry) {
      const expiryDate = new Date(user.proExpiry);
      if (expiryDate > new Date()) {
        console.log(`[UserStatus] ${userEmail} verified via MongoDB (expires: ${user.proExpiry})`);
        return true;
      }
      console.warn(`[UserStatus] ${userEmail} premium status EXPIRED on ${user.proExpiry}`);
    }

    return false;
  } catch (error) {
    console.error('[UserStatus] Error checking Pro status from MongoDB:', error);
    return false;
  }
};

/**
 * Reads a user's premium AI trial state.
 * @returns {Promise<{ trialCount: number, trialStartedAt: number|null }>}
 */
export const getUserTrialState = async (uid, email) => {
  try {
    const { data } = await findUserData(uid, email);
    if (!data) return { trialCount: 0, trialStartedAt: null };

    const trialCount = typeof data.premiumTrialsUsed === 'number' ? data.premiumTrialsUsed : 0;
    const trialStartedAt = readTs(data.premiumTrialStartedAt);
    return { trialCount, trialStartedAt };
  } catch (error) {
    console.error('[Trial] Error reading trial state from MongoDB:', error);
    return { trialCount: 0, trialStartedAt: null };
  }
};

/**
 * Computes whether a non-pro user may currently consume a premium AI trial.
 * @returns {Promise<{ allowed: boolean, reason: 'COUNT'|'EXPIRY'|null, remaining: number, expiresAt: number|null, trialCount: number, trialStartedAt: number|null }>}
 */
export const evaluateAiTrial = async (uid, email) => {
  const state = await getUserTrialState(uid, email);
  const { trialCount, trialStartedAt } = state;

  const now = Date.now();

  // 24h window from first trial use.
  if (trialStartedAt && now - trialStartedAt > TRIAL_WINDOW_MS) {
    const remaining = Math.max(0, MAX_FREE_AI_TRIALS - trialCount);
    return { ...state, allowed: false, reason: 'EXPIRY', remaining, expiresAt: trialStartedAt + TRIAL_WINDOW_MS };
  }

  if (trialCount >= MAX_FREE_AI_TRIALS) {
    const expiresAt = trialStartedAt ? trialStartedAt + TRIAL_WINDOW_MS : null;
    return { ...state, allowed: false, reason: 'COUNT', remaining: 0, expiresAt };
  }

  const expiresAt = trialStartedAt ? trialStartedAt + TRIAL_WINDOW_MS : null;
  return { ...state, allowed: true, reason: null, remaining: MAX_FREE_AI_TRIALS - trialCount, expiresAt };
};

/**
 * Records a premium AI trial use. First use also sets the 24h start timestamp.
 * Uses an atomic $inc + conditional update so concurrent requests can't overshoot the cap.
 * @returns {Promise<{ trialCount: number, trialStartedAt: number|null, remaining: number, expiresAt: number|null }>}
 */
export const recordPremiumTrialUse = async (uid, email) => {
  try {
    const users = await getCollection(USERS_COLLECTION);
    const emailKey = (email || '').trim().toLowerCase();

    // Resolve the target user doc id for the atomic update (prefer email key like before).
    const { data } = await findUserData(uid, email);
    const targetId = data?._id || emailKey || uid;
    if (!targetId) return { trialCount: 0, trialStartedAt: null, remaining: 0, expiresAt: null };

    const now = Date.now();

    // Atomically increment the counter only if it is below the cap.
    const updated = await users.findOneAndUpdate(
      { _id: targetId, $or: [
          { premiumTrialsUsed: { $lt: MAX_FREE_AI_TRIALS } },
          { premiumTrialsUsed: { $exists: false } },
        ] },
      [
        { $set: { updatedAt: new Date() } },
        {
          $set: {
            premiumTrialsUsed: { $min: [{ $add: [{ $ifNull: ['$premiumTrialsUsed', 0] }, 1] }, MAX_FREE_AI_TRIALS] },
            premiumTrialStartedAt: { $ifNull: ['$premiumTrialStartedAt', now] },
          },
        },
      ],
      { returnDocument: 'after', upsert: false }
    );

    const doc = updated?.value || updated;

    if (!doc) {
      // Fallback: find and update by email/uid field match.
      const filter = emailKey
        ? { $or: [{ _id: emailKey }, { email: emailKey }] }
        : { $or: [{ _id: uid }, { uid }] };
      const fallback = await users.findOneAndUpdate(
        { ...filter, $or: [
            { premiumTrialsUsed: { $lt: MAX_FREE_AI_TRIALS } },
            { premiumTrialsUsed: { $exists: false } },
          ] },
        [
          { $set: { updatedAt: new Date() } },
          {
            $set: {
              premiumTrialsUsed: { $min: [{ $add: [{ $ifNull: ['$premiumTrialsUsed', 0] }, 1] }, MAX_FREE_AI_TRIALS] },
              premiumTrialStartedAt: { $ifNull: ['$premiumTrialStartedAt', now] },
            },
          },
        ],
        { returnDocument: 'after', upsert: true }
      );
      const fDoc = fallback?.value || fallback;
      const fCount = fDoc && typeof fDoc.premiumTrialsUsed === 'number' ? fDoc.premiumTrialsUsed : 0;
      const fStarted = readTs(fDoc?.premiumTrialStartedAt) || now;
      const fExpiresAt = fStarted + TRIAL_WINDOW_MS;
      return {
        trialCount: fCount,
        trialStartedAt: fStarted,
        remaining: Math.max(0, MAX_FREE_AI_TRIALS - fCount),
        expiresAt: fExpiresAt,
      };
    }

    const count = typeof doc.premiumTrialsUsed === 'number' ? doc.premiumTrialsUsed : 0;
    const startedAt = readTs(doc.premiumTrialStartedAt) || now;
    const expiresAt = startedAt + TRIAL_WINDOW_MS;
    return { trialCount: count, trialStartedAt: startedAt, remaining: Math.max(0, MAX_FREE_AI_TRIALS - count), expiresAt };
  } catch (error) {
    console.error('[Trial] Error recording premium trial use:', error);
    throw error;
  }
};

/* ==========================================================================
 * Plan-based AI credits
 * ======================================================================== */

const startOfUtcDay = (ts) => {
    const d = new Date(ts);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
};

const startOfUtcMonth = (ts) => {
    const d = new Date(ts);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
};

const nextMonthStart = (ts) => {
    const d = new Date(ts);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
};

const asFinite = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
};

const resolveCreditUserId = (data, uid, email) =>
    String(data?._id || String(email || '').trim().toLowerCase() || uid || '');

const newCreditUserSeed = (email) => ({
    email: String(email || '').trim().toLowerCase(),
    planTier: 'free',
    status: 'FREE',
    planType: 'free',
    createdAt: new Date(),
});

const getCreditPolicy = (data, email) => {
    const normalized = String(email || '').trim().toLowerCase();
    if (UNLIMITED_CREDIT_EMAILS.has(normalized)) {
        return { tier: 'elite', unlimited: true, daily: -1, monthly: -1 };
    }
    if (data?.status === 'ELITE' || data?.planType === 'custom' || data?.planTier === 'custom') {
        return { tier: data?.status === 'ELITE' ? 'elite' : 'custom', unlimited: true, daily: -1, monthly: -1 };
    }

    const plan = data?.planType || data?.planTier || 'free';
    if (data?.status === 'LIFETIME' || plan === 'lifetime') {
        return { tier: 'ultimate', unlimited: false, daily: 0, monthly: AI_CREDITS.ultimateMonthly };
    }
    if (data?.status === 'ULTIMATE' || plan === 'ultimate') {
        return { tier: 'ultimate', unlimited: false, daily: 0, monthly: AI_CREDITS.ultimateMonthly };
    }
    if (data?.status === 'PRO' || plan === 'pro') {
        return { tier: 'pro', unlimited: false, daily: AI_CREDITS.proDaily, monthly: AI_CREDITS.proMonthly };
    }
    if (data?.proExpiry && new Date(data.proExpiry).getTime() > Date.now()) {
        return { tier: 'pro', unlimited: false, daily: AI_CREDITS.proDaily, monthly: AI_CREDITS.proMonthly };
    }
    return { tier: 'free', unlimited: false, daily: AI_CREDITS.freeDaily, monthly: 0 };
};

export const getUserCreditState = async (uid, email) => {
    const { data } = await findUserData(uid, email);
    const policy = getCreditPolicy(data, email);
    const now = Date.now();

    if (!data) {
        return {
            data: null,
            policy,
            now,
            dailyStart: null,
            monthlyStart: null,
            dailyExpired: true,
            monthlyExpired: true,
            dailyUsed: 0,
            monthlyUsed: 0,
            purchasedCredits: 0,
            purchasedExpiry: null,
        };
    }

    const rawDailyStart = readTs(data.aiDailyWindowStart);
    const rawMonthlyStart = readTs(data.aiMonthlyWindowStart);
    const rawPurchasedExpiry = readTs(data.aiCreditPurchasedExpiry);
    const dailyStart = Number.isFinite(rawDailyStart) ? rawDailyStart : null;
    const monthlyStart = Number.isFinite(rawMonthlyStart) ? rawMonthlyStart : null;
    const purchasedExpiry = Number.isFinite(rawPurchasedExpiry) ? rawPurchasedExpiry : null;
    const dailyExpired = !dailyStart || startOfUtcDay(dailyStart) !== startOfUtcDay(now);
    const monthlyExpired = !monthlyStart || startOfUtcMonth(monthlyStart) !== startOfUtcMonth(now);
    const purchasedBalance = Math.max(0, Math.floor(asFinite(data.aiCreditPurchasedBalance)));
    const purchasedCredits = purchasedBalance > 0 && (!purchasedExpiry || purchasedExpiry > now) ? purchasedBalance : 0;

    return {
        data,
        policy,
        now,
        dailyStart,
        monthlyStart,
        dailyExpired,
        monthlyExpired,
        dailyUsed: dailyExpired ? 0 : Math.max(0, Math.floor(asFinite(data.aiDailyUsed))),
        monthlyUsed: monthlyExpired ? 0 : Math.max(0, Math.floor(asFinite(data.aiMonthlyUsed))),
        purchasedCredits,
        purchasedExpiry,
    };
};

/**
 * Computes available AI credits for a user. Plan credits reset by UTC day/month;
 * purchased credits are consumed first and expire after 30 days.
 */
export const evaluateAiCreditUse = async (uid, email) => {
    const state = await getUserCreditState(uid, email);
    const { policy } = state;

    if (policy.unlimited) {
        return {
            allowed: true,
            unlimited: true,
            tier: policy.tier,
            remaining: -1,
            reason: null,
            expiresAt: null,
            dailyLimit: -1,
            monthlyLimit: -1,
            dailyUsed: state.dailyUsed,
            monthlyUsed: state.monthlyUsed,
            dailyRemaining: -1,
            monthlyRemaining: -1,
            purchasedRemaining: state.purchasedCredits,
            dailyExpired: state.dailyExpired,
            dailyStart: state.dailyStart,
            now: state.now,
            userId: resolveCreditUserId(state.data, uid, email),
        };
    }

    const dailyLimit = policy.daily;
    const monthlyLimit = policy.monthly;
    const dailyRemaining = dailyLimit > 0 ? Math.max(0, dailyLimit - state.dailyUsed) : -1;
    const monthlyRemaining = monthlyLimit > 0 ? Math.max(0, monthlyLimit - state.monthlyUsed) : -1;
    const planRemaining = (dailyLimit > 0 ? dailyRemaining : 0) + (monthlyLimit > 0 ? monthlyRemaining : 0);
    const remaining = planRemaining + state.purchasedCredits;

    const purchasedExpired = asFinite(state.data?.aiCreditPurchasedBalance) > 0
        && state.purchasedExpiry
        && state.purchasedExpiry <= state.now;
    const reason = remaining > 0 ? null : (purchasedExpired ? 'EXPIRY' : 'COUNT');

    const expiresAt = state.purchasedCredits > 0
        ? state.purchasedExpiry
        : dailyLimit > 0 && state.dailyStart
            ? state.dailyStart + DAY_MS
            : monthlyLimit > 0 && state.monthlyStart
                ? nextMonthStart(state.monthlyStart)
                : null;

    return {
        allowed: remaining > 0,
        unlimited: false,
        tier: policy.tier,
        remaining,
        reason,
        expiresAt,
        dailyLimit,
        monthlyLimit,
        dailyUsed: state.dailyUsed,
        monthlyUsed: state.monthlyUsed,
        dailyRemaining,
        monthlyRemaining,
        purchasedRemaining: state.purchasedCredits,
        dailyExpired: state.dailyExpired,
        dailyStart: state.dailyStart,
        now: state.now,
        userId: resolveCreditUserId(state.data, uid, email),
    };
};

/** Consumes one credit: purchased balance first, then daily, then monthly. */
export const recordAiCreditUse = async (uid, email) => {
    const before = await evaluateAiCreditUse(uid, email);
    if (!before.allowed) return { ...before, recorded: false };

    const targetId = before.userId;
    if (!targetId) return { ...before, recorded: false };

    const users = await getCollection(USERS_COLLECTION);
    const now = new Date(before.now);
    const seed = newCreditUserSeed(email);

    if (before.unlimited) {
        await users.updateOne(
            { _id: targetId },
            {
                $inc: { aiTotalCreditsUsed: 1 },
                $set: { updatedAt: now },
                $setOnInsert: seed,
            },
            { upsert: true }
        );
        return { ...before, recorded: true };
    }

    // Purchased credits are consumed first so top-ups are never stranded
    // behind plan credits that reset on a schedule.
    if (before.purchasedRemaining > 0) {
        const updated = await users.findOneAndUpdate(
            {
                _id: targetId,
                aiCreditPurchasedBalance: { $gt: 0 },
                $or: [
                    { aiCreditPurchasedExpiry: { $gt: now } },
                    { aiCreditPurchasedExpiry: { $exists: false } },
                    { aiCreditPurchasedExpiry: null },
                ],
            },
            {
                $inc: { aiCreditPurchasedBalance: -1, aiTotalCreditsUsed: 1 },
                $set: { updatedAt: now },
            },
            { returnDocument: 'after', upsert: false }
        );
        if (updated?.value || updated) {
            return { ...(await evaluateAiCreditUse(uid, email)), recorded: true };
        }
    }

    if (before.dailyLimit > 0 && before.dailyUsed < before.dailyLimit) {
        await users.updateOne(
            {
                _id: targetId,
                ...(before.dailyExpired ? {} : { $or: [{ aiDailyUsed: { $lt: before.dailyLimit } }, { aiDailyUsed: { $exists: false } }] }),
            },
            before.dailyExpired
                ? {
                    $set: { aiDailyUsed: 1, aiDailyWindowStart: now, updatedAt: now },
                    $inc: { aiTotalCreditsUsed: 1 },
                    $setOnInsert: seed,
                }
                : {
                    $inc: { aiDailyUsed: 1, aiTotalCreditsUsed: 1 },
                    $set: { aiDailyWindowStart: now, updatedAt: now },
                },
            { upsert: before.dailyExpired }
        );
        return { ...(await evaluateAiCreditUse(uid, email)), recorded: true };
    }

    if (before.monthlyLimit > 0 && before.monthlyUsed < before.monthlyLimit) {
        const state = await getUserCreditState(uid, email);
        await users.updateOne(
            {
                _id: targetId,
                ...(state.monthlyExpired ? {} : { $or: [{ aiMonthlyUsed: { $lt: before.monthlyLimit } }, { aiMonthlyUsed: { $exists: false } }] }),
            },
            state.monthlyExpired
                ? {
                    $set: { aiMonthlyUsed: 1, aiMonthlyWindowStart: now, updatedAt: now },
                    $inc: { aiTotalCreditsUsed: 1 },
                    $setOnInsert: seed,
                }
                : {
                    $inc: { aiMonthlyUsed: 1, aiTotalCreditsUsed: 1 },
                    $set: { aiMonthlyWindowStart: now, updatedAt: now },
                },
            { upsert: state.monthlyExpired }
        );
        return { ...(await evaluateAiCreditUse(uid, email)), recorded: true };
    }

    return { ...before, recorded: false };
};

/* ==========================================================================
 * Profile
 * ======================================================================== */

/** Lowercases and trims a raw username so uniqueness is case-insensitive. */
export const normalizeUsername = (value) => String(value ?? '').trim().toLowerCase();

/** Lowercases and trims a display name so uniqueness is case-insensitive. */
export const normalizeDisplayName = (value) => String(value ?? '').trim().toLowerCase();

/**
 * Reduces a stored user document to the subset that is safe to expose.
 * @param {object|null} doc
 * @param {{ uid?: string, email?: string }} [fallback]
 */
const sanitizeProfile = (doc, fallback = {}) => ({
  uid: doc?.uid || fallback.uid || null,
  email: doc?.email || fallback.email || null,
  username: doc?.username || null,
  displayName: doc?.displayName || fallback.displayName || null,
  avatarUrl: doc?.avatarUrl || null,
  avatarPublicId: doc?.avatarPublicId || null,
  planTier: doc?.planTier || (doc?.status ? String(doc.status).toLowerCase() : 'free'),
  status: doc?.status || 'FREE',
  createdAt: doc?.createdAt || null,
  profileUpdatedAt: doc?.profileUpdatedAt || null,
});

/**
 * Creates the unique (sparse) index that enforces case-insensitive username
 * uniqueness. Migrates away from the legacy index on the raw `username` field
 * and backfills `usernameLower` for pre-existing documents.
 * Idempotent; safe to call on every boot.
 * @returns {Promise<boolean>}
 */
export const ensureProfileIndexes = async () => {
  try {
    const users = await getCollection(USERS_COLLECTION);

    await users.dropIndex(LEGACY_USERNAME_INDEX).catch(() => {});

    await users
      .createIndex({ usernameLower: 1 }, { unique: true, sparse: true, name: 'usernameLower_1' })
      .catch(async (error) => {
        if (error?.code === 85) return;
        throw error;
      });

    // Display names are unique case-insensitively too, but optional. A sparse
    // index on the lowercased key lets legacy users without a key coexist.
    await users
      .createIndex({ displayNameLower: 1 }, { unique: true, sparse: true, name: 'displayNameLower_1' })
      .catch(async (error) => {
        if (error?.code === 85) return;
        // Existing duplicate display names would block index creation. Log and
        // continue so boot succeeds; the app-level check still enforces 409.
        console.warn('[Profile] Could not create display-name index:', error.message);
      });

    await backfillUsernameLower(users);
    await backfillDisplayNameLower(users);
    return true;
  } catch (error) {
    console.warn('[Profile] Could not ensure username index:', error.message);
    return false;
  }
};

/** Populates `displayNameLower` on documents saved before case-insensitive keys. */
const backfillDisplayNameLower = async (users) => {
  const missing = await users
    .find(
      { displayName: { $type: 'string' }, displayNameLower: { $exists: false } },
      { projection: { _id: 1, displayName: 1 } }
    )
    .toArray()
    .catch(() => []);

  for (const doc of missing) {
    const displayNameLower = normalizeDisplayName(doc.displayName);
    if (!displayNameLower) continue;
    // Skip documents whose name is already owned by another account so a
    // legacy duplicate cannot make the unique index unbootable.
    await users
      .updateOne({ _id: doc._id }, { $set: { displayNameLower } })
      .catch(() => {});
  }
};

/** Populates `usernameLower` on documents saved before case-insensitive keys. */
const backfillUsernameLower = async (users) => {
  const missing = await users
    .find(
      { username: { $type: 'string' }, usernameLower: { $exists: false } },
      { projection: { _id: 1, username: 1 } }
    )
    .toArray()
    .catch(() => []);

  for (const doc of missing) {
    await users
      .updateOne({ _id: doc._id }, { $set: { usernameLower: normalizeUsername(doc.username) } })
      .catch(() => {});
  }
};

/**
 * Reads a user's profile.
 * @returns {Promise<object>}
 */
export const getUserProfile = async (uid, email) => {
  const { data } = await findUserData(uid, email);
  return sanitizeProfile(data, { uid, email: (email || '').toLowerCase() });
};

/**
 * Checks whether a username can be claimed. A user may "keep" their own handle.
 * @returns {Promise<{ available: boolean, reason?: string }>}
 */
export const isUsernameAvailable = async (handle, { uid, email } = {}) => {
  const username = String(handle ?? '').trim();
  if (!USERNAME_RE.test(username)) return { available: false, reason: 'INVALID' };

  const users = await getCollection(USERS_COLLECTION);
  const existing = await users.findOne(
    { usernameLower: normalizeUsername(username) },
    { projection: { _id: 1 } }
  );
  if (!existing) return { available: true };

  const { data } = await findUserData(uid, email);
  if (data && String(existing._id) === String(data._id)) return { available: true };
  return { available: false, reason: 'TAKEN' };
};

/**
 * Checks whether a display name can be claimed. A user may "keep" their own.
 * @returns {Promise<{ available: boolean, reason?: string }>}
 */
export const isDisplayNameAvailable = async (name, { uid, email } = {}) => {
  const displayName = String(name ?? '').trim();
  if (!displayName || displayName.length > DISPLAY_NAME_MAX) {
    return { available: false, reason: 'INVALID' };
  }

  const users = await getCollection(USERS_COLLECTION);
  const existing = await users.findOne(
    { displayNameLower: normalizeDisplayName(displayName) },
    { projection: { _id: 1 } }
  );
  if (!existing) return { available: true };

  const { data } = await findUserData(uid, email);
  if (data && String(existing._id) === String(data._id)) return { available: true };
  return { available: false, reason: 'TAKEN' };
};

/**
 * Applies validated profile changes and returns the fresh profile.
 * Only `displayName`, `username` and `avatarUrl`/`avatarPublicId` are writable.
 * @returns {Promise<object>}
 */
export const updateUserProfile = async (uid, email, updates = {}) => {
  const emailKey = (email || '').trim().toLowerCase();
  const { data } = await findUserData(uid, email);
  const targetId = data?._id || emailKey || uid;
  if (!targetId) throw new ProfileError('Could not resolve the user account', 'NO_USER', 400);

  const users = await getCollection(USERS_COLLECTION);
  const now = new Date();
  const set = { updatedAt: now, profileUpdatedAt: now };

  if (updates.displayName !== undefined) {
    const displayName = String(updates.displayName || '').trim();
    if (!displayName) throw new ProfileError('Name cannot be empty', 'INVALID_NAME');
    if (displayName.length > DISPLAY_NAME_MAX) {
      throw new ProfileError(`Name must be ${DISPLAY_NAME_MAX} characters or fewer`, 'INVALID_NAME');
    }
    const displayNameLower = normalizeDisplayName(displayName);
    const clash = await users.findOne({ displayNameLower }, { projection: { _id: 1 } });
    if (clash && String(clash._id) !== String(targetId)) {
      throw new ProfileError(
        'This display name is already taken by another user',
        'DISPLAY_NAME_TAKEN',
        409
      );
    }
    set.displayName = displayName;
    set.displayNameLower = displayNameLower;
  }

  if (updates.username !== undefined && updates.username !== null && String(updates.username).trim() !== '') {
    const username = String(updates.username).trim();
    if (!USERNAME_RE.test(username)) {
      throw new ProfileError(USERNAME_RULE_MESSAGE, 'INVALID_USERNAME');
    }
    const usernameLower = normalizeUsername(username);
    const clash = await users.findOne({ usernameLower }, { projection: { _id: 1 } });
    if (clash && String(clash._id) !== String(targetId)) {
      throw new ProfileError('This username is already taken by another user', 'USERNAME_TAKEN', 409);
    }
    set.username = username;
    set.usernameLower = usernameLower;
  }

  if (updates.avatarUrl !== undefined) {
    if (updates.avatarUrl === null || updates.avatarUrl === '') {
      set.avatarUrl = null;
      set.avatarPublicId = null;
    } else if (isOwnCloudinaryUrl(updates.avatarUrl)) {
      set.avatarUrl = updates.avatarUrl;
      set.avatarPublicId =
        typeof updates.avatarPublicId === 'string' && updates.avatarPublicId
          ? updates.avatarPublicId
          : data?.avatarPublicId || null;
    } else {
      throw new ProfileError('Avatar must be an image hosted by Cloudinary', 'INVALID_AVATAR_URL');
    }
  }

  try {
    if (!data) {
      await users.updateOne(
        { _id: targetId },
        { $set: { _id: targetId, email: emailKey, uid, planTier: 'free', status: 'FREE', createdAt: now, ...set } },
        { upsert: true }
      );
    } else {
      await users.updateOne({ _id: targetId }, { $set: set });
    }
  } catch (error) {
    // A concurrent write can win the race between the pre-check and this write.
    if (error?.code === 11000) {
      if (set.displayNameLower !== undefined) {
        throw new ProfileError(
          'This display name is already taken by another user',
          'DISPLAY_NAME_TAKEN',
          409
        );
      }
      if (set.usernameLower !== undefined) {
        throw new ProfileError('This username is already taken by another user', 'USERNAME_TAKEN', 409);
      }
    }
    throw error;
  }

  const fresh = await users.findOne({ _id: targetId });
  return sanitizeProfile(fresh, { uid, email: emailKey });
};
