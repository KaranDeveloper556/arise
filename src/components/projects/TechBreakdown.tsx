import type { StackItem } from "@/types/project";
import type { WorkKind } from "@/store";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { Checkbox } from "@/components/ui/checkbox";
import { TechChip } from "@/components/technologies/TechChip";

/** Cross-cutting technologies shown under "shared" rather than forcing a frontend/backend label. */
const SHARED = new Set(["typescript", "javascript-es2024plus", "zod", "npm", "pnpm", "bun"]);

const GROUPS: { id: string; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "ai", label: "AI" },
  { id: "testing", label: "Testing" },
  { id: "devops", label: "DevOps" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "other", label: "Languages, shared & other" },
];

/**
 * Suggested stack grouped by engineering domain. Each linked technology can be confirmed as
 * "implemented" — that confirmation (not the suggestion) pre-fills the submission.
 */
export function StackByDomain({ kind, id, stack }: { kind: WorkKind; id: string; stack: StackItem[] }) {
  const catalog = useCatalog();
  const grouped = GROUPS.map((g) => ({
    ...g,
    items: stack.filter((s) => {
      const d = catalog.techById.get(s.techIds[0])?.domainId;
      const shared = s.techIds.length > 0 && s.techIds.every((t) => SHARED.has(t));
      const key = !shared && d && GROUPS.some((x) => x.id === d) ? d : "other";
      return key === g.id;
    }),
  })).filter((g) => g.items.length);
  return <StackGroups kind={kind} id={id} groups={grouped.map((g) => ({ label: g.label, items: g.items }))} />;
}

export function StackGroups({ kind, id, groups }: { kind: WorkKind; id: string; groups: { label: string; items: StackItem[] }[] }) {
  const implemented = useAppStore((s) => (kind === "project" ? s.projectProgress[id]?.implementedTechIds : s.flagshipProgress[id]?.implementedTechIds)) ?? [];
  const toggle = useAppStore((s) => s.toggleImplementedTech);
  const catalog = useCatalog();
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((g) => (
        <div key={g.label} className="rounded-lg border border-border">
          <div className="border-b border-border px-3 py-2 text-xs font-semibold">{g.label}</div>
          <ul className="divide-y divide-border">
            {g.items.map((s) => (
              <li key={s.label} className="px-3 py-2.5">
                {!(s.techIds.length === 1 && catalog.techById.get(s.techIds[0])?.name === s.label) && <div className="text-sm">{s.label}</div>}
                {s.techIds.length > 0 ? (
                  <div className="mt-1.5 space-y-1.5 first:mt-0">
                    {s.techIds.map((t) => (
                      <div key={t} className="flex items-center justify-between gap-2">
                        <TechChip id={t} />
                        <label className="flex cursor-pointer items-center gap-1.5 text-[11px] text-muted-foreground">
                          <Checkbox checked={implemented.includes(t)} onChange={() => toggle(kind, id, t)} label={`Implemented ${catalog.techById.get(t)?.name}`} />
                          Implemented
                        </label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-1 text-[11px] text-muted-foreground">Feature / practice — not a tracked technology</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
