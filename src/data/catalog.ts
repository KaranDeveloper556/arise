/**
 * Static source data (from the two PDFs) lives in ./generated and is never mutated.
 * This module merges it with user-defined custom projects/technologies.
 */
import { PROJECTS } from "./generated/projects.data";
import { FLAGSHIPS } from "./generated/flagships.data";
import { TECHNOLOGIES } from "./generated/technologies.data";
import { ROADMAP_DOMAINS } from "./generated/roadmap.data";
import { BANDS } from "./generated/bands.data";
import { SOURCE_GUIDANCE } from "./generated/guidance.data";
import type { Project, FlagshipProject } from "@/types/project";
import type { RoadmapDomain, Technology } from "@/types/technology";

export { PROJECTS, FLAGSHIPS, TECHNOLOGIES, ROADMAP_DOMAINS, BANDS, SOURCE_GUIDANCE };

export interface Catalog {
  projects: Project[];
  flagships: FlagshipProject[];
  technologies: Technology[];
  domains: RoadmapDomain[];
  projectById: Map<string, Project>;
  flagshipById: Map<string, FlagshipProject>;
  techById: Map<string, Technology>;
  domainById: Map<string, RoadmapDomain>;
  subcategoryName: Map<string, string>;
}

export function buildCatalog(customProjects: Project[], customTechs: Technology[]): Catalog {
  const projects = [...PROJECTS, ...customProjects].sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
  const technologies = [...TECHNOLOGIES, ...customTechs];
  const domains: RoadmapDomain[] = ROADMAP_DOMAINS.map((d) => ({
    ...d,
    subcategories: d.subcategories.map((s) => ({
      ...s,
      techIds: [
        ...s.techIds,
        ...customTechs.filter((t) => t.subcategoryId === s.id).map((t) => t.id),
      ],
    })),
  }));
  const subcategoryName = new Map<string, string>();
  domains.forEach((d) => d.subcategories.forEach((s) => subcategoryName.set(s.id, s.name)));
  return {
    projects,
    flagships: FLAGSHIPS,
    technologies,
    domains,
    projectById: new Map(projects.map((p) => [p.id, p])),
    flagshipById: new Map(FLAGSHIPS.map((f) => [f.id, f])),
    techById: new Map(technologies.map((t) => [t.id, t])),
    domainById: new Map(domains.map((d) => [d.id, d])),
    subcategoryName,
  };
}

export function bandFor(level: number) {
  return BANDS.find((b) => level >= b.from && level <= b.to);
}
