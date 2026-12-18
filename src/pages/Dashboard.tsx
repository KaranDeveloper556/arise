import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Award, BookOpenCheck, CheckCircle2, Circle, CircleDashed, Clock, Cpu, Flame, FolderKanban, Gauge, Layers, Rocket, Target, Trophy } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { StatCard, SectionTitle, LevelTag } from "@/components/shared/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { JourneyGrid } from "@/components/dashboard/JourneyGrid";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { StreakCard } from "@/components/dashboard/StreakCard";
import { AchievementBadge } from "@/pages/Achievements";
import { evaluateAchievements } from "@/services/achievementService";
import { CompletionByDifficulty, CompletionOverTime, DomainRadar, MasteryByDomain, WeeklyActivity } from "@/components/analytics/charts";
import {
  completionByDifficulty,
  cumulativeCompletions,
  domainBreakdown,
  flagshipOverview,
  goalProgress,
  learningMinutes,
  projectStats,
  streakInfo,
  techStats,
  weeklySeries,
} from "@/services/analyticsService";
import { defaultProjectTasks, projectPercent, tasksOf, upcomingProjects } from "@/services/progressService";
import { bandFor } from "@/data/catalog";
import { GOAL_PERIOD_LABEL, PROJECT_STATUS_COLOR } from "@/data/constants";
import { minutesToHours, formatDate } from "@/utils/dateHelpers";
import { TechChip } from "@/components/technologies/TechChip";
import { projectTechIds } from "@/utils/technologyMapping";

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Burning the midnight oil" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export default function DashboardPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const ps = projectStats(catalog, data);
  const ts = techStats(catalog, data);
  const streak = streakInfo(data);
  const minutes = learningMinutes(data);
  const domains = domainBreakdown(catalog, data);
  const next = ps.level.next;
  const nextBand = next ? bandFor(next.level) : undefined;
  const inProgress = catalog.projects.filter((p) => data.projectProgress[p.id]?.status === "in_progress");
  const flagsInProgress = catalog.flagships.filter((f) => data.flagshipProgress[f.id]?.status === "in_progress");
  const upcoming = upcomingProjects(catalog.projects, data.projectProgress, 5).filter((p) => p.id !== next?.id).slice(0, 4);
  const flags = flagshipOverview(catalog, data);
  const achievements = evaluateAchievements(catalog, data);
  const earned = achievements.filter((x) => x.unlocked).sort((x, y) => (y.unlockedAt ?? "").localeCompare(x.unlockedAt ?? ""));
  const nextBadge = achievements.filter((x) => !x.unlocked).sort((x, y) => y.current / y.target - x.current / x.target)[0];
  const goals = data.goals.filter((g) => !g.completedAt && (g.period === "weekly" || g.period === "monthly" || g.period === "daily")).slice(0, 5);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="surface relative overflow-hidden rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
        <div className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-fuchsia-500/[0.07] blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{greeting()} · {formatDate(new Date().toISOString(), { weekday: "long", day: "numeric", month: "long" })}</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
              {ps.level.allDone ? "All 100 levels complete." : <>You're on <span className="bg-gradient-to-r from-indigo-600 via-primary to-fuchsia-600 bg-clip-text dark:from-indigo-300 dark:to-fuchsia-300 text-transparent">Level {String(ps.level.level).padStart(2, "0")}</span></>}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {ps.ladderCompleted} of {ps.standard} levels and {ps.flagshipsCompleted} of {ps.flagships} flagships shipped · {ts.mastered} technologies mastered
            </p>
          </div>
          {next && (
            <Link to={`/projects/${next.id}`} className="group flex min-w-0 items-center gap-4 rounded-xl border border-border bg-background/60 p-4 backdrop-blur transition-colors hover:border-primary/50 lg:max-w-md">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Next recommended · {nextBand?.name}</p>
                <p className="mt-0.5 truncate font-medium"><LevelTag level={next.level} /> {next.name}</p>
                <p className="truncate text-xs text-muted-foreground">{next.description}</p>
              </div>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-6">
        <StatCard label="Total projects" value={ps.total} sub={`${ps.standard} standard · ${ps.flagships} flagship`} icon={FolderKanban} />
        <StatCard label="Completed" value={ps.completed} sub={`${ps.percent}% overall`} icon={CheckCircle2} accent="#22c55e" />
        <StatCard label="In progress" value={ps.inProgress} sub={ps.onHold ? `${ps.onHold} on hold` : "active builds"} icon={CircleDashed} accent="#3b82f6" />
        <StatCard label="Not started" value={ps.notStarted} icon={Circle} />
        <StatCard label="Current level" value={ps.level.allDone ? "100" : String(ps.level.level).padStart(2, "0")} sub={`highest done: ${ps.level.highest || "—"}`} icon={Gauge} accent="var(--primary)" />
        <StatCard label="Coding streak" value={`${streak.current}d`} sub={`longest ${streak.longest}d · ${streak.freezes} freeze${streak.freezes === 1 ? "" : "s"}`} icon={Flame} accent="#f97316" />
        <StatCard label="Technologies" value={ts.total} sub="roadmap + ladder stacks" icon={Cpu} />
        <StatCard label="Mastered" value={ts.mastered} sub={`${ts.percentMastered}% of roadmap`} icon={Award} accent="#22c55e" />
        <StatCard label="Currently learning" value={ts.active} sub="learning → comfortable" icon={BookOpenCheck} accent="#38bdf8" />
        <StatCard label="Learning hours" value={minutesToHours(minutes)} sub={`${data.learning.length} sessions`} icon={Clock} />
        <StatCard label="Overall completion" value={`${ps.percent}%`} sub={`${ps.completed}/${ps.total}`} icon={Trophy} accent="#eab308" />
        <StatCard label="Active goals" value={data.goals.filter((g) => !g.completedAt).length} sub={`${data.goals.filter((g) => g.completedAt).length} completed`} icon={Target} />
      </div>

      <StreakCard data={data} />

      <Link to="/achievements" className="surface surface-interactive flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border bg-card px-4 py-3">
        <div className="flex items-center gap-2 text-sm"><Trophy className="size-4 text-yellow-500" /><span className="font-medium">Achievements</span><span className="tabular text-muted-foreground">{earned.length}/{achievements.length}</span></div>
        <div className="order-last flex w-full min-w-0 gap-1.5 overflow-hidden sm:order-none sm:w-auto sm:flex-1">
          {earned.length ? earned.slice(0, 8).map((x) => <span key={x.id} title={x.title}><AchievementBadge a={x} size="sm" /></span>) : <span className="text-xs text-muted-foreground">No badges yet. Ship a level or keep a 3-day streak to earn your first.</span>}
        </div>
        {nextBadge && <span className="ml-auto text-xs text-muted-foreground sm:ml-0">Next: <span className="text-foreground">{nextBadge.title}</span> · {nextBadge.current}/{nextBadge.target}</span>}
      </Link>

      <Card>
        <CardHeader className="flex-row items-center justify-between gap-4">
          <div><CardTitle>Engineering journey</CardTitle><p className="text-xs text-muted-foreground">Level 01 → Level 100</p></div>
          <div className="w-28 shrink-0 sm:w-40"><Progress value={ps.ladderCompleted} color="#22c55e" /><p className="mt-1 text-right text-[11px] text-muted-foreground tabular">{ps.ladderCompleted}%</p></div>
        </CardHeader>
        <CardContent><JourneyGrid projects={catalog.projects} progress={data.projectProgress} current={ps.level.level} /></CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Continue building</CardTitle></CardHeader>
          <CardContent>
            {inProgress.length + flagsInProgress.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border p-6 text-center">
                <p className="text-sm">Nothing in progress.</p>
                {next && <Button asChild size="sm" className="mt-3"><Link to={`/projects/${next.id}`}>Start L{String(next.level).padStart(2, "0")} · {next.name}</Link></Button>}
              </div>
            ) : (
              <ul className="space-y-3">
                {inProgress.map((p) => {
                  const pr = data.projectProgress[p.id];
                  const pct = projectPercent(pr.status, tasksOf(pr, defaultProjectTasks(p, catalog)));
                  const ids = pr.implementedTechIds.length ? pr.implementedTechIds : projectTechIds(p.stack);
                  return (
                    <li key={p.id} className="rounded-lg border border-border p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2"><LevelTag level={p.level} /><span className="font-medium">{p.name}</span><DifficultyBadge d={p.difficulty} /></div>
                        <Button asChild size="sm" variant="secondary"><Link to={`/projects/${p.id}?tab=checklist`}>Continue<ArrowRight /></Link></Button>
                      </div>
                      <div className="mt-2 flex items-center gap-2"><Progress value={pct} className="flex-1" height={4} color={PROJECT_STATUS_COLOR.in_progress} /><span className="text-xs tabular text-muted-foreground">{pct}%</span></div>
                      <div className="mt-2 flex flex-wrap gap-1">{ids.slice(0, 6).map((t) => <TechChip key={t} id={t} className="py-0.5" />)}</div>
                    </li>
                  );
                })}
                {flagsInProgress.map((f) => {
                  const o = flags.find((x) => x.f.id === f.id)!;
                  return (
                    <li key={f.id} className="rounded-lg border border-indigo-500/30 bg-indigo-500/5 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2"><Rocket className="size-3.5 text-primary" /><span className="font-medium">{f.name}</span></div>
                        <Button asChild size="sm" variant="secondary"><Link to={`/advanced-projects/${f.id}?tab=roadmap`}>Continue<ArrowRight /></Link></Button>
                      </div>
                      <div className="mt-2 flex items-center gap-2"><Progress value={o.percent} className="flex-1" height={4} /><span className="text-xs tabular text-muted-foreground">{o.percent}%</span></div>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
          <CardContent><ActivityFeed events={data.activity} limit={9} /></CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between"><CardTitle>Next on the ladder</CardTitle><Link to="/projects?status=not_started" className="text-xs text-muted-foreground hover:text-foreground">All →</Link></CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {upcoming.map((p) => (
                <li key={p.id}><Link to={`/projects/${p.id}`} className="flex items-center justify-between gap-2 rounded-md px-2 py-2 hover:bg-muted/50">
                  <span className="min-w-0 truncate text-sm"><LevelTag level={p.level} /> {p.name}</span><DifficultyBadge d={p.difficulty} />
                </Link></li>
              ))}
              {upcoming.length === 0 && <li className="text-xs text-muted-foreground">No more unstarted levels.</li>}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between"><CardTitle>Advanced projects</CardTitle><Link to="/advanced-projects" className="text-xs text-muted-foreground hover:text-foreground">All →</Link></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {flags.map(({ f, status, percent }) => (
                <li key={f.id}><Link to={`/advanced-projects/${f.id}`} className="block rounded-md px-2 py-1.5 hover:bg-muted/50">
                  <div className="flex items-center justify-between gap-2 text-sm"><span className="truncate">{f.name}</span><StatusBadge s={status} /></div>
                  <Progress value={percent} height={3} className="mt-1.5" />
                </Link></li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between"><CardTitle>Personal goals</CardTitle><Link to="/goals" className="text-xs text-muted-foreground hover:text-foreground">Manage →</Link></CardHeader>
          <CardContent>
            {goals.length === 0 ? (
              <div className="py-4 text-center text-xs text-muted-foreground">No active weekly or monthly goals.<br /><Link to="/goals" className="text-primary">Set one →</Link></div>
            ) : (
              <ul className="space-y-3">
                {goals.map((g) => {
                  const p = goalProgress(g, catalog, data);
                  return (
                    <li key={g.id}>
                      <div className="flex items-center justify-between gap-2 text-sm"><span className="truncate">{g.title}</span><span className="text-[11px] text-muted-foreground">{GOAL_PERIOD_LABEL[g.period]}</span></div>
                      <div className="mt-1 flex items-center gap-2"><Progress value={p.percent} height={4} className="flex-1" /><span className="text-[11px] tabular text-muted-foreground">{p.current}/{p.target}</span></div>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div>
        <SectionTitle action={<Link to="/technologies" className="text-xs text-muted-foreground hover:text-foreground">Roadmap →</Link>}>Technology progress</SectionTitle>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-9">
          {domains.map((d) => (
            <Link key={d.id} to={`/technologies?domain=${d.id}`} className="rounded-lg border border-border bg-card p-3 hover:bg-card-hover">
              <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-1 font-medium"><Layers className="size-3 text-muted-foreground" />{d.name.replace(" manager skills", "").replace(" and production", "")}</span></div>
              <div className="mt-2 text-lg font-semibold tabular">{d.mastered}<span className="text-xs font-normal text-muted-foreground">/{d.total}</span></div>
              <Progress value={d.percent} height={3} color="#22c55e" className="mt-1" />
              <p className="mt-1 text-[10.5px] text-muted-foreground">{d.active} learning · {d.total - d.mastered} remaining</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Project completion over time</CardTitle></CardHeader><CardContent><CompletionOverTime data={cumulativeCompletions(data)} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Learning activity · last 12 weeks</CardTitle></CardHeader><CardContent><WeeklyActivity data={weeklySeries(data, 12)} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Technologies mastered by category</CardTitle></CardHeader><CardContent><MasteryByDomain data={domains} /></CardContent></Card>
        <Card><CardHeader><CardTitle>Progress across engineering domains</CardTitle></CardHeader><CardContent><DomainRadar data={domains} /></CardContent></Card>
        <Card className="lg:col-span-2"><CardHeader><CardTitle>Project completion by difficulty</CardTitle></CardHeader><CardContent><CompletionByDifficulty data={completionByDifficulty(catalog, data)} /></CardContent></Card>
      </div>
    </div>
  );
}
