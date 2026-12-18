import { Link } from "react-router-dom";
import { BookCheck, BookOpen, Circle, ExternalLink, Library } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RESOURCE_CATEGORY_LABEL, RESOURCE_STATUS_COLOR, RESOURCE_STATUS_LABEL } from "@/data/constants";
import type { Resource, ResourceStatus } from "@/types/progress";
import { cn } from "@/lib/utils";

const NEXT: Record<ResourceStatus, ResourceStatus> = { to_read: "reading", reading: "done", done: "to_read" };
const ICON = { to_read: Circle, reading: BookOpen, done: BookCheck };

/** One-click status cycle: To read → Reading → Done → To read. */
export function ResourceStatusButton({ r, className }: { r: Resource; className?: string }) {
  const setStatus = useAppStore((s) => s.setResourceStatus);
  const st = r.status ?? "to_read";
  const Icon = ICON[st];
  return (
    <button
      type="button"
      onClick={() => setStatus(r.id, NEXT[st])}
      className={cn("inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] cursor-pointer hover:bg-muted", className)}
      style={{ color: RESOURCE_STATUS_COLOR[st], borderColor: `${RESOURCE_STATUS_COLOR[st]}55` }}
      title={`Mark as ${RESOURCE_STATUS_LABEL[NEXT[st]].toLowerCase()}`}
    >
      <Icon className="size-3" />{RESOURCE_STATUS_LABEL[st]}
    </button>
  );
}

function ResourceRow({ r, via }: { r: Resource; via?: string }) {
  const done = r.status === "done";
  return (
    <li className="flex items-start justify-between gap-2 text-sm">
      <div className="min-w-0">
        {r.url ? (
          <a href={r.url} target="_blank" rel="noreferrer" className={cn("inline-flex items-center gap-1 hover:text-primary", done && "text-muted-foreground line-through")}>{r.title}<ExternalLink className="size-3 shrink-0" /></a>
        ) : <span className={cn(done && "text-muted-foreground line-through")}>{r.title}</span>}
        <div className="text-[11px] text-muted-foreground">{RESOURCE_CATEGORY_LABEL[r.category]}{via ? ` · via ${via}` : ""}</div>
      </div>
      <ResourceStatusButton r={r} />
    </li>
  );
}

/**
 * Resources linked to a technology or a project. For a project it also lists resources saved for any
 * technology in its stack, so your reading list follows the stack.
 */
export function LinkedResources({ techId, projectId, stackTechIds = [], title = "Learning resources" }: { techId?: string; projectId?: string; stackTechIds?: string[]; title?: string }) {
  const catalog = useCatalog();
  const resources = useAppStore((s) => s.resources);
  const direct = resources.filter((r) => (techId && r.techId === techId) || (projectId && r.projectId === projectId));
  const directIds = new Set(direct.map((r) => r.id));
  const stackSet = new Set(stackTechIds);
  const viaStack = projectId ? resources.filter((r) => !directIds.has(r.id) && r.techId && stackSet.has(r.techId)) : [];
  const all = [...direct, ...viaStack];
  const done = all.filter((r) => r.status === "done").length;
  const addHref = `/resources?new=1${techId ? `&tech=${techId}` : ""}${projectId ? `&project=${projectId}` : ""}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between"><span className="flex items-center gap-1.5"><Library className="size-3.5" />{title}</span><Link to={addHref} className="text-xs font-normal text-primary">+ Add</Link></CardTitle>
        {all.length > 0 && (
          <div className="flex items-center gap-2 pt-1">
            <Progress value={(done / all.length) * 100} height={3} className="flex-1" color="#22c55e" />
            <span className="text-[11px] tabular text-muted-foreground">{done}/{all.length} done</span>
          </div>
        )}
      </CardHeader>
      <CardContent>
        {all.length === 0 ? (
          <p className="text-xs text-muted-foreground">Nothing saved yet. Add docs, videos or courses and tick them off as you finish them.</p>
        ) : (
          <ul className="space-y-2.5">
            {direct.map((r) => <ResourceRow key={r.id} r={r} />)}
            {viaStack.map((r) => <ResourceRow key={r.id} r={r} via={catalog.techById.get(r.techId!)?.name} />)}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
