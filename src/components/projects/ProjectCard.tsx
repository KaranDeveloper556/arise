import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import type { Project } from "@/types/project";
import { useAppStore } from "@/store";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { Progress } from "@/components/ui/progress";
import { LevelTag } from "@/components/shared/common";
import { projectPercent, tasksOf, defaultProjectTasks } from "@/services/progressService";
import { useCatalog } from "@/hooks/useCatalog";
import { PROJECT_STATUS_COLOR } from "@/data/constants";

export function ProjectCard({ p }: { p: Project }) {
  const catalog = useCatalog();
  const progress = useAppStore((s) => s.projectProgress[p.id]);
  const status = progress?.status ?? "not_started";
  const pct = projectPercent(status, tasksOf(progress, defaultProjectTasks(p, catalog)));
  const cats = p.categories.slice(0, 2);
  const extra = progress?.extraCategories ?? [];
  return (
    <Link
      to={`/projects/${p.id}`}
      className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-muted-foreground/40 hover:bg-card-hover"
    >
      <div className="flex items-center justify-between gap-2">
        <LevelTag level={p.level} />
        <StatusBadge s={status} />
      </div>
      <h3 className="mt-2 text-sm font-semibold leading-snug group-hover:text-primary">{p.name}</h3>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.description}</p>
      {p.standout && (
        <div className="mt-2.5 rounded-md border border-primary/20 bg-primary/5 px-2.5 py-2">
          <p className="flex items-center gap-1 text-[10.5px] font-medium uppercase tracking-wide text-primary">
            <Sparkles className="size-3" />Standout feature
          </p>
          <p className="mt-0.5 line-clamp-3 text-xs leading-snug text-foreground/90">{p.standout}</p>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <DifficultyBadge d={p.difficulty} />
        {[...cats, ...extra.slice(0, 1)].map((c) => (
          <span key={c} className="text-[11px] text-muted-foreground">· {c.replace(" Development", "").replace(" Engineering", "")}</span>
        ))}
        {p.custom && <span className="text-[11px] text-primary">· custom</span>}
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {p.stack.slice(0, 5).map((s) => (
          <span key={s.label} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">{s.label}</span>
        ))}
        {p.stack.length > 5 && <span className="px-1 text-[10.5px] text-muted-foreground">+{p.stack.length - 5}</span>}
      </div>
      <div className="mt-auto flex items-center gap-2 pt-4">
        <Progress value={pct} height={4} color={PROJECT_STATUS_COLOR[status === "not_started" ? "in_progress" : status]} className="flex-1" />
        <span className="w-8 text-right text-[11px] text-muted-foreground tabular">{pct}%</span>
      </div>
    </Link>
  );
}
