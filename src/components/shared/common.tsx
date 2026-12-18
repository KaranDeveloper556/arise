import * as React from "react";
import { cn } from "@/lib/utils";
import { Search, type LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

export function PageHeader({ title, description, actions, eyebrow }: { title: string; description?: React.ReactNode; actions?: React.ReactNode; eyebrow?: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div className="min-w-0">
        {eyebrow && <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary/80">{eyebrow}</div>}
        <h1 className="text-[22px] font-semibold tracking-tight sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, sub, icon: Icon, accent }: { label: string; value: React.ReactNode; sub?: React.ReactNode; icon?: LucideIcon; accent?: string }) {
  return (
    <div className="surface surface-interactive relative overflow-hidden rounded-xl border border-border bg-card p-3.5 sm:p-4">
      <div className="flex items-start justify-between gap-2 text-xs text-muted-foreground">
        <span className="leading-snug">{label}</span>
        {Icon && (
          <span className="grid size-7 shrink-0 place-items-center rounded-md" style={{ background: `color-mix(in oklab, ${accent ?? "var(--muted-foreground)"} 14%, transparent)` }}>
            <Icon className="size-3.5" style={{ color: accent }} />
          </span>
        )}
      </div>
      <div className="mt-1.5 text-xl font-semibold tracking-tight tabular sm:mt-2 sm:text-2xl">{value}</div>
      {sub && <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground sm:text-xs">{sub}</div>}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action, className }: { icon: LucideIcon; title: string; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-10 text-center sm:py-12", className)}>
      <div className="mb-3 grid size-10 place-items-center rounded-lg bg-muted">
        <Icon className="size-5 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium">{title}</p>
      {description && <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder, className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? "Search…"} className="pl-8" aria-label={placeholder ?? "Search"} />
    </div>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-semibold">{children}</h2>
      {action}
    </div>
  );
}

export function LevelTag({ level, className }: { level: number; className?: string }) {
  return <span className={cn("font-mono text-xs text-muted-foreground tabular", className)}>L{String(level).padStart(2, "0")}</span>;
}
