import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FolderSearch, LayoutGrid, Rows3 } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { PageHeader, EmptyState, SearchInput } from "@/components/shared/common";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TechPicker } from "@/components/shared/pickers";
import { BANDS } from "@/data/catalog";
import { DIFFICULTIES, DIFFICULTY_LABEL, PROJECT_CATEGORIES, PROJECT_STATUSES, PROJECT_STATUS_LABEL } from "@/data/constants";
import { ProjectTable } from "@/components/projects/ProjectTable";
import { projectTechIds } from "@/utils/technologyMapping";

export default function ProjectsPage() {
  const catalog = useCatalog();
  const progress = useAppStore((s) => s.projectProgress);
  const customCats = useAppStore((s) => s.settings.customCategories);
  const [params, setParams] = useSearchParams();
  const get = (k: string) => params.get(k) ?? "";
  const set = (k: string, v?: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };
  const q = get("q"), difficulty = get("difficulty"), category = get("category"), status = get("status"), band = get("band"), tech = get("tech"), view = get("view") || "grid";
  const from = Number(get("from") || 1), to = Number(get("to") || 999);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return catalog.projects.filter((p) => {
      const pr = progress[p.id];
      if (s && !(`${p.name} ${p.description} ${p.standout ?? ""} ${p.stack.map((x) => x.label).join(" ")}`.toLowerCase().includes(s) || String(p.level) === s)) return false;
      if (difficulty && p.difficulty !== difficulty) return false;
      if (category && !p.categories.includes(category) && !pr?.extraCategories.includes(category)) return false;
      if (status && (pr?.status ?? "not_started") !== status) return false;
      if (band && p.bandId !== band) return false;
      if (tech && !projectTechIds(p.stack).includes(tech)) return false;
      if (p.level < from || p.level > to) return false;
      return true;
    });
  }, [catalog, progress, q, difficulty, category, status, band, tech, from, to]);

  const anyFilter = q || difficulty || category || status || band || tech || params.get("from") || params.get("to");
  const groups = BANDS.map((b) => ({ band: b, items: filtered.filter((p) => p.bandId === b.id && !p.custom) })).filter((g) => g.items.length);
  const custom = filtered.filter((p) => p.custom);

  return (
    <div>
      <PageHeader
        eyebrow="Project ladder"
        title="All Projects"
        description={`${catalog.projects.filter((p) => !p.custom).length} progressive levels from the ladder, from foundations to master builds. Each band assumes the skills of the one before it.`}
        actions={
          <div className="flex rounded-md border border-border p-0.5">
            <Button size="sm" variant={view === "grid" ? "secondary" : "ghost"} onClick={() => set("view", undefined)} aria-label="Grid view"><LayoutGrid /></Button>
            <Button size="sm" variant={view === "table" ? "secondary" : "ghost"} onClick={() => set("view", "table")} aria-label="Table view"><Rows3 /></Button>
          </div>
        }
      />
      <div className="surface mb-6 grid grid-cols-2 gap-2 rounded-xl border border-border bg-card p-3 lg:grid-cols-4 xl:grid-cols-8">
        <SearchInput value={q} onChange={(v) => set("q", v)} placeholder="Search name, stack, level…" className="col-span-2" />
        <Select value={band} onChange={(e) => set("band", e.target.value)} aria-label="Band">
          <option value="">All bands</option>
          {BANDS.map((b) => <option key={b.id} value={b.id}>L{b.from}–{b.to} {b.name}</option>)}
        </Select>
        <Select value={difficulty} onChange={(e) => set("difficulty", e.target.value)} aria-label="Difficulty">
          <option value="">All difficulties</option>
          {DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}
        </Select>
        <Select value={category} onChange={(e) => set("category", e.target.value)} aria-label="Category">
          <option value="">All categories</option>
          {[...PROJECT_CATEGORIES, ...customCats].map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select value={status} onChange={(e) => set("status", e.target.value)} aria-label="Status">
          <option value="">All statuses</option>
          {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{PROJECT_STATUS_LABEL[s]}</option>)}
        </Select>
        <TechPicker value={tech || undefined} onChange={(v) => set("tech", v)} placeholder="Any technology" />
        <div className="flex items-center gap-1">
          <input type="number" min={1} max={999} value={params.get("from") ?? ""} placeholder="From L" onChange={(e) => set("from", e.target.value)} className="h-9 w-full rounded-md border border-input bg-transparent px-2 text-sm" aria-label="Level from" />
          <input type="number" min={1} max={999} value={params.get("to") ?? ""} placeholder="To L" onChange={(e) => set("to", e.target.value)} className="h-9 w-full rounded-md border border-input bg-transparent px-2 text-sm" aria-label="Level to" />
        </div>
      </div>
      <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>{filtered.length} project{filtered.length === 1 ? "" : "s"}</span>
        {anyFilter && <Button variant="link" size="sm" onClick={() => setParams(view === "table" ? { view: "table" } : {}, { replace: true })}>Clear filters</Button>}
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={FolderSearch} title="No projects match these filters" description="Try widening the level range or clearing a filter." />
      ) : view === "table" ? (
        <ProjectTable projects={filtered} />
      ) : (
        <div className="space-y-10">
          {groups.map(({ band: b, items }) => (
            <section key={b.id}>
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 className="text-sm font-semibold">
                  Levels {b.from}–{b.to} · {b.name}
                </h2>
                <p className="hidden text-xs text-muted-foreground md:block">{b.intro}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((p) => <ProjectCard key={p.id} p={p} />)}
              </div>
            </section>
          ))}
          {custom.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-semibold">Custom projects</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {custom.map((p) => <ProjectCard key={p.id} p={p} />)}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
