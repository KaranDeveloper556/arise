import { Link } from "react-router-dom";
import { Check, Rocket, Sparkles } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { PageHeader } from "@/components/shared/common";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { Progress } from "@/components/ui/progress";
import { flagshipPercent, currentLevel } from "@/services/progressService";
import { SOURCE_GUIDANCE } from "@/data/catalog";

const ACCENTS = ["#818cf8", "#f97316", "#2dd4bf", "#e879f9", "#38bdf8", "#84cc16", "#f43f5e"];

export default function AdvancedProjectsPage() {
  const catalog = useCatalog();
  const fp = useAppStore((s) => s.flagshipProgress);
  const pp = useAppStore((s) => s.projectProgress);
  const lvl = currentLevel(catalog.projects, pp);
  return (
    <div>
      <PageHeader
        eyebrow="Flagship production projects"
        title="Advanced Projects"
        description="Seven year-long, production-grade builds. Each covers frontend, backend, database, AI, testing, DevOps and infrastructure on a different main stack, targets a real market, and could become a company. Progress here is independent of the 100-level ladder."
      />
      <div className="mb-6 rounded-lg border border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
        {SOURCE_GUIDANCE.ladderRules[SOURCE_GUIDANCE.ladderRules.length - 1]} {lvl.highest < 60 ? `You've completed up to level ${lvl.highest || 0} so far.` : "You're past level 60 — a good time to start one."}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {catalog.flagships.map((f, i) => {
          const pr = fp[f.id];
          const pct = flagshipPercent(pr, f);
          const accent = ACCENTS[i % ACCENTS.length];
          return (
            <Link key={f.id} to={`/advanced-projects/${f.id}`} className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-muted-foreground/40">
              <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-30" style={{ background: accent }} />
              <div className="relative flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-xs" style={{ color: accent }}>
                  <Rocket className="size-3.5" />FLAGSHIP {String(f.number).padStart(2, "0")}
                </span>
                <StatusBadge s={pr?.status ?? "not_started"} />
              </div>
              <h3 className="relative mt-3 text-base font-semibold leading-snug">{f.name}</h3>
              <p className="relative mt-1.5 line-clamp-3 text-xs text-muted-foreground">{f.overview}</p>
              <dl className="relative mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                <div><dt className="text-muted-foreground">Backend</dt><dd>{f.mainBackend}</dd></div>
                <div><dt className="text-muted-foreground">Frontend</dt><dd>{f.frontend}</dd></div>
                <div className="col-span-2"><dt className="text-muted-foreground">Market</dt><dd>{f.market}</dd></div>
                {f.productionBar && <div className="col-span-2"><dt className="text-muted-foreground">Production bar</dt><dd>{f.productionBar}</dd></div>}
              </dl>
              <div className="relative mt-4">
                <p className="mb-1.5 text-[10.5px] font-medium uppercase tracking-wide text-muted-foreground">Key features</p>
                <ul className="space-y-1 text-xs">
                  {f.features.map((x) => (
                    <li key={x} className="flex gap-1.5"><Check className="mt-0.5 size-3 shrink-0" style={{ color: accent }} /><span>{x}</span></li>
                  ))}
                  {(f.newFeatures ?? []).map((x) => (
                    <li key={x} className="flex gap-1.5"><Sparkles className="mt-0.5 size-3 shrink-0" style={{ color: accent }} /><span><span className="font-medium" style={{ color: accent }}>New:</span> {x}</span></li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-4 flex flex-wrap gap-1">
                {f.fields.map((x) => <span key={x.label} className="rounded bg-muted px-1.5 py-0.5 text-[10.5px] text-muted-foreground">{x.label}</span>)}
              </div>
              <div className="relative mt-auto flex items-center gap-3 pt-5">
                <DifficultyBadge d={f.difficulty} />
                <Progress value={pct} height={4} color={accent} className="flex-1" />
                <span className="text-xs tabular text-muted-foreground">{pct}%</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
