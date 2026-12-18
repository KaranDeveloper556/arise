import { CalendarDays, Flame, Snowflake, Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ActivityHeatmap } from "@/components/analytics/Heatmap";
import { dailyActivity, streakInfo } from "@/services/analyticsService";
import { FREEZE_EVERY_DAYS, MAX_FREEZES } from "@/utils/dateHelpers";
import type { PersistedData } from "@/types/progress";

/** Build streak with automatic freezes plus a full-year activity heatmap. */
export function StreakCard({ data, weeks = 53 }: { data: PersistedData; weeks?: number }) {
  const s = streakInfo(data);
  const act = dailyActivity(data);
  const message = s.activeToday
    ? "Today counts. Your streak is safe."
    : s.current > 0
      ? `Log anything today to keep your ${s.current}-day streak${s.freezes ? ` (a freeze covers you if you miss it)` : ""}.`
      : "Start a streak: start a task, log learning, write a journal entry or practise an interview question.";

  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <div>
          <CardTitle className="flex items-center gap-1.5"><Flame className="size-4 text-orange-400" />Build streak</CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">{message}</p>
        </div>
        <Link to="/analytics?tab=activity" className="text-xs text-muted-foreground hover:text-foreground">Activity →</Link>
      </CardHeader>
      <CardContent className="grid gap-5 lg:grid-cols-[220px_1fr]">
        <div className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1">
          <div className="rounded-lg border border-orange-500/30 bg-orange-500/5 p-3">
            <p className="text-[11px] text-muted-foreground">Current streak</p>
            <p className="mt-0.5 flex items-baseline gap-1 text-3xl font-semibold tabular">{s.current}<span className="text-sm font-normal text-muted-foreground">day{s.current === 1 ? "" : "s"}</span></p>
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="flex items-center gap-1 text-[11px] text-muted-foreground"><Snowflake className="size-3 text-cyan-300" />Streak freezes</p>
            <div className="mt-1 flex gap-1">
              {Array.from({ length: MAX_FREEZES }, (_, i) => (
                <Snowflake key={i} className={`size-5 ${i < s.freezes ? "text-cyan-300" : "text-muted-foreground/30"}`} aria-hidden />
              ))}
              <span className="sr-only">{s.freezes} of {MAX_FREEZES} freezes banked</span>
            </div>
            <Progress value={(s.towardNextFreeze / FREEZE_EVERY_DAYS) * 100} height={3} className="mt-2" color="#67e8f9" />
            <p className="mt-1 text-[10.5px] text-muted-foreground">
              {s.freezes >= MAX_FREEZES ? "Bank full" : `${FREEZE_EVERY_DAYS - s.towardNextFreeze} more active day${FREEZE_EVERY_DAYS - s.towardNextFreeze === 1 ? "" : "s"} earns a freeze`}
            </p>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs">
            <span className="flex items-center gap-1 text-muted-foreground"><Trophy className="size-3.5 text-yellow-500" />Longest</span>
            <span className="font-medium tabular">{s.longest}d</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs">
            <span className="flex items-center gap-1 text-muted-foreground"><CalendarDays className="size-3.5" />Active days</span>
            <span className="font-medium tabular">{s.activeDays}</span>
          </div>
        </div>
        <div className="min-w-0">
          <ActivityHeatmap activity={act} weeks={weeks} frozen={s.frozenDays} />
          <p className="mt-2 text-[11px] text-muted-foreground">
            Every {FREEZE_EVERY_DAYS} active days earns a freeze (up to {MAX_FREEZES}). A missed day uses one automatically, so one off day doesn't reset your streak.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
