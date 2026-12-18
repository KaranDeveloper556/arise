import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Cpu, SearchX } from "lucide-react";
import { useCatalog, useImplementations, useTechUsage } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { PageHeader, EmptyState, SearchInput, StatCard } from "@/components/shared/common";
import { Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { TechRow } from "@/components/technologies/TechRow";
import { TECH_STATUSES, TECH_STATUS_COLOR, TECH_STATUS_LABEL } from "@/data/constants";
import { domainBreakdown, techStats } from "@/services/analyticsService";
import { SOURCE_GUIDANCE } from "@/data/catalog";
import { cn } from "@/lib/utils";

export default function TechnologiesPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const usage = useTechUsage();
  const impl = useImplementations();
  const [params, setParams] = useSearchParams();
  const domain = params.get("domain") ?? catalog.domains[0].id;
  const q = params.get("q") ?? "";
  const status = params.get("status") ?? "";
  const scope = params.get("scope") ?? "";
  const set = (k: string, v?: string) => {
    const n = new URLSearchParams(params);
    if (v) n.set(k, v);
    else n.delete(k);
    setParams(n, { replace: true });
  };
  const stats = techStats(catalog, data);
  const domains = domainBreakdown(catalog, data);
  const searching = q.trim().length > 0;

  const visibleDomains = useMemo(() => {
    const s = q.trim().toLowerCase();
    const match = (id: string) => {
      const t = catalog.techById.get(id);
      if (!t) return false;
      if (!data.settings.showLadderTechs && t.source === "ladder") return false;
      if (s && !t.name.toLowerCase().includes(s)) return false;
      if (status && (data.techProgress[id]?.status ?? "not_started") !== status) return false;
      if (scope === "used" && !(usage.get(id)?.length)) return false;
      if (scope === "implemented" && !(impl.get(id)?.length)) return false;
      return true;
    };
    return catalog.domains
      .filter((d) => searching || d.id === domain)
      .map((d) => ({ ...d, subcategories: d.subcategories.map((sc) => ({ ...sc, techIds: sc.techIds.filter(match) })).filter((sc) => sc.techIds.length) }))
      .filter((d) => d.subcategories.length);
  }, [catalog, data.techProgress, data.settings.showLadderTechs, q, status, scope, domain, searching, usage, impl]);

  const current = catalog.domainById.get(domain);

  return (
    <div>
      <PageHeader
        eyebrow="God level engineer roadmap"
        title="Technologies"
        description={`The complete roadmap: ${SOURCE_GUIDANCE.roadmapItemCount} items across ${catalog.domains.length} domains, plus technologies named only in the project ladder. Tick a technology when you've mastered it — it gets crossed out.`}
      />
      <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
        <StatCard label="Tracked technologies" value={stats.total} sub={`${catalog.technologies.filter((t) => t.source === "ladder").length} from ladder · ${catalog.technologies.filter((t) => t.source === "custom").length} custom`} icon={Cpu} />
        {(["mastered", "comfortable", "practicing", "learning"] as const).map((s) => (
          <button key={s} onClick={() => set("status", status === s ? undefined : s)} className="text-left">
            <StatCard label={TECH_STATUS_LABEL[s]} value={stats[s]} sub={status === s ? "Filtering ✓" : "Click to filter"} accent={TECH_STATUS_COLOR[s]} />
          </button>
        ))}
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {domains.map((d) => (
          <button
            key={d.id}
            onClick={() => { const n = new URLSearchParams(params); n.set("domain", d.id); n.delete("q"); setParams(n, { replace: true }); }}
            className={cn("min-w-36 shrink-0 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer", d.id === domain && !searching ? "border-primary/60 bg-accent" : "border-border bg-card hover:bg-card-hover")}
          >
            <div className="flex items-center justify-between text-xs font-medium"><span>{d.name}</span><span className="tabular text-muted-foreground">{d.mastered}/{d.total}</span></div>
            <Progress value={d.percent} height={3} className="mt-2" color="#22c55e" />
          </button>
        ))}
      </div>

      <div className="mb-5 grid gap-2 sm:grid-cols-4">
        <SearchInput value={q} onChange={(v) => set("q", v)} placeholder="Search all technologies…" className="sm:col-span-2" />
        <Select value={status} onChange={(e) => set("status", e.target.value)} aria-label="Status filter">
          <option value="">All statuses</option>
          {TECH_STATUSES.map((s) => <option key={s} value={s}>{TECH_STATUS_LABEL[s]}</option>)}
        </Select>
        <Select value={scope} onChange={(e) => set("scope", e.target.value)} aria-label="Scope filter">
          <option value="">All technologies</option>
          <option value="used">Used in a project stack</option>
          <option value="implemented">Implemented in a submission</option>
        </Select>
      </div>

      {!searching && current && <p className="mb-5 max-w-3xl text-sm text-muted-foreground">{current.intro}</p>}

      {visibleDomains.length === 0 ? (
        <EmptyState icon={SearchX} title="No technologies match" description="Clear the search or filters." />
      ) : (
        <div className="space-y-8">
          {visibleDomains.map((d) => (
            <div key={d.id}>
              {searching && <h2 className="mb-3 text-sm font-semibold">{d.name}</h2>}
              <div className="columns-1 gap-4 lg:columns-2 [&>*]:mb-4">
                {d.subcategories.map((sc) => {
                  const m = sc.techIds.filter((id) => data.techProgress[id]?.status === "mastered").length;
                  return (
                    <section key={sc.id} className="break-inside-avoid rounded-xl border border-border bg-card">
                      <header className="flex items-center justify-between border-b border-border px-3 py-2.5">
                        <h3 className="text-xs font-semibold">{sc.name}{sc.fromLadder && <span className="ml-1.5 font-normal text-muted-foreground">(from project ladder)</span>}</h3>
                        <span className="text-[11px] text-muted-foreground tabular">{m}/{sc.techIds.length}</span>
                      </header>
                      <ul className="divide-y divide-border">
                        {sc.techIds.map((id) => {
                          const t = catalog.techById.get(id)!;
                          return <TechRow key={id} t={t} usage={usage.get(id)?.length ?? 0} implemented={impl.get(id)?.length ?? 0} />;
                        })}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
