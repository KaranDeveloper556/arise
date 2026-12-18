import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AppState } from "./types";
import type { PersistedData } from "@/types/progress";
import { emptyData } from "./defaults";
import { createProjectSlice } from "./projectStore";
import { createTechnologySlice } from "./technologyStore";
import { createCollectionsSlice } from "./collectionsStore";
import { createSettingsSlice } from "./settingsStore";
import { safeStorage, STORAGE_KEY, STORAGE_VERSION } from "@/services/storageService";

export const PERSISTED_KEYS: (keyof PersistedData)[] = [
  "projectProgress",
  "flagshipProgress",
  "submissions",
  "techProgress",
  "learning",
  "journal",
  "goals",
  "challenges",
  "resources",
  "interviewQuestions",
  "interviewAttempts",
  "activity",
  "settings",
];

export function pickPersisted(s: AppState): PersistedData {
  const out = {} as Record<string, unknown>;
  for (const k of PERSISTED_KEYS) out[k] = s[k];
  return out as unknown as PersistedData;
}

/**
 * One persisted store composed from domain slices. Only personal progress is persisted;
 * static project/technology definitions come from src/data and are referenced by stable ids,
 * so updating definitions never touches your progress.
 */
export const useAppStore = create<AppState>()(
  persist(
    (...a) => ({
      ...emptyData(),
      ...createProjectSlice(...a),
      ...createTechnologySlice(...a),
      ...createCollectionsSlice(...a),
      ...createSettingsSlice(...a),
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => pickPersisted(s),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PersistedData>;
        const base = emptyData();
        return {
          ...current,
          ...base,
          ...p,
          settings: { ...base.settings, ...(p.settings ?? {}) },
        };
      },
    },
  ),
);

export type { AppState, WorkKind } from "./types";
