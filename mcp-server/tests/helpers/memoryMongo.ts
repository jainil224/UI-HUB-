export const memState = {
  collections: new Map<string, Map<string, any>>(),
  indexes: [] as Array<{ collection: string; keys: any; options: any }>,
  failUsersFind: false,
  failSessionsFind: false,
  failPing: false,
  seq: 0,
};

export function resetMemoryDb(): void {
  memState.collections.clear();
  memState.indexes.length = 0;
  memState.failUsersFind = false;
  memState.failSessionsFind = false;
  memState.failPing = false;
  memState.seq = 0;
}

function clone<T>(v: T): T {
  return v === null || v === undefined ? v : structuredClone(v);
}

function numOrTime(v: any): any {
  if (v instanceof Date) return v.getTime();
  if (v && typeof v === 'object' && typeof v.toHexString === 'function') return v.toHexString();
  return v;
}

function eqVal(a: any, b: any): boolean {
  if (a instanceof Date || b instanceof Date) return numOrTime(a) === numOrTime(b);
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  return a === b;
}

function cmpVal(a: any, b: any): number {
  const na = numOrTime(a);
  const nb = numOrTime(b);
  if (na < nb) return -1;
  if (na > nb) return 1;
  return 0;
}

function isOpObject(cond: any): boolean {
  if (!cond || typeof cond !== 'object' || cond instanceof Date || Array.isArray(cond)) return false;
  return Object.keys(cond).some((k) => k.startsWith('$'));
}

function matchCondition(val: any, cond: any): boolean {
  if (isOpObject(cond)) {
    for (const [op, arg] of Object.entries(cond)) {
      switch (op) {
        case '$gt': if (!(cmpVal(val, arg) > 0)) return false; break;
        case '$gte': if (!(cmpVal(val, arg) >= 0)) return false; break;
        case '$lt': if (!(cmpVal(val, arg) < 0)) return false; break;
        case '$lte': if (!(cmpVal(val, arg) <= 0)) return false; break;
        case '$ne': if (eqVal(val, arg)) return false; break;
        case '$eq': if (!eqVal(val, arg)) return false; break;
        case '$in': if (!Array.isArray(arg) || !arg.some((v) => eqVal(val, v))) return false; break;
        case '$nin': if (Array.isArray(arg) && arg.some((v) => eqVal(val, v))) return false; break;
        case '$exists': if ((val !== undefined) !== Boolean(arg)) return false; break;
        default: return false;
      }
    }
    return true;
  }
  return eqVal(val, cond);
}

