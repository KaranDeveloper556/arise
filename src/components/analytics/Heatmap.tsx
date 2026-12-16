import { addDays, dayKey, formatDate, startOfWeek } from "@/utils/dateHelpers";

/** GitHub-style contribution heatmap from real per-day activity. */
export function ActivityHeatmap({ activity, weeks = 26 }: { activity: Map<string, { events: number; minutes: number }>; weeks?: number }) {
  const start = startOfWeek(addDays(new Date(), -7 * (weeks - 1)));
  const today = dayKey(new Date());
  const score = (v?: { events: number; minutes: number }) => (v ? v.events + Math.round(v.minutes / 30) : 0);
  const max = Math.max(1, ...[...activity.values()].map(score));
  const level = (s: number) => (s === 0 ? 0 : Math.min(4, Math.ceil((s / max) * 4)));
  const shades = ["var(--muted)", "#1e3a8a", "#1d4ed8", "#3b82f6", "#93c5fd"];
  const cols = Array.from({ length: weeks }, (_, w) => Array.from({ length: 7 }, (_, d) => dayKey(addDays(start, w * 7 + d))));
  return (
    <div>
      <div className="flex gap-[3px] overflow-x-auto pb-1">
        {cols.map((col, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {col.map((k) => {
              const v = activity.get(k);
              const s = score(v);
              return (
                <div
                  key={k}
                  className="size-3 rounded-[3px]"
                  style={{ background: k > today ? "transparent" : shades[level(s)] }}
                  title={`${formatDate(k)} — ${v ? `${v.events} action${v.events === 1 ? "" : "s"}, ${v.minutes} min learning` : "no activity"}`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
        Less {shades.map((c, i) => <span key={i} className="size-2.5 rounded-[2px]" style={{ background: c }} />)} More
      </div>
    </div>
  );
}
