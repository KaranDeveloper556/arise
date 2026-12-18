import type { Difficulty, ProjectStatus } from "@/types/project";
import type { TechStatus } from "@/types/technology";
import type { GoalPeriod, LearningKind, ResourceCategory, ResourceStatus } from "@/types/progress";

export const DIFFICULTIES: Difficulty[] = ["beginner", "intermediate", "advanced", "expert", "master"];
export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
  master: "Master",
};
/** Semantic colours requested in the spec: green / blue / purple / orange / red. */
export const DIFFICULTY_COLOR: Record<Difficulty, string> = {
  beginner: "#22c55e",
  intermediate: "#3b82f6",
  advanced: "#a855f7",
  expert: "#f97316",
  master: "#ef4444",
};

export const PROJECT_STATUSES: ProjectStatus[] = ["not_started", "in_progress", "completed", "on_hold"];
export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  completed: "Completed",
  on_hold: "On Hold",
};
export const PROJECT_STATUS_COLOR: Record<ProjectStatus, string> = {
  not_started: "#71717a",
  in_progress: "#3b82f6",
  completed: "#22c55e",
  on_hold: "#eab308",
};

export const TECH_STATUSES: TechStatus[] = ["not_started", "learning", "practicing", "comfortable", "mastered"];
export const TECH_STATUS_LABEL: Record<TechStatus, string> = {
  not_started: "Not Started",
  learning: "Learning",
  practicing: "Practicing",
  comfortable: "Comfortable",
  mastered: "Mastered",
};
export const TECH_STATUS_COLOR: Record<TechStatus, string> = {
  not_started: "#71717a",
  learning: "#38bdf8",
  practicing: "#818cf8",
  comfortable: "#2dd4bf",
  mastered: "#22c55e",
};

export const PROJECT_CATEGORIES = [
  "Frontend Development",
  "Backend Development",
  "Full-Stack Development",
  "Database Engineering",
  "AI Engineering",
  "DevOps",
  "System Design",
  "Testing",
  "Infrastructure",
  "Distributed Systems",
  "Developer Tools",
  "Mobile Development",
];

export const DOMAIN_SHORT: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  ai: "AI",
  testing: "Testing",
  devops: "DevOps",
  infrastructure: "Infra",
  systems: "Systems",
  product: "Product",
};

/** Categorical slots from the validated dark palette (dataviz reference), fixed order. */
export const SERIES = ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23", "#9887ef", "#eb6263"];

export const GOAL_PERIOD_LABEL: Record<GoalPeriod, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  long_term: "Long-term",
};

export const LEARNING_KIND_LABEL: Record<LearningKind, string> = {
  concept: "Concept learned",
  documentation: "Documentation read",
  tutorial: "Tutorial",
  course: "Course",
  practice: "Practical implementation",
  other: "Other",
};

export const RESOURCE_CATEGORY_LABEL: Record<ResourceCategory, string> = {
  documentation: "Documentation",
  article: "Article",
  tutorial: "Tutorial",
  video: "Video",
  repository: "GitHub repository",
  snippet: "Code snippet",
  architecture: "Architecture reference",
  course: "Course",
};

export const RESOURCE_STATUS_LABEL: Record<ResourceStatus, string> = {
  to_read: "To read",
  reading: "Reading",
  done: "Done",
};

export const RESOURCE_STATUS_COLOR: Record<ResourceStatus, string> = {
  to_read: "#a1a1aa",
  reading: "#38bdf8",
  done: "#22c55e",
};

export const JOURNAL_CATEGORIES = [
  "Implementation",
  "Debugging",
  "Architecture",
  "Decision",
  "Learning",
  "Reflection",
  "DevOps",
  "Other",
];
