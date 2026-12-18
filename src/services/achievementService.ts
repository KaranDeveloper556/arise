import {
  Award,
  BookCheck,
  BookOpen,
  Brain,
  CalendarRange,
  Code2,
  Cpu,
  Crown,
  Flag,
  Flame,
  GraduationCap,
  Layers,
  MessagesSquare,
  Mountain,
  Rocket,
  Scale,
  Snowflake,
  Sparkles,
  Swords,
  Target,
  Trophy,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Catalog } from "@/data/catalog";
import { BANDS } from "@/data/catalog";
import type { PersistedData } from "@/types/progress";
import type { TechStatus } from "@/types/technology";
import { dayKey } from "@/utils/dateHelpers";
import { streakInfo } from "./analyticsService";
import { latestScores } from "./interviewService";

export type AchievementTier = "bronze" | "silver" | "gold" | "platinum";
export type AchievementCategory = "Projects" | "Flagships" | "Technologies" | "Habits" | "Learning" | "Interview prep" | "Reflection";

export const TIER_COLOR: Record<AchievementTier, string> = {
  bronze: "#d97706",
  silver: "#94a3b8",
  gold: "#eab308",
  platinum: "#a78bfa",
};

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  tier: AchievementTier;
  icon: LucideIcon;
  current: number;
  target: number;
  unlocked: boolean;
  /** when it was earned, if the data can tell (completion or mastery dates) */
  unlockedAt?: string;
}

const PRACTICED: TechStatus[] = ["practicing", "comfortable", "mastered"];
const BACKEND_LANGS = ["java-21plus", "nodejs", "go", "rust-and-axum", "python-and-fastapi", "kotlin-and-ktor"];
const CORE_DOMAINS = ["frontend", "backend", "database", "ai", "testing", "devops", "infrastructure"];

