export const nowIso = () => new Date().toISOString();

/** Local calendar day key, YYYY-MM-DD */
export function dayKey(d: Date | string): string {
  const x = typeof d === "string" ? new Date(d.length === 10 ? d + "T12:00:00" : d) : d;
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}

export const todayKey = () => dayKey(new Date());

export function monthKey(d: Date | string): string {
  return dayKey(d).slice(0, 7);
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function startOfWeek(d: Date): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (x.getDay() + 6) % 7; // Monday start
  return addDays(x, -day);
}

export function weekKey(d: Date | string): string {
  const x = typeof d === "string" ? new Date(d.length === 10 ? d + "T12:00:00" : d) : d;
  return dayKey(startOfWeek(x));
}

export function formatDate(d?: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  if (!d) return "—";
  const x = new Date(d.length === 10 ? d + "T12:00:00" : d);
  if (isNaN(x.getTime())) return "—";
  return x.toLocaleDateString(undefined, opts);
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  return formatDate(iso);
}

/** Consecutive active days ending today (or yesterday, so the streak survives until you code today). */
export function computeStreak(activeDays: Set<string>): { current: number; longest: number } {
  let current = 0;
  let cursor = new Date();
  if (!activeDays.has(dayKey(cursor))) cursor = addDays(cursor, -1);
  while (activeDays.has(dayKey(cursor))) {
    current++;
    cursor = addDays(cursor, -1);
  }
  const sorted = [...activeDays].sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const k of sorted) {
    if (prev && dayKey(addDays(new Date(prev + "T12:00:00"), 1)) === k) run++;
    else run = 1;
    longest = Math.max(longest, run);
    prev = k;
  }
  return { current, longest };
}

export function minutesToHours(min: number) {
  return Math.round((min / 60) * 10) / 10;
}
