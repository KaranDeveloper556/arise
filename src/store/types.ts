import type {
  ActivityType,
  Challenge,
  ChecklistItem,
  FlagshipProgress,
  Goal,
  JournalEntry,
  LearningEntry,
  Milestone,
  PersistedData,
  ProjectNotes,
  ProjectStatusAlias,
  InterviewAttempt,
  Resource,
  ResourceStatus,
  Settings,
  Submission,
} from "./typesImport";
import type { TechStatus, Technology } from "@/types/technology";
import type { Project } from "@/types/project";

export type WorkKind = "project" | "flagship";

export interface ProjectActions {
  setProjectStatus: (kind: WorkKind, id: string, status: Exclude<ProjectStatusAlias, "completed">, name: string) => void;
  startWork: (kind: WorkKind, id: string, name: string, defaultTasks: string[]) => void;
  materializeTasks: (kind: WorkKind, id: string, defaults: string[]) => void;
  toggleTask: (kind: WorkKind, id: string, taskId: string, name: string, defaults: string[]) => void;
  addTask: (kind: WorkKind, id: string, text: string, defaults: string[]) => void;
  editTask: (kind: WorkKind, id: string, taskId: string, text: string, defaults: string[]) => void;
  removeTask: (kind: WorkKind, id: string, taskId: string, defaults: string[]) => void;
  resetTasks: (kind: WorkKind, id: string) => void;
  updateProjectNotes: (id: string, patch: Partial<ProjectNotes>) => void;
  updateFlagshipNotes: (id: string, patch: Partial<FlagshipProgress["notes"]>) => void;
  toggleImplementedTech: (kind: WorkKind, id: string, techId: string) => void;
  setExtraCategories: (id: string, cats: string[]) => void;
  saveSubmission: (sub: Submission, opts: { complete: boolean; name: string; href: string }) => void;
  reopenWork: (kind: WorkKind, id: string, name: string) => void;
  deleteSubmission: (kind: WorkKind, id: string) => void;
  addMilestone: (id: string, m: Omit<Milestone, "id" | "done">, defaults: string[]) => void;
  updateMilestone: (id: string, milestoneId: string, patch: Partial<Milestone>, defaults: string[], name: string) => void;
  removeMilestone: (id: string, milestoneId: string, defaults: string[]) => void;
}

export interface TechActions {
  setTechStatus: (techId: string, status: TechStatus, name: string, reason?: string) => void;
  passAssessment: (techId: string, name: string) => void;
  addTechChecklistItem: (techId: string, text: string) => void;
  toggleTechChecklistItem: (techId: string, itemId: string) => void;
  editTechChecklistItem: (techId: string, itemId: string, text: string) => void;
  removeTechChecklistItem: (techId: string, itemId: string) => void;
  setTechNotes: (techId: string, notes: string) => void;
  addTechConcept: (techId: string, concept: string) => void;
  removeTechConcept: (techId: string, concept: string) => void;
}

export interface CollectionActions {
  upsertLearning: (e: LearningEntry, techName?: string) => void;
  deleteLearning: (id: string) => void;
  upsertJournal: (e: JournalEntry) => void;
  deleteJournal: (id: string) => void;
  upsertGoal: (g: Goal) => void;
  deleteGoal: (id: string) => void;
  completeGoal: (id: string, done: boolean) => void;
  adjustGoal: (id: string, delta: number) => void;
  upsertChallenge: (c: Challenge) => void;
  deleteChallenge: (id: string) => void;
  upsertResource: (r: Resource) => void;
  deleteResource: (id: string) => void;
  setResourceStatus: (id: string, status: ResourceStatus) => void;
  addInterviewQuestion: (projectId: string, text: string) => void;
  deleteInterviewQuestion: (id: string) => void;
  recordInterviewAttempt: (a: Omit<InterviewAttempt, "id" | "at">, projectName: string) => void;
}

export interface SettingsActions {
  updateSettings: (patch: Partial<Settings>) => void;
  addCustomCategory: (name: string) => void;
  removeCustomCategory: (name: string) => void;
  addCustomProject: (p: Project) => void;
  removeCustomProject: (id: string) => void;
  addCustomTechnology: (t: Technology) => void;
  removeCustomTechnology: (id: string) => void;
  replaceAll: (data: PersistedData) => void;
  resetAll: () => void;
  logActivity: (type: ActivityType, label: string, refId?: string, href?: string) => void;
}

export type ChecklistItemT = ChecklistItem;
export type AppState = PersistedData & ProjectActions & TechActions & CollectionActions & SettingsActions;