/** Every achievement is computed from your real data, so nothing can drift or be faked. */
export function evaluateAchievements(catalog: Catalog, data: PersistedData): Achievement[] {
  const out: Achievement[] = [];
  const add = (a: Omit<Achievement, "unlocked" | "current"> & { current: number }, dates?: string[]) => {
    const current = Math.min(a.current, a.target);
    const unlocked = a.current >= a.target;
    const unlockedAt = unlocked && dates && dates.length >= a.target ? [...dates].sort()[a.target - 1] : undefined;
    out.push({ ...a, current, unlocked, unlockedAt });
  };

  // ── Projects ───────────────────────────────────────────────────────────
  const ladder = catalog.projects.filter((p) => !p.custom);
  const pp = data.projectProgress;
  const ladderDone = ladder.filter((p) => pp[p.id]?.status === "completed");
  const ladderDates = ladderDone.map((p) => pp[p.id]?.completedAt).filter((d): d is string => !!d);
  const started = [...Object.values(pp), ...Object.values(data.flagshipProgress)].filter((p) => p.status !== "not_started");
  add({ id: "first-start", title: "Ignition", description: "Start your first project.", category: "Projects", tier: "bronze", icon: Rocket, current: started.length, target: 1 }, started.map((p) => p.startedAt ?? p.updatedAt));
  const levelSteps: [number, string, AchievementTier, LucideIcon][] = [
    [1, "Shipped it", "bronze", Flag],
    [5, "Momentum", "bronze", Zap],
    [10, "Double digits", "silver", Layers],
    [25, "Quarter century", "silver", Mountain],
    [50, "Halfway there", "gold", Mountain],
    [100, "Master of the ladder", "platinum", Crown],
  ];
  for (const [n, title, tier, icon] of levelSteps)
    add({ id: `levels-${n}`, title, description: `Complete ${n} ladder level${n === 1 ? "" : "s"}.`, category: "Projects", tier, icon, current: ladderDone.length, target: n }, ladderDates);

  const tierByDifficulty: Record<string, AchievementTier> = { beginner: "bronze", intermediate: "silver", advanced: "silver", expert: "gold", master: "platinum" };
  for (const b of BANDS) {
    const inBand = ladder.filter((p) => p.level >= b.from && p.level <= b.to);
    const done = inBand.filter((p) => pp[p.id]?.status === "completed");
    const dates = done.map((p) => pp[p.id]?.completedAt).filter((d): d is string => !!d);
    add({ id: `band-${b.id}`, title: `${b.name} cleared`, description: `Complete every level from ${b.from} to ${b.to}.`, category: "Projects", tier: tierByDifficulty[b.difficulty] ?? "silver", icon: Trophy, current: done.length, target: inBand.length }, dates);
  }

  const perMonth = new Map<string, number>();
  ladderDates.forEach((d) => perMonth.set(dayKey(d).slice(0, 7), (perMonth.get(dayKey(d).slice(0, 7)) ?? 0) + 1));
  add({ id: "sprint-month", title: "Sprint month", description: "Complete 5 levels in one calendar month.", category: "Projects", tier: "gold", icon: CalendarRange, current: Math.max(0, ...perMonth.values()), target: 5 });

  // ── Flagships ──────────────────────────────────────────────────────────
  const fp = data.flagshipProgress;
  const flagStarted = catalog.flagships.filter((f) => fp[f.id] && fp[f.id].status !== "not_started");
  const flagDone = catalog.flagships.filter((f) => fp[f.id]?.status === "completed");
  const flagDates = flagDone.map((f) => fp[f.id]?.completedAt).filter((d): d is string => !!d);
  add({ id: "flagship-start", title: "Big bet", description: "Start a flagship project.", category: "Flagships", tier: "silver", icon: Rocket, current: flagStarted.length, target: 1 }, flagStarted.map((f) => fp[f.id]?.startedAt ?? fp[f.id]?.updatedAt ?? ""));
  add({ id: "flagship-1", title: "Founder mode", description: "Ship a complete flagship project.", category: "Flagships", tier: "gold", icon: Sparkles, current: flagDone.length, target: 1 }, flagDates);
  add({ id: "flagship-7", title: "Seven startups", description: "Ship all 7 flagship projects.", category: "Flagships", tier: "platinum", icon: Crown, current: flagDone.length, target: catalog.flagships.length }, flagDates);

  // ── Technologies ───────────────────────────────────────────────────────
  const tp = data.techProgress;
  const masteredDates = Object.values(tp).filter((t) => t.status === "mastered").map((t) => t.masteredAt ?? t.updatedAt);
  const masterSteps: [number, string, AchievementTier][] = [[1, "First mastery", "bronze"], [10, "Specialist", "silver"], [50, "Expert toolbox", "gold"], [100, "Walking roadmap", "platinum"]];
  for (const [n, title, tier] of masterSteps)
    add({ id: `master-${n}`, title, description: `Master ${n} technolog${n === 1 ? "y" : "ies"}.`, category: "Technologies", tier, icon: Award, current: masteredDates.length, target: n }, masteredDates);

  const submittedTech = new Set(Object.values(data.submissions).filter((s) => s.status === "submitted").flatMap((s) => s.techIds));
  const usedTech = (id: string) => PRACTICED.includes(tp[id]?.status ?? "not_started") || submittedTech.has(id);
  add({ id: "polyglot", title: "Backend polyglot", description: "Practise 3 backend languages (Java, Node.js, Go, Rust, Python, Kotlin).", category: "Technologies", tier: "gold", icon: Code2, current: BACKEND_LANGS.filter(usedTech).length, target: 3 });
  const domainsCovered = CORE_DOMAINS.filter((d) => catalog.technologies.some((t) => t.domainId === d && usedTech(t.id)));
  add({ id: "all-rounder", title: "All-rounder", description: "Practise at least one technology in all 7 core domains.", category: "Technologies", tier: "gold", icon: Cpu, current: domainsCovered.length, target: CORE_DOMAINS.length });

  // ── Habits ─────────────────────────────────────────────────────────────
  const streak = streakInfo(data);
  const streakSteps: [number, string, AchievementTier][] = [[3, "Warming up", "bronze"], [7, "Week warrior", "silver"], [30, "Unstoppable", "gold"], [100, "Centurion", "platinum"]];
  for (const [n, title, tier] of streakSteps)
    add({ id: `streak-${n}`, title, description: `Reach a ${n}-day build streak.`, category: "Habits", tier, icon: Flame, current: streak.longest, target: n });
  add({ id: "freeze-saved", title: "Ice cold", description: "Have a streak freeze save your streak.", category: "Habits", tier: "bronze", icon: Snowflake, current: streak.frozenDays.size, target: 1 });
  add({ id: "goals-5", title: "Goal getter", description: "Complete 5 goals.", category: "Habits", tier: "silver", icon: Target, current: data.goals.filter((g) => g.completedAt).length, target: 5 }, data.goals.map((g) => g.completedAt).filter((d): d is string => !!d));
  add({ id: "challenges-5", title: "Challenger", description: "Complete 5 challenges.", category: "Habits", tier: "silver", icon: Swords, current: data.challenges.filter((c) => c.status === "completed").length, target: 5 }, data.challenges.map((c) => c.completedAt).filter((d): d is string => !!d));

  // ── Learning ───────────────────────────────────────────────────────────
  const hours = data.learning.reduce((a, l) => a + l.minutes, 0) / 60;
  const hourSteps: [number, string, AchievementTier][] = [[10, "Curious mind", "bronze"], [50, "Deep diver", "silver"], [100, "Scholar", "gold"]];
  for (const [n, title, tier] of hourSteps)
    add({ id: `hours-${n}`, title, description: `Log ${n} hours of learning.`, category: "Learning", tier, icon: GraduationCap, current: Math.floor(hours), target: n });
  const readDates = data.resources.filter((r) => r.status === "done").map((r) => r.doneAt ?? r.createdAt);
  add({ id: "bookworm", title: "Bookworm", description: "Finish 10 saved resources.", category: "Learning", tier: "silver", icon: BookCheck, current: readDates.length, target: 10 }, readDates);
  add({ id: "journal-10", title: "Reflective engineer", description: "Write 10 journal entries.", category: "Learning", tier: "silver", icon: BookOpen, current: data.journal.length, target: 10 }, data.journal.map((j) => j.createdAt));

  // ── Interview prep ─────────────────────────────────────────────────────
  const attempts = data.interviewAttempts;
  add({ id: "interview-1", title: "First rep", description: "Answer your first interview practice question.", category: "Interview prep", tier: "bronze", icon: MessagesSquare, current: attempts.length, target: 1 }, attempts.map((a) => a.at));
  add({ id: "interview-25", title: "Practice makes perfect", description: "Answer 25 interview practice questions.", category: "Interview prep", tier: "silver", icon: MessagesSquare, current: attempts.length, target: 25 }, attempts.map((a) => a.at));
  const ready = [...latestScores(attempts).values()].filter((a) => a.score >= 5).length;
  add({ id: "interview-ready", title: "Interview-ready", description: "Rate 10 different questions 5/5 on your latest answer.", category: "Interview prep", tier: "gold", icon: Brain, current: ready, target: 10 });

  // ── Reflection ─────────────────────────────────────────────────────────
  const tradeoffs = Object.values(data.submissions).filter((s) => s.status === "submitted" && s.decisions.trim());
  add({ id: "tradeoffs-5", title: "Trade-off thinker", description: "Submit 5 projects with written design decisions.", category: "Reflection", tier: "silver", icon: Scale, current: tradeoffs.length, target: 5 }, tradeoffs.map((s) => s.submittedAt ?? s.updatedAt));

  return out;
}

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = ["Projects", "Flagships", "Technologies", "Habits", "Learning", "Interview prep", "Reflection"];