export function matchesFilter(doc: any, filter: Record<string, any> = {}): boolean {
  if (!filter || Object.keys(filter).length === 0) return true;
  for (const [key, cond] of Object.entries(filter)) {
    if (key === '$or') {
      if (!Array.isArray(cond) || !cond.some((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (key === '$and') {
      if (!Array.isArray(cond) || !cond.every((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (!matchCondition(doc?.[key], cond)) return false;
  }
  return true;
}
function applyUpdate(doc: any, update: Record<string, any>): void {
  if (update.$set) {
    for (const [k, v] of Object.entries(update.$set)) doc[k] = clone(v);
  }
  if (update.$inc) {
    for (const [k, v] of Object.entries(update.$inc)) doc[k] = (Number(doc[k]) || 0) + Number(v);
  }
  if (update.$unset) {
    for (const k of Object.keys(update.$unset)) delete doc[k];
  }
}

const UNIQUE_FIELDS = ['device_code_hash', 'user_code_hash', 'token_hash', 'key_hash'];

function collMap(name: string): Map<string, any> {
  let m = memState.collections.get(name);
  if (!m) {
    m = new Map();
    memState.collections.set(name, m);
  }
  return m;
}

function assertNotFailing(name: string): void {
  if (name === 'users' && memState.failUsersFind) throw new Error('simulated users DB failure');
  if (name === 'cli_sessions' && memState.failSessionsFind) throw new Error('simulated sessions DB failure');
}

function makeCollection(name: string) {
  return {
    async insertOne(doc: any) {
      const m = collMap(name);
      const id = doc._id !== undefined && doc._id !== null ? String(doc._id) : `gen_${++memState.seq}`;
      if (m.has(id)) throw { code: 11000, message: 'E11000 duplicate _id' };
      for (const field of UNIQUE_FIELDS) {
        if (doc[field] !== undefined) {
          for (const existing of m.values()) {
            if (existing[field] === doc[field]) throw { code: 11000, message: `E11000 duplicate ${field}` };
          }
        }
      }
      const stored = { ...clone(doc), _id: doc._id !== undefined && doc._id !== null ? doc._id : id };
      m.set(String(stored._id), stored);
      return { acknowledged: true, insertedId: stored._id };
    },

    async findOne(filter: Record<string, any> = {}) {
      assertNotFailing(name);
      for (const d of collMap(name).values()) {
        if (matchesFilter(d, filter)) return clone(d);
      }
      return null;
    },

    find(filter: Record<string, any> = {}) {
      const sortSpec: Array<[string, number]> = [];
      let limitN: number | null = null;
      let skipN = 0;
      const cursor: any = {
        sort(spec: Record<string, number>) {
          for (const [k, dir] of Object.entries(spec || {})) sortSpec.push([k, Number(dir)]);
          return cursor;
        },
        limit(n: number) { limitN = n; return cursor; },
        skip(n: number) { skipN = n; return cursor; },
        project() { return cursor; },
        async toArray() {
          assertNotFailing(name);
          const rows = Array.from(collMap(name).values()).filter((d) => matchesFilter(d, filter)).map(clone);
          if (sortSpec.length) {
            rows.sort((a, b) => {
              for (const [k, dir] of sortSpec) {
                const c = cmpVal(a[k], b[k]);
                if (c !== 0) return dir < 0 ? -c : c;
              }
              return 0;
            });
          }
          const sliced = rows.slice(skipN, limitN !== null && limitN > 0 ? skipN + limitN : undefined);
          return sliced;
        },
        then(resolve: any, reject: any) {
          return cursor.toArray().then(resolve, reject);
        },
      };
      return cursor;
    },

    async countDocuments(filter: Record<string, any> = {}) {
      assertNotFailing(name);
      let count = 0;
      for (const d of collMap(name).values()) if (matchesFilter(d, filter)) count++;
      return count;
    },

    async updateOne(filter: Record<string, any>, update: Record<string, any>, options?: any) {
      const m = collMap(name);
      for (const [id, d] of m.entries()) {
        if (matchesFilter(d, filter)) {
          applyUpdate(d, update);
          m.set(id, d);
          return { acknowledged: true, matchedCount: 1, modifiedCount: 1 };
        }
      }
      if (options?.upsert) {
        const base: any = {};
        for (const [k, v] of Object.entries(filter)) if (!k.startsWith('$') && (typeof v !== 'object' || v instanceof Date)) base[k] = v;
        applyUpdate(base, update);
        if (base._id === undefined) base._id = `gen_${++memState.seq}`;
        m.set(String(base._id), base);
        return { acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedId: base._id };
      }
      return { acknowledged: true, matchedCount: 0, modifiedCount: 0 };
    },

    async updateMany(filter: Record<string, any>, update: Record<string, any>) {
      let modified = 0;
      for (const d of collMap(name).values()) {
        if (matchesFilter(d, filter)) { applyUpdate(d, update); modified++; }
      }
      return { acknowledged: true, matchedCount: modified, modifiedCount: modified };
    },

    // Synchronous body so filter-match + mutation is an atomic compare-and-swap.
    async findOneAndUpdate(filter: Record<string, any>, update: Record<string, any>, options?: any) {
      assertNotFailing(name);
      const m = collMap(name);
      for (const [id, d] of m.entries()) {
        if (matchesFilter(d, filter)) {
          const before = clone(d);
          applyUpdate(d, update);
          m.set(id, d);
          return options?.returnDocument === 'before' ? before : clone(d);
        }
      }
      return null;
    },

    async deleteOne(filter: Record<string, any>) {
      const m = collMap(name);
      for (const [id, d] of m.entries()) {
        if (matchesFilter(d, filter)) { m.delete(id); return { acknowledged: true, deletedCount: 1 }; }
      }
      return { acknowledged: true, deletedCount: 0 };
    },

    async deleteMany(filter: Record<string, any>) {
      const m = collMap(name);
      let count = 0;
      for (const [id, d] of Array.from(m.entries())) {
        if (matchesFilter(d, filter)) { m.delete(id); count++; }
      }
      return { acknowledged: true, deletedCount: count };
    },

    async createIndex(keys: any, options: any = {}) {
      memState.indexes.push({ collection: name, keys, options });
      return `${name}_idx_${memState.indexes.length}`;
    },
  };
}

export async function getCollection(name: string) {
  return makeCollection(name);
}

export async function getDb() {
  return {
    collection: (name: string) => makeCollection(name),
    command: async (_cmd: any) => {
      if (memState.failPing) throw new Error('simulated mongo ping failure');
      return { ok: 1 };
    },
  };
}

export async function getClient() {
  return {};
}

export function seedDoc(collection: string, doc: Record<string, any>): void {
  const m = collMap(collection);
  const id = doc._id !== undefined ? String(doc._id) : `seed_${++memState.seq}`;
  m.set(id, clone({ ...doc, _id: doc._id !== undefined ? doc._id : id }));
}

export function allDocs(collection: string): any[] {
  return Array.from(collMap(collection).values());
}

export function mutateDocs(collection: string, predicate: (d: any) => boolean, mutator: (d: any) => void): void {
  for (const d of collMap(collection).values()) {
    if (predicate(d)) mutator(d);
  }
}