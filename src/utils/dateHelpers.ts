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

export const FREEZE_EVERY_DAYS = 7;
export const MAX_FREEZES = 2;

export interface StreakResult {
  current: number;
  longest: number;
  /** freezes banked right now (0..MAX_FREEZES) */
  freezes: number;
  /** missed days that a freeze covered */
  frozenDays: Set<string>;
  /** days active toward the next freeze (0..FREEZE_EVERY_DAYS-1) */
  towardNextFreeze: number;
  activeToday: boolean;
}

/**
 * Streak with freezes, derived purely from your active days (nothing stored):
 * every 7 active days in a streak earn one freeze (up to 2 banked).
 * A missed day spends a freeze automatically and the streak survives. Today never breaks a streak:
 * it is still "pending" until midnight.
 */
export function computeStreakWithFreezes(activeDays: Set<string>, today: Date = new Date()): StreakResult {
  const todayK = dayKey(today);
  const sorted = [...activeDays].filter((k) => k <= todayK).sort();
  const empty: StreakResult = { current: 0, longest: 0, freezes: 0, frozenDays: new Set(), towardNextFreeze: 0, activeToday: false };
  if (!sorted.length) return empty;
  let run = 0, longest = 0, freezes = 0, since = 0;
  const frozenDays = new Set<string>();
  let runFrozen: string[] = [];
  for (let d = new Date(sorted[0] + "T12:00:00"), guard = 0; dayKey(d) <= todayK && guard < 20000; d = addDays(d, 1), guard++) {
    const k = dayKey(d);
    if (activeDays.has(k)) {
      runFrozen = [];
      run++;
      since++;
      if (since >= FREEZE_EVERY_DAYS) { freezes = Math.min(MAX_FREEZES, freezes + 1); since = 0; }
    } else if (k === todayK) {
      // today is still open
    } else if (run > 0 && freezes > 0) {
      freezes--;
      frozenDays.add(k);
      runFrozen.push(k);
    } else {
      // the streak broke: freezes spent since the last active day saved nothing, so don't mark them
      runFrozen.forEach((x) => frozenDays.delete(x));
      runFrozen = [];
      run = 0;
      since = 0;
      freezes = 0;
    }
    longest = Math.max(longest, run);
  }
  return { current: run, longest, freezes, frozenDays, towardNextFreeze: since, activeToday: activeDays.has(todayK) };
}

export function minutesToHours(min: number) {
  return Math.round((min / 60) * 10) / 10;
}
