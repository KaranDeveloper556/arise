import type { StateStorage } from "zustand/middleware";

export const STORAGE_KEY = "arise-engineering-tracker";
export const STORAGE_VERSION = 1;

const memory = new Map<string, string>();

/** localStorage with an in-memory fallback (private mode, sandboxed iframes, quota errors). */
export const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memory.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    memory.set(name, value);
    try {
      window.localStorage.setItem(name, value);
    } catch {
      /* quota or blocked: memory copy still holds the session */
    }
  },
  removeItem: (name) => {
    memory.delete(name);
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* ignore */
    }
  },
};

export function storageAvailable(): boolean {
  try {
    const k = "__arise_probe__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export function storageBytes(): number {
  try {
    return (window.localStorage.getItem(STORAGE_KEY) ?? "").length;
  } catch {
    return 0;
  }
}
