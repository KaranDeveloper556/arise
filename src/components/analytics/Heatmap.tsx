import { useEffect, useRef } from "react";
import { addDays, dayKey, formatDate, startOfWeek } from "@/utils/dateHelpers";

const SHADES = ["var(--muted)", "#1e3a8a", "#1d4ed8", "#3b82f6", "#93c5fd"];
const FROZEN = "#67e8f9";
const WEEKDAYS = ["Mon", "", "Wed", "", "Fri", "", ""];

/** GitHub-style contribution heatmap from real per-day activity. Frozen days are days a streak freeze covered. */
export function ActivityHeatmap({
  activity,
  weeks = 26,
  frozen,
}: {
  activity: Map<string, { events: number; minutes: number }>;
  weeks?: number;
  frozen?: Set<string>;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  // open on the most recent weeks when the grid is wider than its card
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [weeks]);
  const start = startOfWeek(addDays(new Date(), -7 * (weeks - 1)));
  const today = dayKey(new Date());
  const score = (v?: { events: number; minutes: number }) => (v ? v.events + Math.round(v.minutes / 30) : 0);
  const max = Math.max(1, ...[...activity.values()].map(score));
  const level = (s: number) => (s === 0 ? 0 : Math.min(4, Math.ceil((s / max) * 4)));
  const cols = Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, d) => dayKey(addDays(start, w * 7 + d))));
  // month label above the first week that starts in a new month
  const monthLabels = cols.map((col, i) => {
    const m = col[0].slice(5, 7);
    const prev = i > 0 ? cols[i - 1][0].slice(5, 7) : null;
    return m !== prev ? formatDate(col[0], { month: "short" }) : "";
  });

  return (
    <div>
      <div ref={scroller} className="flex gap-1.5 overflow-x-auto pb-1">
        <div className="sticky left-0 z-10 flex shrink-0 flex-col gap-[3px] bg-card pr-1 pt-4 text-[9px] leading-3 text-muted-foreground">
          {WEEKDAYS.map((d, i) => <span key={i} className="h-3">{d}</span>)}
        </div>
        <div>
          <div className="flex gap-[3px]">
            {monthLabels.map((m, i) => <span key={i} className="h-4 w-3 shrink-0 overflow-visible whitespace-nowrap text-[9px] text-muted-foreground">{m}</span>)}
          </div>
          <div className="flex gap-[3px]">
            {cols.map((col, i) => (
              <div key={i} className="flex flex-col gap-[3px]">
                {col.map((k) => {
                  const v = activity.get(k);
                  const s = score(v);
                  const isFrozen = !s && frozen?.has(k);
                  const bg = k > today ? "transparent" : isFrozen ? FROZEN : SHADES[level(s)];
                  const label = isFrozen
                    ? "streak freeze used"
                    : v && s ? `${v.events} action${v.events === 1 ? "" : "s"}, ${v.minutes} min learning` : "no activity";
                  return (
                    <div
                      key={k}
                      className={`size-3 rounded-[3px] ${k === today ? "ring-1 ring-foreground/60" : ""}`}
                      style={{ background: bg, opacity: isFrozen ? 0.75 : 1 }}
                      title={`${formatDate(k)} — ${label}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
        {frozen && <span className="flex items-center gap-1"><span className="size-2.5 rounded-[2px]" style={{ background: FROZEN, opacity: 0.75 }} />Freeze used</span>}
        <span className="flex items-center gap-1">Less {SHADES.map((c, i) => <span key={i} className="size-2.5 rounded-[2px]" style={{ background: c }} />)} More</span>
      </div>
    </div>
  );
}
