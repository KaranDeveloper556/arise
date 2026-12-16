import { useNavigate } from "react-router-dom";
import type { Project } from "@/types/project";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { Progress } from "@/components/ui/progress";
import { defaultProjectTasks, projectPercent, tasksOf } from "@/services/progressService";

export function ProjectTable({ projects }: { projects: Project[] }) {
  const catalog = useCatalog();
  const progress = useAppStore((s) => s.projectProgress);
  const nav = useNavigate();
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
          <tr>
            <th className="px-3 py-2 font-medium">Level</th>
            <th className="px-3 py-2 font-medium">Project</th>
            <th className="hidden px-3 py-2 font-medium md:table-cell">Tech stack</th>
            <th className="px-3 py-2 font-medium">Difficulty</th>
            <th className="px-3 py-2 font-medium">Status</th>
            <th className="px-3 py-2 font-medium w-32">Progress</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {projects.map((p) => {
            const pr = progress[p.id];
            const st = pr?.status ?? "not_started";
            const pct = projectPercent(st, tasksOf(pr, defaultProjectTasks(p, catalog)));
            return (
              <tr key={p.id} onClick={() => nav(`/projects/${p.id}`)} className="cursor-pointer hover:bg-muted/40">
                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{String(p.level).padStart(2, "0")}</td>
                <td className="px-3 py-2">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.description}</div>
                  {p.standout && <div className="mt-0.5 text-xs text-primary/90">★ {p.standout}</div>}
                </td>
                <td className="hidden max-w-sm px-3 py-2 text-xs text-muted-foreground md:table-cell">{p.stack.map((s) => s.label).join(", ")}</td>
                <td className="px-3 py-2"><DifficultyBadge d={p.difficulty} /></td>
                <td className="px-3 py-2"><StatusBadge s={st} /></td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2"><Progress value={pct} height={4} /><span className="text-[11px] text-muted-foreground tabular">{pct}%</span></div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
