import type { Catalog } from "@/data/catalog";
import type { PersistedData, Goal } from "@/types/progress";
import type { Difficulty } from "@/types/project";
import type { TechStatus } from "@/types/technology";
import { DIFFICULTIES, PROJECT_CATEGORIES } from "@/data/constants";
import { addDays, computeStreakWithFreezes, dayKey, monthKey, startOfWeek, weekKey } from "@/utils/dateHelpers";
import { currentLevel, flagshipPercent } from "./progressService";

export function techStatusOf(data: PersistedData, id: string): TechStatus {
  return data.techProgress[id]?.status ?? "not_started";
}

export function projectStats(catalog: Catalog, data: PersistedData) {
  const ladder = catalog.projects.filter((p) => !p.custom);
  const count = (st: string) => ladder.filter((p) => (data.projectProgress[p.id]?.status ?? "not_started") === st).length;
  const flagCount = (st: string) => catalog.flagships.filter((f) => (data.flagshipProgress[f.id]?.status ?? "not_started") === st).length;
  const completed = count("completed") + flagCount("completed");
  const inProgress = count("in_progress") + flagCount("in_progress");
  const onHold = count("on_hold") + flagCount("on_hold");
  const total = ladder.length + catalog.flagships.length;
  return {
    total,
    standard: ladder.length,
    flagships: catalog.flagships.length,
    custom: catalog.projects.length - ladder.length,
    completed,
    ladderCompleted: count("completed"),
    flagshipsCompleted: flagCount("completed"),
    inProgress,
    onHold,
    notStarted: total - completed - inProgress - onHold,
    percent: total ? Math.round((completed / total) * 100) : 0,
    level: currentLevel(catalog.projects, data.projectProgress),
  };
}

export function techStats(catalog: Catalog, data: PersistedData) {
  const counts: Record<TechStatus, number> = { not_started: 0, learning: 0, practicing: 0, comfortable: 0, mastered: 0 };
  for (const t of catalog.technologies) counts[techStatusOf(data, t.id)]++;
  const active = counts.learning + counts.practicing + counts.comfortable;
  return { total: catalog.technologies.length, ...counts, active, percentMastered: Math.round((counts.mastered / Math.max(1, catalog.technologies.length)) * 1000) / 10 };
}

export function domainBreakdown(catalog: Catalog, data: PersistedData) {
  return catalog.domains.map((d) => {
    const ids = new Set(catalog.technologies.filter((t) => t.domainId === d.id).map((t) => t.id));
    let mastered = 0, active = 0;
    ids.forEach((id) => {
      const s = techStatusOf(data, id);
      if (s === "mastered") mastered++;
      else if (s !== "not_started") active++;
    });
    return { id: d.id, name: d.name, total: ids.size, mastered, active, notStarted: ids.size - mastered - active, percent: Math.round((mastered / Math.max(1, ids.size)) * 100) };
  });
}

export function completionByDifficulty(catalog: Catalog, data: PersistedData) {
  return DIFFICULTIES.map((d: Difficulty) => {
    const ps = catalog.projects.filter((p) => !p.custom && p.difficulty === d);
    return { difficulty: d, total: ps.length, completed: ps.filter((p) => data.projectProgress[p.id]?.status === "completed").length };
  });
}

export function completionByCategory(catalog: Catalog, data: PersistedData) {
  const cats = [...PROJECT_CATEGORIES, ...data.settings.customCategories];
  return cats
    .map((c) => {
      const ps = catalog.projects.filter((p) => p.categories.includes(c) || data.projectProgress[p.id]?.extraCategories.includes(c));
      return { category: c, total: ps.length, completed: ps.filter((p) => data.projectProgress[p.id]?.status === "completed").length };
    })
    .filter((x) => x.total > 0);
}

/** Completed-date of every finished project/flagship, sorted. */
export function completionDates(data: PersistedData): string[] {
  return [...Object.values(data.projectProgress), ...Object.values(data.flagshipProgress)]
    .filter((p) => p.status === "completed" && p.completedAt)
    .map((p) => dayKey(p.completedAt!))
    .sort();
}

export function cumulativeCompletions(data: PersistedData) {
  const dates = completionDates(data);
  const byMonth = new Map<string, number>();
  dates.forEach((d) => byMonth.set(d.slice(0, 7), (byMonth.get(d.slice(0, 7)) ?? 0) + 1));
  const months = [...byMonth.keys()].sort();
  if (!months.length) return [];
  // fill gaps between first and current month
  const out: { month: string; completed: number; cumulative: number }[] = [];
  let [y, m] = months[0].split("-").map(Number);
  const end = monthKey(new Date());
  let cum = 0;
  for (let guard = 0; guard < 240; guard++) {
    const key = `${y}-${String(m).padStart(2, "0")}`;
    const c = byMonth.get(key) ?? 0;
    cum += c;
    out.push({ month: key, completed: c, cumulative: cum });
    if (key >= end) break;
    m++;
    if (m > 12) { m = 1; y++; }
  }
  return out;
}

