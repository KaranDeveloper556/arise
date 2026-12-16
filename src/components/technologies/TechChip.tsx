import { Link } from "react-router-dom";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { TECH_STATUS_COLOR } from "@/data/constants";
import { cn } from "@/lib/utils";

/** Technology link whose text is struck through once the technology is mastered. */
export function TechChip({ id, className }: { id: string; className?: string }) {
  const catalog = useCatalog();
  const status = useAppStore((s) => s.techProgress[id]?.status ?? "not_started");
  const t = catalog.techById.get(id);
  if (!t) return null;
  return (
    <Link
      to={`/technologies/${id}`}
      className={cn("inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 text-xs hover:border-muted-foreground/50", className)}
      title={status.replace("_", " ")}
    >
      <span className="size-1.5 rounded-full" style={{ background: TECH_STATUS_COLOR[status] }} />
      <span className={cn(status === "mastered" && "tech-mastered")}>{t.name}</span>
    </Link>
  );
}
