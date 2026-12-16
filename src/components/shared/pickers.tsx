import { useMemo, useState } from "react";
import { ChevronsUpDown, X } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { DOMAIN_SHORT } from "@/data/constants";

/** Searchable technology picker over the full roadmap. */
export function TechPicker({ value, onChange, placeholder = "Any technology", allowClear = true, className }: { value?: string; onChange: (id: string | undefined) => void; placeholder?: string; allowClear?: boolean; className?: string }) {
  const catalog = useCatalog();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const selected = value ? catalog.techById.get(value) : undefined;
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? catalog.technologies.filter((t) => t.name.toLowerCase().includes(s)) : catalog.technologies;
    return list.slice(0, 60);
  }, [q, catalog]);

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-2.5 text-left text-sm cursor-pointer"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>{selected?.name ?? placeholder}</span>
        <span className="flex items-center gap-1">
          {selected && allowClear && (
            <X
              className="size-3.5 text-muted-foreground hover:text-foreground"
              onClick={(e) => { e.stopPropagation(); onChange(undefined); }}
              aria-label="Clear"
            />
          )}
          <ChevronsUpDown className="size-3.5 text-muted-foreground" />
        </span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute z-50 mt-1 w-full min-w-64 rounded-lg border border-border bg-card p-1 shadow-xl">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search technologies…" className="mb-1 h-8 w-full rounded-md bg-muted px-2 text-sm outline-none" aria-label="Search technologies" />
            <ul role="listbox" className="max-h-64 overflow-y-auto">
              {results.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={cn("flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-muted cursor-pointer", t.id === value && "bg-muted")}
                    onClick={() => { onChange(t.id); setOpen(false); setQ(""); }}
                  >
                    <span className="truncate">{t.name}</span>
                    <span className="shrink-0 text-[10px] text-muted-foreground">{DOMAIN_SHORT[t.domainId] ?? t.domainId}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-2 py-3 text-xs text-muted-foreground">No technology matches.</li>}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

/** Select any ladder project or flagship. */
export function ProjectSelect({ value, onChange, includeFlagships = true, placeholder = "No project" }: { value?: string; onChange: (id: string | undefined) => void; includeFlagships?: boolean; placeholder?: string }) {
  const catalog = useCatalog();
  return (
    <Select value={value ?? ""} onChange={(e) => onChange(e.target.value || undefined)} aria-label="Project">
      <option value="">{placeholder}</option>
      {includeFlagships && (
        <optgroup label="Flagship projects">
          {catalog.flagships.map((f) => (
            <option key={f.id} value={f.id}>Flagship {f.number} · {f.name}</option>
          ))}
        </optgroup>
      )}
      <optgroup label="Project ladder">
        {catalog.projects.map((p) => (
          <option key={p.id} value={p.id}>L{String(p.level).padStart(2, "0")} · {p.name}</option>
        ))}
      </optgroup>
    </Select>
  );
}

export function useProjectName() {
  const catalog = useCatalog();
  return (id?: string) => {
    if (!id) return undefined;
    const p = catalog.projectById.get(id);
    if (p) return { name: `L${String(p.level).padStart(2, "0")} · ${p.name}`, href: `/projects/${p.id}` };
    const f = catalog.flagshipById.get(id);
    if (f) return { name: `Flagship ${f.number} · ${f.name}`, href: `/advanced-projects/${f.id}` };
    return undefined;
  };
}