/** Per-day activity: events + learning minutes. Nothing is synthesised: empty days stay 0. */
export function dailyActivity(data: PersistedData) {
  const map = new Map<string, { events: number; minutes: number }>();
  const bump = (k: string, e: number, m: number) => {
    const cur = map.get(k) ?? { events: 0, minutes: 0 };
    cur.events += e;
    cur.minutes += m;
    map.set(k, cur);
  };
  data.activity.forEach((a) => bump(dayKey(a.at), 1, 0));
  data.learning.forEach((l) => bump(dayKey(l.date), 0, l.minutes));
  data.journal.forEach((j) => { if (!data.activity.some((a) => a.refId === j.id)) bump(dayKey(j.date), 1, 0); });
  return map;
}

/** Current/longest streak (with automatic freezes), banked freezes and number of active days. */
export function streakInfo(data: PersistedData) {
  const days = new Set([...dailyActivity(data)].filter(([, v]) => v.events + v.minutes > 0).map(([k]) => k));
  return { ...computeStreakWithFreezes(days), activeDays: days.size };
}

export function learningMinutes(data: PersistedData, from?: string) {
  return data.learning.filter((l) => !from || dayKey(l.date) >= from).reduce((a, l) => a + (l.minutes || 0), 0);
}

export function weeklySeries(data: PersistedData, weeks = 12) {
  const act = dailyActivity(data);
  const start = startOfWeek(addDays(new Date(), -7 * (weeks - 1)));
  const out: { week: string; minutes: number; events: number }[] = [];
  for (let i = 0; i < weeks; i++) {
    const ws = addDays(start, i * 7);
    let minutes = 0, events = 0;
    for (let d = 0; d < 7; d++) {
      const v = act.get(dayKey(addDays(ws, d)));
      if (v) { minutes += v.minutes; events += v.events; }
    }
    out.push({ week: weekKey(ws), minutes, events });
  }
  return out;
}

export function monthlySeries(data: PersistedData, months = 12) {
  const act = dailyActivity(data);
  const now = new Date();
  const out: { month: string; minutes: number; events: number; completed: number }[] = [];
  const completions = completionDates(data);
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = monthKey(d);
    let minutes = 0, events = 0;
    act.forEach((v, k) => { if (k.startsWith(key)) { minutes += v.minutes; events += v.events; } });
    out.push({ month: key, minutes, events, completed: completions.filter((c) => c.startsWith(key)).length });
  }
  return out;
}

export function mostImplemented(data: PersistedData, catalog: Catalog, n = 10) {
  const counts = new Map<string, number>();
  Object.values(data.submissions).filter((s) => s.status === "submitted").forEach((s) => s.techIds.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  return [...counts.entries()]
    .map(([id, count]) => ({ id, name: catalog.techById.get(id)?.name ?? id, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, n);
}

export function techTimeline(data: PersistedData, catalog: Catalog) {
  return Object.entries(data.techProgress)
    .flatMap(([id, t]) => t.history.map((h) => ({ ...h, id, name: catalog.techById.get(id)?.name ?? id })))
    .sort((a, b) => b.at.localeCompare(a.at));
}

export function flagshipOverview(catalog: Catalog, data: PersistedData) {
  return catalog.flagships.map((f) => ({ f, status: data.flagshipProgress[f.id]?.status ?? "not_started", percent: flagshipPercent(data.flagshipProgress[f.id], f) }));
}

/** Progress of a goal: manual goals store `current`; linked goals are computed from real data. */
export function goalProgress(g: Goal, catalog: Catalog, data: PersistedData): { current: number; target: number; percent: number; auto: boolean } {
  let current = g.current, target = Math.max(1, g.target), auto = true;
  switch (g.kind) {
    case "project": {
      const st = data.projectProgress[g.targetId ?? ""]?.status ?? data.flagshipProgress[g.targetId ?? ""]?.status;
      current = st === "completed" ? 1 : 0; target = 1; break;
    }
    case "technology": {
      const order: TechStatus[] = ["not_started", "learning", "practicing", "comfortable", "mastered"];
      current = order.indexOf(techStatusOf(data, g.targetId ?? "")); target = 4; break;
    }
    case "project_count":
      current = completionDates(data).filter((d) => d >= g.startDate && (!g.dueDate || d <= g.dueDate)).length; break;
    case "learning_hours":
      current = Math.round((data.learning.filter((l) => dayKey(l.date) >= g.startDate && (!g.dueDate || dayKey(l.date) <= g.dueDate)).reduce((a, l) => a + l.minutes, 0) / 60) * 10) / 10; break;
    default:
      auto = false;
  }
  void catalog;
  return { current, target, percent: Math.min(100, Math.round((current / target) * 100)), auto };
}
