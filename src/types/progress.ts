import type { Difficulty, Project, ProjectStatus } from "./project";
import type { TechStatus, Technology } from "./technology";

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
  doneAt?: string;
}

export interface ProjectNotes {
  learned: string;
  problems: string;
  solutions: string;
  architecture: string;
  improvements: string;
  lessons: string;
}

export interface ProjectProgress {
  status: ProjectStatus;
  startedAt?: string;
  completedAt?: string;
  updatedAt: string;
  /** undefined until the default checklist is materialised */
  tasks?: ChecklistItem[];
  notes: ProjectNotes;
  /** technologies you confirmed you actually implemented */
  implementedTechIds: string[];
  extraCategories: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  targetDate?: string;
  done: boolean;
  doneAt?: string;
}

export interface FlagshipProgress {
  status: ProjectStatus;
  startedAt?: string;
  completedAt?: string;
  updatedAt: string;
  milestones?: Milestone[];
  tasks?: ChecklistItem[];
  implementedTechIds: string[];
  notes: {
    architecture: string;
    challenges: string;
    requirements: string;
    review: string;
  };
}

export interface Submission {
  projectId: string;
  kind: "project" | "flagship";
  repoUrl: string;
  liveUrl: string;
  completionDate: string;
  techIds: string[];
  features: string;
  challenges: string;
  learned: string;
  decisions: string;
  improvements: string;
  notes: string;
  status: "draft" | "submitted";
  submittedAt?: string;
  createdAt: string;
  updatedAt: string;
  revisions: { at: string; action: string }[];
}

export interface TechProgress {
  status: TechStatus;
  updatedAt: string;
  masteredAt?: string;
  checklist: ChecklistItem[];
  concepts: string[];
  notes: string;
  assessmentPassedAt?: string;
  history: { at: string; from: TechStatus; to: TechStatus; reason?: string }[];
}

export type LearningKind = "concept" | "documentation" | "tutorial" | "course" | "practice" | "other";

export interface LearningEntry {
  id: string;
  date: string;
  kind: LearningKind;
  title: string;
  techId?: string;
  concept: string;
  minutes: number;
  notes: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  projectId?: string;
  techId?: string;
  category: string;
  takeaway: string;
  createdAt: string;
  updatedAt: string;
}

export type GoalPeriod = "daily" | "weekly" | "monthly" | "long_term";
export type GoalKind = "manual" | "project" | "technology" | "project_count" | "learning_hours";

export interface Goal {
  id: string;
  title: string;
  description: string;
  period: GoalPeriod;
  kind: GoalKind;
  targetId?: string;
  target: number;
  current: number;
  startDate: string;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  techId?: string;
  projectId?: string;
  status: "not_started" | "in_progress" | "completed";
  completedAt?: string;
  notes: string;
  createdAt: string;
}

export type ResourceCategory =
  | "documentation"
  | "article"
  | "tutorial"
  | "video"
  | "repository"
  | "snippet"
  | "architecture"
  | "course";

/** Reading status of a saved resource. Missing means "to_read" (older backups). */
export type ResourceStatus = "to_read" | "reading" | "done";

export interface Resource {
  id: string;
  title: string;
  url: string;
  description: string;
  techId?: string;
  projectId?: string;
  category: ResourceCategory;
  notes: string;
  snippet: string;
  status?: ResourceStatus;
  doneAt?: string;
  createdAt: string;
}

/** A question you added yourself for interview practice on a project or flagship. */
export interface InterviewQuestion {
  id: string;
  projectId: string;
  text: string;
  createdAt: string;
}

/** One practice answer: self-rated 1 (blanked) to 5 (interview-ready). */
export interface InterviewAttempt {
  id: string;
  projectId: string;
  questionId: string;
  question: string;
  answer: string;
  score: number;
  at: string;
}

export type ActivityType =
  | "project_started"
  | "project_completed"
  | "project_status"
  | "task_completed"
  | "submission_saved"
  | "tech_status"
  | "tech_mastered"
  | "learning_logged"
  | "journal_added"
  | "goal_completed"
  | "challenge_completed"
  | "milestone_completed"
  | "resource_added"
  | "resource_read"
  | "interview_practiced";

export interface ActivityEvent {
  id: string;
  at: string;
  type: ActivityType;
  label: string;
  refId?: string;
  href?: string;
}

export interface Settings {
  theme: "dark" | "light" | "system";
  autoAdvanceTechOnSubmit: boolean;
  suggestCompletion: boolean;
  showLadderTechs: boolean;
  customCategories: string[];
  customProjects: Project[];
  customTechnologies: Technology[];
  /** Achievement ids already announced; undefined until the first check seeds it. */
  seenAchievements?: string[];
}

export interface PersistedData {
  projectProgress: Record<string, ProjectProgress>;
  flagshipProgress: Record<string, FlagshipProgress>;
  submissions: Record<string, Submission>;
  techProgress: Record<string, TechProgress>;
  learning: LearningEntry[];
  journal: JournalEntry[];
  goals: Goal[];
  challenges: Challenge[];
  resources: Resource[];
  interviewQuestions: InterviewQuestion[];
  interviewAttempts: InterviewAttempt[];
  activity: ActivityEvent[];
  settings: Settings;
}
