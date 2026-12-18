import { z } from "zod";
import type { PersistedData } from "@/types/progress";
import { STORAGE_VERSION } from "./storageService";

const projectStatus = z.enum(["not_started", "in_progress", "completed", "on_hold"]);
const techStatus = z.enum(["not_started", "learning", "practicing", "comfortable", "mastered"]);
const difficulty = z.enum(["beginner", "intermediate", "advanced", "expert", "master"]);
const checklist = z.array(z.object({ id: z.string(), text: z.string(), done: z.boolean(), doneAt: z.string().optional() }));
const stackItem = z.object({ label: z.string(), techIds: z.array(z.string()) });

const projectProgress = z.object({
  status: projectStatus,
  startedAt: z.string().optional(),
  completedAt: z.string().optional(),
  updatedAt: z.string(),
  tasks: checklist.optional(),
  notes: z.object({ learned: z.string(), problems: z.string(), solutions: z.string(), architecture: z.string(), improvements: z.string(), lessons: z.string() }),
  implementedTechIds: z.array(z.string()),
  extraCategories: z.array(z.string()),
});

const flagshipProgress = z.object({
  status: projectStatus,
  startedAt: z.string().optional(),
  completedAt: z.string().optional(),
  updatedAt: z.string(),
  tasks: checklist.optional(),
  milestones: z.array(z.object({ id: z.string(), title: z.string(), description: z.string(), targetDate: z.string().optional(), done: z.boolean(), doneAt: z.string().optional() })).optional(),
  implementedTechIds: z.array(z.string()),
  notes: z.object({ architecture: z.string(), challenges: z.string(), requirements: z.string(), review: z.string() }),
});

const submission = z.object({
  projectId: z.string(),
  kind: z.enum(["project", "flagship"]),
  repoUrl: z.string(),
  liveUrl: z.string(),
  completionDate: z.string(),
  techIds: z.array(z.string()),
  features: z.string(),
  challenges: z.string(),
  learned: z.string(),
  decisions: z.string(),
  improvements: z.string(),
  notes: z.string(),
  status: z.enum(["draft", "submitted"]),
  submittedAt: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  revisions: z.array(z.object({ at: z.string(), action: z.string() })),
});

const techProgress = z.object({
  status: techStatus,
  updatedAt: z.string(),
  masteredAt: z.string().optional(),
  checklist,
  concepts: z.array(z.string()),
  notes: z.string(),
  assessmentPassedAt: z.string().optional(),
  history: z.array(z.object({ at: z.string(), from: techStatus, to: techStatus, reason: z.string().optional() })),
});

const optStr = z.string().optional();

export const persistedSchema = z.object({
  projectProgress: z.record(z.string(), projectProgress),
  flagshipProgress: z.record(z.string(), flagshipProgress),
  submissions: z.record(z.string(), submission),
  techProgress: z.record(z.string(), techProgress),
  learning: z.array(z.object({ id: z.string(), date: z.string(), kind: z.enum(["concept", "documentation", "tutorial", "course", "practice", "other"]), title: z.string(), techId: optStr, concept: z.string(), minutes: z.number().min(0), notes: z.string(), createdAt: z.string() })),
  journal: z.array(z.object({ id: z.string(), date: z.string(), title: z.string(), content: z.string(), projectId: optStr, techId: optStr, category: z.string(), takeaway: z.string(), createdAt: z.string(), updatedAt: z.string() })),
  goals: z.array(z.object({ id: z.string(), title: z.string(), description: z.string(), period: z.enum(["daily", "weekly", "monthly", "long_term"]), kind: z.enum(["manual", "project", "technology", "project_count", "learning_hours"]), targetId: optStr, target: z.number(), current: z.number(), startDate: z.string(), dueDate: optStr, completedAt: optStr, createdAt: z.string() })),
  challenges: z.array(z.object({ id: z.string(), title: z.string(), description: z.string(), difficulty, techId: optStr, projectId: optStr, status: z.enum(["not_started", "in_progress", "completed"]), completedAt: optStr, notes: z.string(), createdAt: z.string() })),
  resources: z.array(z.object({ id: z.string(), title: z.string(), url: z.string(), description: z.string(), techId: optStr, projectId: optStr, category: z.enum(["documentation", "article", "tutorial", "video", "repository", "snippet", "architecture", "course"]), notes: z.string(), snippet: z.string(), status: z.enum(["to_read", "reading", "done"]).optional(), doneAt: optStr, createdAt: z.string() })),
  interviewQuestions: z.array(z.object({ id: z.string(), projectId: z.string(), text: z.string(), createdAt: z.string() })).default([]),
  interviewAttempts: z.array(z.object({ id: z.string(), projectId: z.string(), questionId: z.string(), question: z.string(), answer: z.string(), score: z.number().min(1).max(5), at: z.string() })).default([]),
  activity: z.array(z.object({ id: z.string(), at: z.string(), type: z.string(), label: z.string(), refId: optStr, href: optStr })),
  settings: z.object({
    theme: z.enum(["dark", "light", "system"]),
    autoAdvanceTechOnSubmit: z.boolean(),
    suggestCompletion: z.boolean(),
    showLadderTechs: z.boolean(),
    customCategories: z.array(z.string()),
    customProjects: z.array(z.object({ id: z.string(), level: z.number(), name: z.string(), description: z.string(), bandId: z.string(), difficulty, stack: z.array(stackItem), categories: z.array(z.string()), custom: z.boolean().optional() })),
    seenAchievements: z.array(z.string()).optional(),
    customTechnologies: z.array(z.object({ id: z.string(), name: z.string(), domainId: z.string(), subcategoryId: z.string(), placements: z.array(z.object({ domainId: z.string(), subcategoryId: z.string() })), source: z.enum(["roadmap", "ladder", "custom"]) })),
  }),
});

