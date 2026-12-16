import type { StateCreator } from "zustand";
import type { AppState, SettingsActions } from "./types";
import { emptyData } from "./defaults";
import { nowIso } from "@/utils/dateHelpers";
import { uid } from "@/lib/utils";

const MAX_ACTIVITY = 1000;

export const createSettingsSlice: StateCreator<AppState, [], [], SettingsActions> = (set, get) => ({
  updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
  addCustomCategory: (name) => {
    const n = name.trim();
    if (!n || get().settings.customCategories.includes(n)) return;
    set((s) => ({ settings: { ...s.settings, customCategories: [...s.settings.customCategories, n] } }));
  },
  removeCustomCategory: (name) =>
    set((s) => ({
      settings: { ...s.settings, customCategories: s.settings.customCategories.filter((c) => c !== name) },
      projectProgress: Object.fromEntries(
        Object.entries(s.projectProgress).map(([k, v]) => [k, { ...v, extraCategories: v.extraCategories.filter((c) => c !== name) }]),
      ),
    })),
  addCustomProject: (p) => set((s) => ({ settings: { ...s.settings, customProjects: [...s.settings.customProjects, p] } })),
  removeCustomProject: (id) =>
    set((s) => {
      const pp = { ...s.projectProgress };
      delete pp[id];
      const subs = { ...s.submissions };
      delete subs[id];
      return {
        settings: { ...s.settings, customProjects: s.settings.customProjects.filter((p) => p.id !== id) },
        projectProgress: pp,
        submissions: subs,
      };
    }),
  addCustomTechnology: (t) => set((s) => ({ settings: { ...s.settings, customTechnologies: [...s.settings.customTechnologies, t] } })),
  removeCustomTechnology: (id) =>
    set((s) => {
      const tp = { ...s.techProgress };
      delete tp[id];
      return {
        settings: { ...s.settings, customTechnologies: s.settings.customTechnologies.filter((t) => t.id !== id) },
        techProgress: tp,
      };
    }),
  replaceAll: (data) => set({ ...emptyData(), ...data, settings: { ...emptyData().settings, ...data.settings } }),
  resetAll: () => set({ ...emptyData(), settings: { ...emptyData().settings, theme: get().settings.theme } }),
  logActivity: (type, label, refId, href) =>
    set((s) => ({ activity: [{ id: uid("evt"), at: nowIso(), type, label, refId, href }, ...s.activity].slice(0, MAX_ACTIVITY) })),
});
