import { memo } from "react";
import { Link } from "react-router-dom";
import type { Technology, TechStatus } from "@/types/technology";
import { useAppStore } from "@/store";
import { Checkbox } from "@/components/ui/checkbox";
import { TECH_STATUSES, TECH_STATUS_COLOR, TECH_STATUS_LABEL } from "@/data/constants";
import { cn } from "@/lib/utils";

export const TechStatusSelect = ({ id, name, className }: { id: string; name: string; className?: string }) => {
  const status = useAppStore((s) => s.techProgress[id]?.status ?? "not_started");
  const setStatus = useAppStore((s) => s.setTechStatus);
  return (
    <select
      value={status}
      onChange={(e) => setStatus(id, e.target.value as TechStatus, name, "Manual change")}
      className={cn("h-7 rounded-md border border-input bg-card px-1.5 text-xs cursor-pointer", className)}
      style={{ color: TECH_STATUS_COLOR[status] }}
      aria-label={`Status of ${name}`}
    >
      {TECH_STATUSES.map((s) => <option key={s} value={s} style={{ color: "initial" }}>{TECH_STATUS_LABEL[s]}</option>)}
    </select>
  );
};

/** Checklist row: ticking marks the technology Mastered, which renders it struck through. */
export const TechRow = memo(function TechRow({ t, usage, implemented }: { t: Technology; usage: number; implemented: number }) {
  const tp = useAppStore((s) => s.techProgress[t.id]);
  const setStatus = useAppStore((s) => s.setTechStatus);
  const status = tp?.status ?? "not_started";
  const mastered = status === "mastered";
  const toggle = (v: boolean) => {
    if (v) setStatus(t.id, "mastered", t.name, "Checked off in roadmap");
    else {
      const prev = [...(tp?.history ?? [])].reverse().find((h) => h.to === "mastered")?.from;
      setStatus(t.id, prev && prev !== "mastered" ? prev : "comfortable", t.name, "Unchecked in roadmap");
    }
  };
  return (
    <li className="group flex items-center gap-3 px-3 py-2 hover:bg-muted/30">
      <Checkbox checked={mastered} onChange={toggle} label={`Mark ${t.name} mastered`} />
      <Link to={`/technologies/${t.id}`} className={cn("min-w-0 flex-1 truncate text-sm hover:text-primary", mastered && "tech-mastered")}>
        {t.name}
      </Link>
      {t.source !== "roadmap" && <span className="hidden text-[10px] text-muted-foreground sm:inline" title={t.source === "ladder" ? "Named in the project ladder, not listed in the roadmap" : "Added by you"}>{t.source === "ladder" ? "ladder" : "custom"}</span>}
      {implemented > 0 && <span className="hidden text-[10.5px] text-green-500 sm:inline" title="Times implemented in submitted projects">✓ {implemented}</span>}
      {usage > 0 && <span className="hidden w-14 text-right text-[10.5px] text-muted-foreground sm:inline" title="Projects whose stack uses it">{usage} proj</span>}
      <TechStatusSelect id={t.id} name={t.name} />
    </li>
  );
});
