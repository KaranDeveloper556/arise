import type { Catalog } from "@/data/catalog";
import type { FlagshipProject, Project, ProjectStatus } from "@/types/project";
import type { ChecklistItem, FlagshipProgress, Milestone, ProjectProgress } from "@/types/progress";
import { makeMilestones, makeTasks } from "@/store/projectStore";

/**
 * Default implementation checklist for a ladder project, derived from its stack domains and the
 * ladder's own rule (v3): "A level counts when it is deployed, has a README with a demo GIF and an
 * architecture diagram, has tests (from level 5 on), CI (from level 11 on) and ships its standout
 * feature", plus "Hit the number" for levels that name a target. Fully editable per project.
 */
export function defaultProjectTasks(p: Project, catalog: Catalog): string[] {
  const domains = new Set<string>();
  const ids = new Set<string>();
  p.stack.forEach((s) => s.techIds.forEach((t) => {
    ids.add(t);
    const tech = catalog.techById.get(t);
    if (tech) domains.add(tech.domainId);
  }));
  const hasSub = (sub: string) => [...ids].some((t) => catalog.techById.get(t)?.subcategoryId === sub);
  const tasks = ["Initialize project and repository"];
  if (ids.has("typescript")) tasks.push("Configure TypeScript");
  if (domains.has("frontend")) tasks.push("Implement frontend");
  if (domains.has("backend")) tasks.push("Implement API / backend services");
  if (domains.has("database")) tasks.push("Model and configure the database");
  if (domains.has("ai")) tasks.push("Integrate AI / ML components");
  if (p.level >= 5 || domains.has("testing")) tasks.push("Write tests");
  if (hasSub("devops--containers")) tasks.push("Containerize the application");
  if (domains.has("infrastructure") || hasSub("devops--ci-cd") || hasSub("devops--observability")) tasks.push("Set up infrastructure, CI/CD and monitoring");
  else if (p.level >= 11) tasks.push("Set up CI");
  if (p.standout) tasks.push(`Build the standout feature: ${p.standout}`);
  tasks.push("Deploy application");
  if (p.level >= 11) tasks.push("Measure the target number and record the result in the README");
  tasks.push("Write README with a demo GIF and an architecture diagram");
  tasks.push("Write one paragraph on a trade-off you made");
  return tasks;
}

export function defaultFlagshipTasks(f: FlagshipProject): string[] {
  return f.fields.map((x) => `${x.label}: ${x.raw}`);
}

export function defaultFlagshipMilestones(f: FlagshipProject): string[] {
  return [...f.features, ...(f.newFeatures ?? [])];
}

export function tasksOf(progress: ProjectProgress | FlagshipProgress | undefined, defaults: string[]): ChecklistItem[] {
  return progress?.tasks ?? makeTasks(defaults);
}

export function milestonesOf(progress: FlagshipProgress | undefined, defaults: string[]): Milestone[] {
  return progress?.milestones ?? makeMilestones(defaults);
}

export function checklistPercent(items: { done: boolean }[]): number {
  if (!items.length) return 0;
  return Math.round((items.filter((t) => t.done).length / items.length) * 100);
}

/** Completed work is 100% regardless of checklist; otherwise progress comes from completed tasks. */
export function projectPercent(status: ProjectStatus | undefined, tasks: ChecklistItem[]): number {
  if (status === "completed") return 100;
  return checklistPercent(tasks);
}

export function flagshipPercent(progress: FlagshipProgress | undefined, f: FlagshipProject): number {
  if (progress?.status === "completed") return 100;
  const items = [...tasksOf(progress, defaultFlagshipTasks(f)), ...milestonesOf(progress, defaultFlagshipMilestones(f))];
  return checklistPercent(items);
}

export function statusOf(map: Record<string, { status: ProjectStatus }>, id: string): ProjectStatus {
  return map[id]?.status ?? "not_started";
}

/** Current engineering level = the lowest ladder level not yet completed. */
export function currentLevel(projects: Project[], progress: Record<string, ProjectProgress>) {
  const ladder = projects.filter((p) => !p.custom).sort((a, b) => a.level - b.level);
  const next = ladder.find((p) => progress[p.id]?.status !== "completed");
  const completed = ladder.filter((p) => progress[p.id]?.status === "completed");
  const highest = completed.length ? Math.max(...completed.map((p) => p.level)) : 0;
  return { next, level: next?.level ?? 100, highest, allDone: !next };
}

export function upcomingProjects(projects: Project[], progress: Record<string, ProjectProgress>, n = 4) {
  return projects
    .filter((p) => !p.custom)
    .sort((a, b) => a.level - b.level)
    .filter((p) => (progress[p.id]?.status ?? "not_started") === "not_started")
    .slice(0, n);
}
