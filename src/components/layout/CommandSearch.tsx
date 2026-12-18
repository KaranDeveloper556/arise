import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { NAV } from "./nav";
import { cn } from "@/lib/utils";

/** Global quick-jump (⌘K / Ctrl+K) across pages, projects, flagships and technologies. */
const IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export function CommandSearch({ onNavigate, compact, hotkey = true }: { onNavigate?: () => void; compact?: boolean; hotkey?: boolean }) {
  const catalog = useCatalog();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);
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
      {compact ? (
        <button onClick={() => setOpen(true)} aria-label="Search" className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer">
          <Search className="size-[18px]" />
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-card px-2.5 text-xs text-muted-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-foreground cursor-pointer"
        >
          <Search className="size-3.5" />
          <span className="flex-1 text-left">Jump to…</span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">{IS_MAC ? "⌘K" : "Ctrl K"}</kbd>
        </button>
      )}
      {open && createPortal(
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 p-3 pt-[8vh] backdrop-blur-[2px] sm:p-4 sm:pt-[12vh]" onClick={() => setOpen(false)}>
          <div role="dialog" aria-label="Quick search" className="w-full max-w-lg animate-[fade-in_150ms_ease-out] overflow-hidden rounded-xl border border-border bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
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
            <ul className="max-h-[60vh] overflow-y-auto p-1 sm:max-h-80">
              {results.map((r, i) => (
                <li key={r.key + r.hint}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r.to)}
                    className={cn("flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm cursor-pointer sm:py-2", i === active && "bg-muted")}
                  >
                    <span className="truncate">{r.label}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{r.hint}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && <li className="px-3 py-6 text-center text-xs text-muted-foreground">No results.</li>}
            </ul>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
