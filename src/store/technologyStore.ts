import type { StateCreator } from "zustand";
import type { AppState, TechActions } from "./types";
import type { TechProgress } from "@/types/progress";
import { defaultTechProgress } from "./defaults";
import { nowIso } from "@/utils/dateHelpers";
import { uid } from "@/lib/utils";

export const createTechnologySlice: StateCreator<AppState, [], [], TechActions> = (set, get) => {
  const getT = (id: string): TechProgress => get().techProgress[id] ?? defaultTechProgress();
  const putT = (id: string, t: TechProgress) =>
    set((s) => ({ techProgress: { ...s.techProgress, [id]: { ...t, updatedAt: nowIso() } } }));

  return {
    setTechStatus: (techId, status, name, reason) => {
      const t = getT(techId);
      if (t.status === status) return;
      const now = nowIso();
      putT(techId, {
        ...t,
        status,
        masteredAt: status === "mastered" ? now : undefined,
        history: [...t.history, { at: now, from: t.status, to: status, reason }],
      });
      if (status === "mastered") get().logActivity("tech_mastered", `Mastered ${name}`, techId, `/technologies/${techId}`);
      else get().logActivity("tech_status", `${name} → ${status.replace("_", " ")}`, techId, `/technologies/${techId}`);
    },
    passAssessment: (techId, name) => {
      const t = getT(techId);
      const now = nowIso();
      putT(techId, {
        ...t,
        status: "mastered",
        masteredAt: now,
        assessmentPassedAt: now,
        history: [...t.history, { at: now, from: t.status, to: "mastered", reason: "Passed mastery assessment" }],
      });
      get().logActivity("tech_mastered", `Mastered ${name} (assessment passed)`, techId, `/technologies/${techId}`);
    },
    addTechChecklistItem: (techId, text) => {
      const t = getT(techId);
      putT(techId, { ...t, checklist: [...t.checklist, { id: uid("chk"), text, done: false }] });
    },
    toggleTechChecklistItem: (techId, itemId) => {
      const t = getT(techId);
      putT(techId, {
        ...t,
        checklist: t.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done, doneAt: !c.done ? nowIso() : undefined } : c)),
      });
    },
    editTechChecklistItem: (techId, itemId, text) => {
      const t = getT(techId);
      putT(techId, { ...t, checklist: t.checklist.map((c) => (c.id === itemId ? { ...c, text } : c)) });
    },
    removeTechChecklistItem: (techId, itemId) => {
      const t = getT(techId);
      putT(techId, { ...t, checklist: t.checklist.filter((c) => c.id !== itemId) });
    },
    setTechNotes: (techId, notes) => putT(techId, { ...getT(techId), notes }),
    addTechConcept: (techId, concept) => {
      const t = getT(techId);
      if (t.concepts.includes(concept)) return;
      putT(techId, { ...t, concepts: [...t.concepts, concept] });
    },
    removeTechConcept: (techId, concept) => {
      const t = getT(techId);
      putT(techId, { ...t, concepts: t.concepts.filter((c) => c !== concept) });
    },
  };
};
