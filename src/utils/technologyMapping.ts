import type { Catalog } from "@/data/catalog";
import type { Submission } from "@/types/progress";

export interface TechUsage {
  kind: "project" | "flagship";
  id: string;
  name: string;
  /** ladder level, or 100 + flagship number so flagships sort as the most advanced */
  rank: number;
  label: string; // stack label as written in the source
  field?: string;
}

/** techId → every project / flagship whose source stack references it. */
export function buildTechUsageIndex(catalog: Catalog): Map<string, TechUsage[]> {
  const idx = new Map<string, TechUsage[]>();
  const push = (techId: string, u: TechUsage) => {
    const arr = idx.get(techId) ?? [];
    if (!arr.some((x) => x.id === u.id)) arr.push(u);
    idx.set(techId, arr);
  };
  for (const p of catalog.projects) {
    for (const s of p.stack) for (const t of s.techIds) push(t, { kind: "project", id: p.id, name: p.name, rank: p.level, label: s.label });
  }
  for (const f of catalog.flagships) {
    for (const field of f.fields)
      for (const s of field.items)
        for (const t of s.techIds) push(t, { kind: "flagship", id: f.id, name: f.name, rank: 100 + f.number, label: s.label, field: field.label });
  }
  idx.forEach((arr) => arr.sort((a, b) => a.rank - b.rank));
  return idx;
}

export interface Implementation {
  kind: "project" | "flagship";
  id: string;
  name: string;
  rank: number;
  date: string;
  repoUrl: string;
}

/** techId → submitted projects where you confirmed using it (your real implementation history). */
export function buildImplementationIndex(catalog: Catalog, submissions: Record<string, Submission>): Map<string, Implementation[]> {
  const idx = new Map<string, Implementation[]>();
  for (const sub of Object.values(submissions)) {
    if (sub.status !== "submitted") continue;
    const p = sub.kind === "project" ? catalog.projectById.get(sub.projectId) : undefined;
    const f = sub.kind === "flagship" ? catalog.flagshipById.get(sub.projectId) : undefined;
    if (!p && !f) continue;
    const base = {
      kind: sub.kind,
      id: sub.projectId,
      name: p ? `L${String(p.level).padStart(2, "0")} · ${p.name}` : `Flagship ${f!.number} · ${f!.name}`,
      rank: p ? p.level : 100 + f!.number,
      date: sub.completionDate || sub.submittedAt || sub.updatedAt,
      repoUrl: sub.repoUrl,
    };
    for (const t of sub.techIds) {
      const arr = idx.get(t) ?? [];
      arr.push(base);
      idx.set(t, arr);
    }
  }
  idx.forEach((arr) => arr.sort((a, b) => a.date.localeCompare(b.date)));
  return idx;
}

export function projectTechIds(stack: { techIds: string[] }[]): string[] {
  return Array.from(new Set(stack.flatMap((s) => s.techIds)));
}
