import type { ProjectStatus } from "@/types/project";
import type { WorkKind } from "@/store";
import { useAppStore } from "@/store";
import { Select } from "@/components/ui/input";
import { PROJECT_STATUS_LABEL } from "@/data/constants";

/** Completed is deliberately absent: completion only happens through an explicit submission. */
export function WorkStatusControl({ kind, id, name, status }: { kind: WorkKind; id: string; name: string; status: ProjectStatus }) {
  const setStatus = useAppStore((s) => s.setProjectStatus);
  if (status === "completed") return null;
  return (
    <Select value={status} onChange={(e) => setStatus(kind, id, e.target.value as Exclude<ProjectStatus, "completed">, name)} className="w-auto" aria-label="Project status">
      {(["not_started", "in_progress", "on_hold"] as const).map((s) => (
        <option key={s} value={s}>{PROJECT_STATUS_LABEL[s]}</option>
      ))}
    </Select>
  );
}