export interface BackupFile {
  app: "arise-engineering-tracker";
  version: number;
  exportedAt: string;
  data: PersistedData;
}

export function exportBackup(data: PersistedData): BackupFile {
  return { app: "arise-engineering-tracker", version: STORAGE_VERSION, exportedAt: new Date().toISOString(), data };
}

type DownloadsNs = { save: (r: { filename: string; data: string }) => Promise<{ status: string }> };
type ClaudeHost = { use: (name: string) => Promise<unknown> };

/**
 * Saves a JSON file. Inside a claude.ai artifact the sandbox blocks normal downloads, so the
 * platform's `downloads` capability is used when present; elsewhere a regular blob download.
 * Returns false when nothing could be offered (caller can fall back to Copy JSON).
 */
export async function downloadJson(obj: unknown, filename: string): Promise<boolean> {
  const text = JSON.stringify(obj, null, 2);
  const host = (window as unknown as { claude?: ClaudeHost }).claude;
  if (host?.use) {
    try {
      const dl = (await host.use("downloads")) as DownloadsNs | null;
      if (dl) {
        await dl.save({ filename, data: text });
        return true;
      }
    } catch {
      return false;
    }
  }
  legacyDownload(text, filename);
  return true;
}

function legacyDownload(text: string, filename: string) {
  const obj = text;
  const blob = new Blob([obj], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export type ParseResult =
  | { ok: true; data: PersistedData; summary: Record<string, number>; exportedAt?: string }
  | { ok: false; error: string };

/** Validates a backup before anything is replaced. Accepts the wrapped backup format or the bare data object. */
export function parseBackup(text: string): ParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "The file is not valid JSON." };
  }
  const obj = raw as Record<string, unknown>;
  const candidate = obj && typeof obj === "object" && "data" in obj && obj.app === "arise-engineering-tracker" ? obj.data : raw;
  if (obj && typeof obj === "object" && "version" in obj && typeof obj.version === "number" && obj.version > STORAGE_VERSION) {
    return { ok: false, error: `Backup version ${obj.version} is newer than this app supports (${STORAGE_VERSION}).` };
  }
  const res = persistedSchema.safeParse(candidate);
  if (!res.success) {
    const first = res.error.issues.slice(0, 3).map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`).join("; ");
    return { ok: false, error: `Backup structure is invalid — ${first}` };
  }
  const d = res.data as PersistedData;
  return {
    ok: true,
    data: d,
    exportedAt: typeof obj.exportedAt === "string" ? obj.exportedAt : undefined,
    summary: {
      "Projects tracked": Object.keys(d.projectProgress).length + Object.keys(d.flagshipProgress).length,
      Submissions: Object.keys(d.submissions).length,
      "Technologies tracked": Object.keys(d.techProgress).length,
      "Learning entries": d.learning.length,
      "Journal entries": d.journal.length,
      Goals: d.goals.length,
      Challenges: d.challenges.length,
      Resources: d.resources.length,
      "Interview answers": d.interviewAttempts.length,
    },
  };
}
