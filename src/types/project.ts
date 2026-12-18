export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert" | "master";
export type ProjectStatus = "not_started" | "in_progress" | "completed" | "on_hold";

/** One entry of a project's suggested stack, exactly as written in the source PDF, linked to roadmap technologies. */
export interface StackItem {
  label: string;
  techIds: string[];
}

export interface Project {
  id: string;
  level: number;
  name: string;
  /** "What you build" column from the source ladder. */
  description: string;
  /** "Standout feature" column (v2+ ladder): the one thing that makes the project worth demoing. */
  standout?: string;
  bandId: string;
  difficulty: Difficulty;
  stack: StackItem[];
  categories: string[];
  custom?: boolean;
}

export interface Band {
  id: string;
  name: string;
  from: number;
  to: number;
  intro: string;
  difficulty: Difficulty;
}

export interface FlagshipField {
  field: string;
  label: string;
  raw: string;
  items: StackItem[];
}

export interface FlagshipProject {
  id: string;
  number: number;
  name: string;
  overview: string;
  mainBackend: string;
  frontend: string;
  market: string;
  features: string[];
  /** Signature features added in the latest ladder version (marked v3 in the source PDF). */
  newFeatures?: string[];
  /** The flagship's production bar, e.g. "99.9% uptime, audit trail on every entry". */
  productionBar?: string;
  whyCompany: string;
  difficulty: Difficulty;
  fields: FlagshipField[];
}
