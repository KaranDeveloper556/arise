import type { StateCreator } from "zustand";
import type { AppState, CollectionActions } from "./types";
import { nowIso } from "@/utils/dateHelpers";
import { uid } from "@/lib/utils";

function upsert<T extends { id: string }>(list: T[], item: T): [T[], boolean] {
  const i = list.findIndex((x) => x.id === item.id);
  if (i === -1) return [[item, ...list], true];
  const next = [...list];
  next[i] = item;
  return [next, false];
}

/** Learning tracker, engineering journal, goals, challenges and resources. */
export const createCollectionsSlice: StateCreator<AppState, [], [], CollectionActions> = (set, get) => ({
  upsertLearning: (e, techName) => {
    const [learning, isNew] = upsert(get().learning, e);
    set({ learning });
    if (isNew) get().logActivity("learning_logged", `Logged ${e.minutes} min: ${e.title}${techName ? ` (${techName})` : ""}`, e.id, "/learning");
  },
  deleteLearning: (id) => set((s) => ({ learning: s.learning.filter((x) => x.id !== id) })),

  upsertJournal: (e) => {
    const [journal, isNew] = upsert(get().journal, { ...e, updatedAt: nowIso() });
    set({ journal });
    if (isNew) get().logActivity("journal_added", `Journal: ${e.title}`, e.id, "/journal");
  },
  deleteJournal: (id) => set((s) => ({ journal: s.journal.filter((x) => x.id !== id) })),

  upsertGoal: (g) => set((s) => ({ goals: upsert(s.goals, g)[0] })),
  deleteGoal: (id) => set((s) => ({ goals: s.goals.filter((x) => x.id !== id) })),
  completeGoal: (id, done) => {
    const g = get().goals.find((x) => x.id === id);
    if (!g) return;
    set((s) => ({ goals: s.goals.map((x) => (x.id === id ? { ...x, completedAt: done ? nowIso() : undefined } : x)) }));
    if (done) get().logActivity("goal_completed", `Goal completed: ${g.title}`, id, "/goals");
  },
  adjustGoal: (id, delta) =>
    set((s) => ({
      goals: s.goals.map((x) => (x.id === id ? { ...x, current: Math.max(0, Math.min(x.target, x.current + delta)) } : x)),
    })),

  upsertChallenge: (c) => {
    const prev = get().challenges.find((x) => x.id === c.id);
    const next = { ...c };
    if (c.status === "completed" && !next.completedAt) next.completedAt = nowIso().slice(0, 10);
    if (c.status !== "completed") next.completedAt = undefined;
    set((s) => ({ challenges: upsert(s.challenges, next)[0] }));
    if (c.status === "completed" && prev?.status !== "completed")
      get().logActivity("challenge_completed", `Challenge completed: ${c.title}`, c.id, "/challenges");
  },
  deleteChallenge: (id) => set((s) => ({ challenges: s.challenges.filter((x) => x.id !== id) })),

  upsertResource: (r) => {
    const [resources, isNew] = upsert(get().resources, r);
    set({ resources });
    if (isNew) get().logActivity("resource_added", `Saved resource: ${r.title}`, r.id, "/resources");
  },
  deleteResource: (id) => set((s) => ({ resources: s.resources.filter((x) => x.id !== id) })),
  setResourceStatus: (id, status) => {
    const r = get().resources.find((x) => x.id === id);
    if (!r || (r.status ?? "to_read") === status) return;
    set((s) => ({ resources: s.resources.map((x) => (x.id === id ? { ...x, status, doneAt: status === "done" ? nowIso() : undefined } : x)) }));
    if (status === "done") get().logActivity("resource_read", `Finished reading: ${r.title}`, id, "/resources");
  },

  addInterviewQuestion: (projectId, text) => {
    const t = text.trim();
    if (!t) return;
    set((s) => ({ interviewQuestions: [...s.interviewQuestions, { id: uid("iq"), projectId, text: t, createdAt: nowIso() }] }));
  },
  deleteInterviewQuestion: (id) =>
    set((s) => ({
      interviewQuestions: s.interviewQuestions.filter((q) => q.id !== id),
      interviewAttempts: s.interviewAttempts.filter((a) => a.questionId !== `custom:${id}`),
    })),
  recordInterviewAttempt: (a, projectName) => {
    const attempt = { ...a, id: uid("ia"), at: nowIso(), score: Math.max(1, Math.min(5, Math.round(a.score))) };
    set((s) => ({ interviewAttempts: [attempt, ...s.interviewAttempts] }));
    get().logActivity("interview_practiced", `Interview practice (${attempt.score}/5): ${projectName}`, attempt.id, "/interview");
  },
});
