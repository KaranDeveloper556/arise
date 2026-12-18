import { useMemo, useState } from "react";
import { Lock, Trophy } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader } from "@/components/shared/common";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { formatDate } from "@/utils/dateHelpers";
import { ACHIEVEMENT_CATEGORIES, evaluateAchievements, TIER_COLOR, type Achievement, type AchievementTier } from "@/services/achievementService";

const TIERS: AchievementTier[] = ["bronze", "silver", "gold", "platinum"];

export function AchievementBadge({ a, size = "md" }: { a: Achievement; size?: "sm" | "md" }) {
  const color = TIER_COLOR[a.tier];
  return (
    <div
      className={cn("grid shrink-0 place-items-center rounded-full border-2", size === "sm" ? "size-8" : "size-11")}
      style={a.unlocked ? { borderColor: color, background: `${color}22`, color } : undefined}
    >
      {a.unlocked ? <a.icon className={size === "sm" ? "size-4" : "size-5"} /> : <Lock className={cn("text-muted-foreground/60", size === "sm" ? "size-3.5" : "size-4")} />}
    </div>
  );
}

export default function AchievementsPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const all = useMemo(() => evaluateAchievements(catalog, data), [catalog, data]);
  const [cat, setCat] = useState<string>("All");
  const [show, setShow] = useState<"all" | "unlocked" | "locked">("all");
  const unlocked = all.filter((a) => a.unlocked);
  const list = all.filter((a) => (cat === "All" || a.category === cat) && (show === "all" || (show === "unlocked") === a.unlocked));
  // closest to unlocking first among locked ones
  const sorted = [...list].sort((a, b) => Number(b.unlocked) - Number(a.unlocked) || b.current / b.target - a.current / a.target);
  const nextUp = all.filter((a) => !a.unlocked && a.current > 0).sort((a, b) => b.current / b.target - a.current / a.target).slice(0, 3);

  return (
    <div>
      <PageHeader title="Achievements" description="Badges earned from your real progress: projects shipped, technologies mastered, streaks, learning and interview practice. Nothing here can be ticked by hand." />

      <div className="mb-6 grid gap-3 md:grid-cols-[1.2fr_2fr]">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-xl bg-yellow-500/15"><Trophy className="size-6 text-yellow-500" /></div>
            <div>
              <p className="text-2xl font-semibold tabular">{unlocked.length}<span className="text-sm font-normal text-muted-foreground"> / {all.length}</span></p>
              <p className="text-xs text-muted-foreground">achievements unlocked</p>
            </div>
          </div>
          <Progress value={(unlocked.length / all.length) * 100} className="mt-4" color="#eab308" />
          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            {TIERS.map((t) => (
              <div key={t} className="rounded-md border border-border py-2">
                <p className="text-lg font-semibold tabular" style={{ color: TIER_COLOR[t] }}>{unlocked.filter((a) => a.tier === t).length}</p>
                <p className="text-[10px] capitalize text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="mb-3 text-sm font-semibold">Closest to unlocking</p>
          {nextUp.length === 0 ? (
            <p className="text-xs text-muted-foreground">Start a project, log learning or practise an interview question and your nearest badges show up here.</p>
          ) : (
            <ul className="space-y-3">
              {nextUp.map((a) => (
                <li key={a.id} className="flex items-center gap-3">
                  <AchievementBadge a={a} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-sm"><span className="truncate font-medium">{a.title}</span><span className="text-xs tabular text-muted-foreground">{a.current}/{a.target}</span></div>
                    <Progress value={(a.current / a.target) * 100} height={4} className="mt-1" color={TIER_COLOR[a.tier]} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {["All", ...ACHIEVEMENT_CATEGORIES].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-3 py-1 text-xs cursor-pointer", cat === c ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
            {c}
          </button>
        ))}
        <span className="mx-1 h-4 w-px bg-border" />
        {(["all", "unlocked", "locked"] as const).map((s) => (
          <button key={s} onClick={() => setShow(s)} className={cn("rounded-full border px-3 py-1 text-xs capitalize cursor-pointer", show === s ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
            {s}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((a) => (
          <div key={a.id} className={cn("flex gap-3 rounded-xl border bg-card p-4", a.unlocked ? "border-border" : "border-dashed border-border opacity-80")}>
            <AchievementBadge a={a} />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className={cn("font-medium", !a.unlocked && "text-muted-foreground")}>{a.title}</p>
                <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] capitalize" style={{ color: TIER_COLOR[a.tier], background: `${TIER_COLOR[a.tier]}1a` }}>{a.tier}</span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{a.description}</p>
              {a.unlocked ? (
                <p className="mt-2 text-[11px] text-green-500">Unlocked{a.unlockedAt ? ` · ${formatDate(a.unlockedAt)}` : ""}</p>
              ) : (
                <div className="mt-2 flex items-center gap-2">
                  <Progress value={(a.current / a.target) * 100} height={4} className="flex-1" color={TIER_COLOR[a.tier]} />
                  <span className="text-[11px] tabular text-muted-foreground">{a.current}/{a.target}</span>
                </div>
              )}
              <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground/70">{a.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
