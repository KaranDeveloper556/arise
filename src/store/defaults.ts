import type {
  FlagshipProgress,
  PersistedData,
  ProjectNotes,
  ProjectProgress,
  Settings,
  TechProgress,
} from "@/types/progress";
import { nowIso } from "@/utils/dateHelpers";

export const emptyNotes = (): ProjectNotes => ({
  learned: "",
  problems: "",
  solutions: "",
  architecture: "",
  improvements: "",
  lessons: "",
});

export const defaultProjectProgress = (): ProjectProgress => ({
  status: "not_started",
  updatedAt: nowIso(),
  notes: emptyNotes(),
  implementedTechIds: [],
  extraCategories: [],
});

export const defaultFlagshipProgress = (): FlagshipProgress => ({
  status: "not_started",
  updatedAt: nowIso(),
  implementedTechIds: [],
  notes: { architecture: "", challenges: "", requirements: "", review: "" },
});

export const defaultTechProgress = (): TechProgress => ({
  status: "not_started",
  updatedAt: nowIso(),
  checklist: [],
  concepts: [],
  notes: "",
  history: [],
});

export const defaultSettings = (): Settings => ({
  theme: "dark",
  autoAdvanceTechOnSubmit: true,
  suggestCompletion: true,
  showLadderTechs: true,
  customCategories: [],
  customProjects: [],
  customTechnologies: [],
});

export const emptyData = (): PersistedData => ({
  projectProgress: {},
  flagshipProgress: {},
  submissions: {},
  techProgress: {},
  learning: [],
  journal: [],
  goals: [],
  challenges: [],
  resources: [],
  interviewQuestions: [],
  interviewAttempts: [],
  activity: [],
  settings: defaultSettings(),
});
