import { Link } from "react-router-dom";
import type { Project, ProjectStatus } from "@/types/project";
import type { ProjectProgress } from "@/types/progress";
import { BANDS } from "@/data/catalog";
import { PROJECT_STATUS_COLOR, PROJECT_STATUS_LABEL } from "@/data/constants";
import { cn } from "@/lib/utils";

/** Level 01 → Level 100, one cell per level, grouped by band. */
export function JourneyGrid({ projects, progress, current }: { projects: Project[]; progress: Record<string, ProjectProgress>; current: number }) {
  const ladder = projects.filter((p) => !p.custom);
  return (
    <div>
      <div className="flex flex-wrap gap-x-3 gap-y-4">
        {BANDS.map((b) => {
          const items = ladder.filter((p) => p.bandId === b.id);
          const done = items.filter((p) => progress[p.id]?.status === "completed").length;
          return (
            <div key={b.id} className="min-w-0">
              <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[10.5px] text-muted-foreground">
                <span className="truncate">{b.name}</span>
                <span className="tabular">{done}/{items.length}</span>
              </div>
              <div className="flex gap-[3px]">
                {items.map((p) => {
                  const st: ProjectStatus = progress[p.id]?.status ?? "not_started";
                  return (
                    <Link
                      key={p.id}
                      to={`/projects/${p.id}`}
                      title={`L${String(p.level).padStart(2, "0")} · ${p.name} — ${PROJECT_STATUS_LABEL[st]}`}
                      className={cn("h-7 w-[9px] rounded-[3px] transition-transform hover:scale-y-110", p.level === current && "ring-2 ring-primary ring-offset-2 ring-offset-card")}
                      style={{ background: st === "not_started" ? "var(--muted)" : PROJECT_STATUS_COLOR[st] }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
        {(["completed", "in_progress", "on_hold", "not_started"] as const).map((s) => (
          <span key={s} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: s === "not_started" ? "var(--muted)" : PROJECT_STATUS_COLOR[s] }} />{PROJECT_STATUS_LABEL[s]}</span>
        ))}
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm ring-2 ring-primary" />Current level</span>
      </div>
    </div>
  );
}
