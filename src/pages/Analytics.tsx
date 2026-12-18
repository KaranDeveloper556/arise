import { Link, useSearchParams } from "react-router-dom";
import { Award, CalendarDays, CheckCircle2, Clock, Flame, Zap } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader, StatCard } from "@/components/shared/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ChartEmpty, CompletionByDifficulty, CompletionOverTime, DomainRadar, HorizontalCount, MasteryByDomain, MonthlyBars, WeeklyActivity } from "@/components/analytics/charts";
import { ActivityHeatmap } from "@/components/analytics/Heatmap";
import { JourneyGrid } from "@/components/dashboard/JourneyGrid";
import {
  completionByCategory,
  completionByDifficulty,
  cumulativeCompletions,
  dailyActivity,
  domainBreakdown,
  learningMinutes,
  monthlySeries,
  mostImplemented,
  projectStats,
  streakInfo,
  techStats,
  techTimeline,
  weeklySeries,
} from "@/services/analyticsService";
import { BANDS } from "@/data/catalog";
import { SERIES, TECH_STATUSES, TECH_STATUS_COLOR, TECH_STATUS_LABEL } from "@/data/constants";
import { addDays, dayKey, formatDate, minutesToHours, startOfWeek } from "@/utils/dateHelpers";

export default function AnalyticsPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const [search] = useSearchParams();
  const ps = projectStats(catalog, data);
  const ts = techStats(catalog, data);
  const streak = streakInfo(data);
  const domains = domainBreakdown(catalog, data);
  const monthly = monthlySeries(data, 12).map((m) => ({ ...m, hours: minutesToHours(m.minutes) }));
  const byCat = completionByCategory(catalog, data);
  const implemented = mostImplemented(data, catalog, 12);
  const timeline = techTimeline(data, catalog);
  const act = dailyActivity(data);
  const weekMin = learningMinutes(data, dayKey(startOfWeek(new Date())));
  const monthMin = learningMinutes(data, dayKey(new Date(new Date().getFullYear(), new Date().getMonth(), 1)));
  const last7 = Array.from({ length: 7 }, (_, i) => dayKey(addDays(new Date(), -i))).filter((k) => act.has(k)).length;

  return (
    <div>
      <PageHeader title="Analytics" description="A deeper look at your engineering journey. Every number is computed from what you've tracked — nothing is simulated." />
      <Tabs defaultValue={search.get("tab") ?? "projects"}>
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="technologies">Technologies</TabsTrigger>
          <TabsTrigger value="activity">Personal activity</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Completed projects" value={ps.completed} sub={`${ps.ladderCompleted} ladder · ${ps.flagshipsCompleted} flagship`} icon={CheckCircle2} accent="#22c55e" />
            <StatCard label="Overall completion" value={`${ps.percent}%`} sub={`of ${ps.total}`} />
            <StatCard label="In progress" value={ps.inProgress} />
            <StatCard label="Highest level completed" value={ps.level.highest || "—"} />
          </div>
          <Card>
            <CardHeader><CardTitle>Project progression · Level 1 → 100</CardTitle></CardHeader>
            <CardContent className="space-y-5">
              <JourneyGrid projects={catalog.projects} progress={data.projectProgress} current={ps.level.level} />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {BANDS.map((b) => {
                  const items = catalog.projects.filter((p) => p.bandId === b.id);
                  const done = items.filter((p) => data.projectProgress[p.id]?.status === "completed").length;
                  return (
                    <div key={b.id}>
                      <div className="flex justify-between text-xs"><span>L{b.from}–{b.to} {b.name}</span><span className="tabular text-muted-foreground">{done}/{items.length}</span></div>
                      <Progress value={(done / items.length) * 100} height={4} className="mt-1.5" color="#22c55e" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card><CardHeader><CardTitle>Completion by difficulty</CardTitle></CardHeader><CardContent><CompletionByDifficulty data={completionByDifficulty(catalog, data)} /></CardContent></Card>
            <Card><CardHeader><CardTitle>Monthly project completion</CardTitle></CardHeader><CardContent>{monthly.some((m) => m.completed) ? <MonthlyBars data={monthly} dataKey="completed" name="Projects completed" color="#22c55e" /> : <ChartEmpty>No projects completed in the last 12 months.</ChartEmpty>}</CardContent></Card>
            <Card><CardHeader><CardTitle>Cumulative completions</CardTitle></CardHeader><CardContent><CompletionOverTime data={cumulativeCompletions(data)} /></CardContent></Card>
            <Card>
              <CardHeader><CardTitle>Completion by category</CardTitle></CardHeader>
              <CardContent className="space-y-2.5">
                {byCat.map((c) => (
                  <div key={c.category}>
                    <div className="flex justify-between text-xs"><Link to={`/projects?category=${encodeURIComponent(c.category)}`} className="hover:text-primary">{c.category}</Link><span className="tabular text-muted-foreground">{c.completed}/{c.total}</span></div>
                    <Progress value={(c.completed / c.total) * 100} height={4} className="mt-1" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="technologies" className="space-y-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Mastered" value={ts.mastered} sub={`${ts.percentMastered}% of ${ts.total}`} icon={Award} accent="#22c55e" />
            <StatCard label="In progress" value={ts.active} sub="learning · practicing · comfortable" />
            <StatCard label="Not started" value={ts.not_started} />
            <StatCard label="Implemented in projects" value={new Set(Object.values(data.submissions).filter((s) => s.status === "submitted").flatMap((s) => s.techIds)).size} sub="distinct technologies" />
          </div>
          <Card>
            <CardHeader><CardTitle>Status distribution</CardTitle></CardHeader>
            <CardContent>
              <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                {TECH_STATUSES.map((s) => <div key={s} style={{ width: `${(ts[s] / ts.total) * 100}%`, background: s === "not_started" ? "transparent" : TECH_STATUS_COLOR[s] }} className="border-r-2 border-card last:border-r-0" />)}
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                {TECH_STATUSES.map((s) => <span key={s} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: s === "not_started" ? "var(--muted)" : TECH_STATUS_COLOR[s] }} />{TECH_STATUS_LABEL[s]} <span className="tabular text-foreground">{ts[s]}</span></span>)}
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card><CardHeader><CardTitle>Mastery by engineering domain</CardTitle></CardHeader><CardContent><MasteryByDomain data={domains} height={300} /></CardContent></Card>
            <Card><CardHeader><CardTitle>Domain coverage</CardTitle></CardHeader><CardContent><DomainRadar data={domains} height={300} /></CardContent></Card>
            <Card>
              <CardHeader><CardTitle>Most frequently implemented</CardTitle><p className="text-xs text-muted-foreground">Confirmed in submitted projects</p></CardHeader>
              <CardContent>{implemented.length ? <HorizontalCount data={implemented} name="Projects" color={SERIES[2]} /> : <ChartEmpty>Submit a project and confirm the technologies you used.</ChartEmpty>}</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Technology learning timeline</CardTitle></CardHeader>
              <CardContent>
                {timeline.length === 0 ? <ChartEmpty>Status changes will appear here.</ChartEmpty> : (
                  <ol className="max-h-72 space-y-2 overflow-y-auto border-l border-border pl-4">
                    {timeline.slice(0, 40).map((h, i) => (
                      <li key={i} className="text-xs">
                        <span className="font-mono text-muted-foreground">{formatDate(h.at, { day: "numeric", month: "short", year: "2-digit" })}</span>{" "}
                        <Link to={`/technologies/${h.id}`} className="font-medium hover:text-primary">{h.name}</Link>{" "}
                        <span className="text-muted-foreground">{TECH_STATUS_LABEL[h.from]} →</span> <span style={{ color: TECH_STATUS_COLOR[h.to] }}>{TECH_STATUS_LABEL[h.to]}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <StatCard label="Current streak" value={`${streak.current}d`} sub={`longest ${streak.longest}d · ${streak.freezes} freeze${streak.freezes === 1 ? "" : "s"}`} icon={Flame} accent="#f97316" />
            <StatCard label="Active days" value={streak.activeDays} sub={`${last7}/7 this week`} icon={CalendarDays} />
            <StatCard label="Total learning" value={`${minutesToHours(learningMinutes(data))} h`} icon={Clock} />
            <StatCard label="This week" value={`${minutesToHours(weekMin)} h`} />
            <StatCard label="This month" value={`${minutesToHours(monthMin)} h`} icon={Zap} />
          </div>
          <Card><CardHeader><CardTitle>Daily activity · last 12 months</CardTitle><p className="text-xs text-muted-foreground">Tracked actions plus learning time (30 min ≈ 1 action). Light-cyan days were covered by a streak freeze.</p></CardHeader><CardContent><ActivityHeatmap activity={act} weeks={53} frozen={streak.frozenDays} /></CardContent></Card>
          <div className="grid gap-4 lg:grid-cols-2">
            <Card><CardHeader><CardTitle>Weekly activity</CardTitle></CardHeader><CardContent><WeeklyActivity data={weeklySeries(data, 16)} /></CardContent></Card>
            <Card><CardHeader><CardTitle>Monthly learning hours</CardTitle></CardHeader><CardContent>{monthly.some((m) => m.hours) ? <MonthlyBars data={monthly} dataKey="hours" name="Hours" /> : <ChartEmpty>Log learning sessions to see monthly hours.</ChartEmpty>}</CardContent></Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
