const DB_NAME = 'iroko-admin';
const STORE_NAME = 'kv';
const DRAFT_KEY = 'content.draft.v1';
const LOCAL_DRAFT_KEY = 'iroko.content.draft.v1';

type IdbResult = 'idb' | 'local' | 'failed';

const hasIndexedDb = () => typeof indexedDB !== 'undefined';

const openDb = () =>
  new Promise<IDBDatabase | null>((resolve) => {
    if (!hasIndexedDb()) {
      resolve(null);
      return;
    }
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

const idbGet = (db: IDBDatabase) =>
  new Promise<unknown>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const request = tx.objectStore(STORE_NAME).get(DRAFT_KEY);
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

const idbPut = (db: IDBDatabase, value: unknown) =>
  new Promise<boolean>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, DRAFT_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
      tx.onabort = () => resolve(false);
    } catch {
      resolve(false);
    }
  });

const idbDelete = (db: IDBDatabase) =>
  new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(DRAFT_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });

const readLocal = () => {
  try {
    const raw = window.localStorage.getItem(LOCAL_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
};

const writeLocal = (value: unknown): boolean => {
  try {
    window.localStorage.setItem(LOCAL_DRAFT_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export const readDraft = async (): Promise<unknown | null> => {
  const db = await openDb();
  if (db) {
    const stored = await idbGet(db);
    db.close();
    if (stored !== null) return stored;
  }
  return readLocal();
};

export const writeDraft = async (value: unknown): Promise<IdbResult> => {
  const db = await openDb();
  if (db) {
    const ok = await idbPut(db, value);
    db.close();
    if (ok) return 'idb';
  }
  return writeLocal(value) ? 'local' : 'failed';
};

export const clearDraft = async (): Promise<void> => {
  const db = await openDb();
  if (db) {
    await idbDelete(db);
    db.close();
  }
  try {
    window.localStorage.removeItem(LOCAL_DRAFT_KEY);
  } catch {
    // ignore
  }
};

export const DRAFT_STORAGE_KEYS = { indexedDb: `${DB_NAME}/${STORE_NAME}/${DRAFT_KEY}`, localStorage: LOCAL_DRAFT_KEY };
