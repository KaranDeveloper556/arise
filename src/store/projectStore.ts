import type { StateCreator } from "zustand";
import type { AppState, ProjectActions, WorkKind } from "./types";
import type { ChecklistItem, FlagshipProgress, ProjectProgress, Submission } from "@/types/progress";
import { defaultFlagshipProgress, defaultProjectProgress } from "./defaults";
import { nowIso, todayKey } from "@/utils/dateHelpers";
import { uid } from "@/lib/utils";
import { defaultTechProgress } from "./defaults";

type Work = ProjectProgress | FlagshipProgress;

const hrefFor = (kind: WorkKind, id: string) => (kind === "project" ? `/projects/${id}` : `/advanced-projects/${id}`);

/** Default checklist items get deterministic ids so they can be shown before being stored. */
export const makeTasks = (texts: string[]): ChecklistItem[] => texts.map((text, i) => ({ id: `default-${i}`, text, done: false }));
export const makeMilestones = (titles: string[]) => titles.map((title, i) => ({ id: `default-${i}`, title, description: "", done: false }));

export const createProjectSlice: StateCreator<AppState, [], [], ProjectActions> = (set, get) => {
  const getWork = (kind: WorkKind, id: string): Work =>
    kind === "project"
      ? get().projectProgress[id] ?? defaultProjectProgress()
      : get().flagshipProgress[id] ?? defaultFlagshipProgress();

  const putWork = (kind: WorkKind, id: string, w: Work) => {
    const next = { ...w, updatedAt: nowIso() };
    if (kind === "project") set((s) => ({ projectProgress: { ...s.projectProgress, [id]: next as ProjectProgress } }));
    else set((s) => ({ flagshipProgress: { ...s.flagshipProgress, [id]: next as FlagshipProgress } }));
  };

  const withTasks = (w: Work, defaults: string[]): ChecklistItem[] => w.tasks ?? makeTasks(defaults);

  return {
    setProjectStatus: (kind, id, status, name) => {
      const w = getWork(kind, id);
      if (w.status === status) return;
      const patch: Partial<Work> = { status };
      if (status === "in_progress" && !w.startedAt) patch.startedAt = nowIso();
      if (w.status === "completed") patch.completedAt = undefined;
      putWork(kind, id, { ...w, ...patch } as Work);
      if (status === "in_progress" && !w.startedAt) get().logActivity("project_started", `Started ${name}`, id, hrefFor(kind, id));
      else get().logActivity("project_status", `${name} → ${status.replace("_", " ")}`, id, hrefFor(kind, id));
    },

    startWork: (kind, id, name, defaults) => {
      const w = getWork(kind, id);
      putWork(kind, id, {
        ...w,
        status: "in_progress",
        startedAt: w.startedAt ?? nowIso(),
        tasks: withTasks(w, defaults),
      } as Work);
      get().logActivity("project_started", `Started ${name}`, id, hrefFor(kind, id));
    },

    materializeTasks: (kind, id, defaults) => {
      const w = getWork(kind, id);
      if (w.tasks) return;
      putWork(kind, id, { ...w, tasks: makeTasks(defaults) } as Work);
    },

    toggleTask: (kind, id, taskId, name, defaults) => {
      const w = getWork(kind, id);
      const cur = withTasks(w, defaults);
      let doneNow = false;
      let text = "";
      const tasks = cur.map((t) => {
        if (t.id !== taskId) return t;
        doneNow = !t.done;
        text = t.text;
        return { ...t, done: !t.done, doneAt: !t.done ? nowIso() : undefined };
      });
      const next = { ...w, tasks } as Work;
      if (doneNow && w.status === "not_started") {
        next.status = "in_progress";
        next.startedAt = w.startedAt ?? nowIso();
      }
      putWork(kind, id, next);
      if (doneNow) get().logActivity("task_completed", `${name}: ${text}`, id, hrefFor(kind, id));
    },

    addTask: (kind, id, text, defaults) => {
      const w = getWork(kind, id);
      putWork(kind, id, { ...w, tasks: [...withTasks(w, defaults), { id: uid("task"), text, done: false }] } as Work);
    },

    editTask: (kind, id, taskId, text, defaults) => {
      const w = getWork(kind, id);
      putWork(kind, id, { ...w, tasks: withTasks(w, defaults).map((t) => (t.id === taskId ? { ...t, text } : t)) } as Work);
    },

    removeTask: (kind, id, taskId, defaults) => {
      const w = getWork(kind, id);
      putWork(kind, id, { ...w, tasks: withTasks(w, defaults).filter((t) => t.id !== taskId) } as Work);
    },

    resetTasks: (kind, id) => {
      const w = getWork(kind, id);
      putWork(kind, id, { ...w, tasks: undefined } as Work);
    },

    updateProjectNotes: (id, patch) => {
      const w = getWork("project", id) as ProjectProgress;
      putWork("project", id, { ...w, notes: { ...w.notes, ...patch } });
    },

    updateFlagshipNotes: (id, patch) => {
      const w = getWork("flagship", id) as FlagshipProgress;
      putWork("flagship", id, { ...w, notes: { ...w.notes, ...patch } });
    },

    toggleImplementedTech: (kind, id, techId) => {
      const w = getWork(kind, id);
      const has = w.implementedTechIds.includes(techId);
      putWork(kind, id, {
        ...w,
        implementedTechIds: has ? w.implementedTechIds.filter((t) => t !== techId) : [...w.implementedTechIds, techId],
      } as Work);
    },

    setExtraCategories: (id, cats) => {
      const w = getWork("project", id) as ProjectProgress;
      putWork("project", id, { ...w, extraCategories: cats });
    },

    saveSubmission: (sub, { complete, name, href }) => {
      const prev = get().submissions[sub.projectId];
      const now = nowIso();
      const wasSubmitted = prev?.status === "submitted";
      const status = complete || wasSubmitted ? "submitted" : "draft";
      const action = complete && !wasSubmitted ? "Submitted as completed" : prev ? "Updated" : "Draft saved";
      const next: Submission = {
        ...sub,
        status,
        createdAt: prev?.createdAt ?? now,
        updatedAt: now,
        submittedAt: status === "submitted" ? prev?.submittedAt ?? now : undefined,
        revisions: [...(prev?.revisions ?? []), { at: now, action }],
      };
      set((s) => ({ submissions: { ...s.submissions, [sub.projectId]: { ...next } } }));

      const kind = sub.kind;
      const w = getWork(kind, sub.projectId);
      const implemented = Array.from(new Set([...w.implementedTechIds, ...sub.techIds]));
      if (status === "submitted") {
        putWork(kind, sub.projectId, {
          ...w,
          status: "completed",
          startedAt: w.startedAt ?? now,
          completedAt: sub.completionDate || todayKey(),
          implementedTechIds: implemented,
        } as Work);
      } else {
        putWork(kind, sub.projectId, {
          ...w,
          status: w.status === "not_started" ? "in_progress" : w.status,
          startedAt: w.startedAt ?? now,
          implementedTechIds: implemented,
        } as Work);
      }

      if (complete && !wasSubmitted) {
        get().logActivity("project_completed", `Completed ${name}`, sub.projectId, href);
        // Implementation history is derived from submissions; optionally nudge untouched technologies forward.
        if (get().settings.autoAdvanceTechOnSubmit) {
          const tp = { ...get().techProgress };
          for (const techId of sub.techIds) {
            const cur = tp[techId] ?? defaultTechProgress();
            if (cur.status === "not_started") {
              tp[techId] = {
                ...cur,
                status: "practicing",
                updatedAt: now,
                history: [...cur.history, { at: now, from: "not_started", to: "practicing", reason: `Implemented in ${name}` }],
              };
            }
          }
          set({ techProgress: tp });
        }
      } else {
        get().logActivity("submission_saved", `${wasSubmitted ? "Updated submission" : "Saved draft"}: ${name}`, sub.projectId, href);
      }
    },

    reopenWork: (kind, id, name) => {
      const w = getWork(kind, id);
      putWork(kind, id, { ...w, status: "in_progress", completedAt: undefined } as Work);
      const sub = get().submissions[id];
      if (sub) {
        const now = nowIso();
        set((s) => ({
          submissions: {
            ...s.submissions,
            [id]: { ...sub, status: "draft", submittedAt: undefined, updatedAt: now, revisions: [...sub.revisions, { at: now, action: "Reopened" }] },
          },
        }));
      }
      get().logActivity("project_status", `Reopened ${name}`, id, hrefFor(kind, id));
    },

    deleteSubmission: (kind, id) => {
      const subs = { ...get().submissions };
      delete subs[id];
      set({ submissions: subs });
      const w = getWork(kind, id);
      if (w.status === "completed") putWork(kind, id, { ...w, status: "in_progress", completedAt: undefined } as Work);
    },

    addMilestone: (id, m, defaults) => {
      const w = getWork("flagship", id) as FlagshipProgress;
      const ms = w.milestones ?? makeMilestones(defaults);
      putWork("flagship", id, { ...w, milestones: [...ms, { ...m, id: uid("ms"), done: false }] });
    },

    updateMilestone: (id, milestoneId, patch, defaults, name) => {
      const w = getWork("flagship", id) as FlagshipProgress;
      const ms = w.milestones ?? makeMilestones(defaults);
      let completed = "";
      const next = ms.map((m) => {
        if (m.id !== milestoneId) return m;
        const merged = { ...m, ...patch };
        if (patch.done === true && !m.done) {
          merged.doneAt = nowIso();
          completed = m.title;
        }
        if (patch.done === false) merged.doneAt = undefined;
        return merged;
      });
      const nw: FlagshipProgress = { ...w, milestones: next };
      if (completed && w.status === "not_started") {
        nw.status = "in_progress";
        nw.startedAt = w.startedAt ?? nowIso();
      }
      putWork("flagship", id, nw);
      if (completed) get().logActivity("milestone_completed", `${name}: ${completed}`, id, hrefFor("flagship", id));
    },

    removeMilestone: (id, milestoneId, defaults) => {
      const w = getWork("flagship", id) as FlagshipProgress;
      const ms = w.milestones ?? makeMilestones(defaults);
      putWork("flagship", id, { ...w, milestones: ms.filter((m) => m.id !== milestoneId) });
    },
  };
};
