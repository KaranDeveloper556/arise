import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { NAV } from "./nav";
import { cn } from "@/lib/utils";

/** Global quick-jump (⌘K / Ctrl+K) across pages, projects, flagships and technologies. */
export function CommandSearch({ onNavigate }: { onNavigate?: () => void }) {
  const catalog = useCatalog();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
    else { setQ(""); setActive(0); }
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return NAV.map((n) => ({ key: n.to, label: n.label, hint: "Page", to: n.to }));
    const levelMatch = s.match(/^l?(\d{1,3})$/);
    const out: { key: string; label: string; hint: string; to: string }[] = [];
    NAV.filter((n) => n.label.toLowerCase().includes(s)).forEach((n) => out.push({ key: n.to, label: n.label, hint: "Page", to: n.to }));
    catalog.projects
      .filter((p) => p.name.toLowerCase().includes(s) || (levelMatch && p.level === Number(levelMatch[1])))
      .slice(0, 8)
      .forEach((p) => out.push({ key: p.id, label: `L${String(p.level).padStart(2, "0")} · ${p.name}`, hint: "Project", to: `/projects/${p.id}` }));
    catalog.flagships.filter((f) => f.name.toLowerCase().includes(s)).forEach((f) => out.push({ key: f.id, label: f.name, hint: "Flagship", to: `/advanced-projects/${f.id}` }));
    catalog.technologies.filter((t) => t.name.toLowerCase().includes(s)).slice(0, 10).forEach((t) => out.push({ key: t.id, label: t.name, hint: "Technology", to: `/technologies/${t.id}` }));
    return out.slice(0, 24);
  }, [q, catalog]);

  const go = (to: string) => {
    navigate(to);
    setOpen(false);
    onNavigate?.();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-8 w-full items-center gap-2 rounded-md border border-border bg-card px-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <Search className="size-3.5" />
        <span className="flex-1 text-left">Jump to…</span>
        <kbd className="rounded border border-border px-1 font-mono text-[10px]">⌘K</kbd>
      </button>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 p-4 pt-[12vh]" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="size-4 text-muted-foreground" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => { setQ(e.target.value); setActive(0); }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                  if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(results.length - 1, a + 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
                  if (e.key === "Enter" && results[active]) go(results[active].to);
                }}
                placeholder="Search projects, levels (e.g. L42), technologies, pages…"
                className="h-11 flex-1 bg-transparent text-sm outline-none"
                aria-label="Quick search"
              />
            </div>
            <ul className="max-h-80 overflow-y-auto p-1">
              {results.map((r, i) => (
                <li key={r.key + r.hint}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.to)}
                    className={cn("flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm cursor-pointer", i === active && "bg-muted")}
                  >
                    <span className="truncate">{r.label}</span>
                    <span className="text-[11px] text-muted-foreground">{r.hint}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-3 py-6 text-center text-xs text-muted-foreground">No results.</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
