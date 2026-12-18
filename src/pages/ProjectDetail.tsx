import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ListChecks, Play, Sparkles, Tag, X } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { bandFor, SOURCE_GUIDANCE } from "@/data/catalog";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ChecklistEditor } from "@/components/tracking/ChecklistEditor";
import { StackByDomain } from "@/components/projects/TechBreakdown";
import { SubmissionForm } from "@/components/tracking/SubmissionForm";
import { WorkStatusControl } from "@/components/projects/WorkStatusControl";
import { NoteField } from "@/components/projects/NotesEditor";
import { EmptyState, LevelTag } from "@/components/shared/common";
import { TechChip } from "@/components/technologies/TechChip";
import { defaultProjectTasks, projectPercent, tasksOf } from "@/services/progressService";
import { projectTechIds } from "@/utils/technologyMapping";
import { formatDate } from "@/utils/dateHelpers";
import { PROJECT_CATEGORIES } from "@/data/constants";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/input";
import { defaultProjectProgress } from "@/store/defaults";
import { LinkedResources } from "@/components/shared/LinkedResources";
import { InterviewPrepPanel } from "@/components/projects/InterviewPrepPanel";
import { questionsForProject } from "@/services/interviewService";

export default function ProjectDetailPage() {
  const { projectId = "" } = useParams();
  const catalog = useCatalog();
  const navigate = useNavigate();
  const p = catalog.projectById.get(projectId);
  const progress = useAppStore((s) => s.projectProgress[projectId]);
  const customQuestions = useAppStore((s) => s.interviewQuestions);
  const settings = useAppStore((s) => s.settings);
  const a = useAppStore.getState();
  const [search] = useSearchParams();
  const [tab, setTab] = useState(search.get("tab") ?? "overview");

  if (!p) return <EmptyState icon={X} title="Project not found" description="This project id doesn't exist." action={<Button asChild variant="secondary"><Link to="/projects">Back to projects</Link></Button>} />;

  const pr = progress ?? defaultProjectProgress();
  const defaults = defaultProjectTasks(p, catalog);
  const tasks = tasksOf(progress, defaults);
  const pct = projectPercent(pr.status, tasks);
  const band = p.custom ? undefined : bandFor(p.level);
  const allDone = tasks.length > 0 && tasks.every((t) => t.done);
  const ladder = catalog.projects.filter((x) => !x.custom);
  const idx = ladder.findIndex((x) => x.id === p.id);
  const prev = idx > 0 ? ladder[idx - 1] : undefined;
  const next = idx >= 0 && idx < ladder.length - 1 ? ladder[idx + 1] : undefined;
  const techIds = projectTechIds(p.stack);
  const href = `/projects/${p.id}`;
  const allCats = [...PROJECT_CATEGORIES, ...settings.customCategories];
  const extraOptions = allCats.filter((c) => !p.categories.includes(c) && !pr.extraCategories.includes(c));

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-xs">
        <Link to="/projects" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"><ChevronLeft className="size-3.5" />All projects</Link>
        <div className="flex gap-1">
          {prev && <Button variant="ghost" size="sm" onClick={() => navigate(`/projects/${prev.id}`)}><ArrowLeft />L{String(prev.level).padStart(2, "0")}</Button>}
          {next && <Button variant="ghost" size="sm" onClick={() => navigate(`/projects/${next.id}`)}>L{String(next.level).padStart(2, "0")}<ArrowRight /></Button>}
        </div>
      </div>

      <div className="relative mb-6 overflow-hidden rounded-xl border border-border bg-card p-6">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <LevelTag level={p.level} className="text-sm" />
              {band && <span className="text-xs text-muted-foreground">· {band.name}</span>}
              {p.custom && <Badge color="#818cf8">Custom</Badge>}
            </div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
            {p.standout && (
              <p className="mt-2 flex items-start gap-1.5 text-sm"><Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" /><span><span className="font-medium text-primary">Standout feature:</span> {p.standout}</span></p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <DifficultyBadge d={p.difficulty} />
              <StatusBadge s={pr.status} />
              {pr.startedAt && <span className="text-xs text-muted-foreground">Started {formatDate(pr.startedAt)}</span>}
              {pr.completedAt && <span className="text-xs text-muted-foreground">· Completed {formatDate(pr.completedAt)}</span>}
            </div>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 md:w-64">
            <div className="flex items-center gap-2">
              <Progress value={pct} className="flex-1" color={pr.status === "completed" ? "#22c55e" : undefined} />
              <span className="text-sm font-medium tabular">{pct}%</span>
            </div>
            <div className="flex gap-2">
              {pr.status === "not_started" ? (
                <Button className="flex-1" onClick={() => a.startWork("project", p.id, p.name, defaults)}><Play />Start project</Button>
              ) : pr.status !== "completed" ? (
                <Button className="flex-1" variant="success" onClick={() => setTab("submission")}><CheckCircle2 />Submit</Button>
              ) : (
                <Button className="flex-1" variant="secondary" onClick={() => setTab("submission")}>View submission</Button>
              )}
              <WorkStatusControl kind="project" id={p.id} name={p.name} status={pr.status} />
            </div>
          </div>
        </div>
      </div>

      {allDone && pr.status !== "completed" && settings.suggestCompletion && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm">
          <Sparkles className="size-4 text-green-500" />
          <span className="flex-1">Every checklist item is done. Ready to submit your repository and mark this level completed?</span>
          <Button size="sm" variant="success" onClick={() => setTab("submission")}>Go to submission</Button>
        </div>
      )}

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="checklist">Checklist · {tasks.filter((t) => t.done).length}/{tasks.length}</TabsTrigger>
          <TabsTrigger value="tech">Technologies · {techIds.length}</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="submission">Submission</TabsTrigger>
          <TabsTrigger value="interview">Interview prep</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <Card>
                <CardHeader><CardTitle>Expected outcome</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p>{p.description}.</p>
                  {p.standout && (
                    <div className="rounded-md border border-primary/20 bg-primary/5 px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-primary"><Sparkles className="size-3.5" />Standout feature</p>
                      <p className="mt-1">{p.standout}</p>
                      <p className="mt-1 text-xs text-muted-foreground">Build it last, but never skip it: get the core working first, then spend the final 20 to 30% of time here.</p>
                    </div>
                  )}
                  <div>
                    <p className="mb-1.5 text-xs font-medium text-muted-foreground">Definition of done (from the ladder)</p>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      <li>Deployed</li>
                      <li>Has a README with a demo GIF and an architecture diagram</li>
                      {p.level >= 5 && <li>Has tests (required from level 5 on)</li>}
                      {p.level >= 11 && <li>Has CI (required from level 11 on)</li>}
                      {p.level >= 11 && <li>Hits its target number, measured and recorded in the README</li>}
                      {p.standout && <li>Ships its standout feature</li>}
                      <li>One paragraph on a trade-off you made</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Learning objectives</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm">
                  {band && <p className="text-muted-foreground">{band.intro}</p>}
                  <p className="text-xs font-medium text-muted-foreground">Apply each technology in the suggested stack:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {techIds.map((t) => <TechChip key={t} id={t} />)}
                  </div>
                  <p className="text-xs text-muted-foreground">Suggested stack: <span className="font-mono">{p.stack.map((s) => s.label).join(", ")}</span></p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-1.5"><Tag className="size-3.5" />Categories</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {p.categories.map((c) => <Badge key={c}>{c}</Badge>)}
                    {pr.extraCategories.map((c) => (
                      <Badge key={c} color="#818cf8">
                        {c}
                        <button className="cursor-pointer" aria-label={`Remove ${c}`} onClick={() => a.setExtraCategories(p.id, pr.extraCategories.filter((x) => x !== c))}><X className="size-3" /></button>
                      </Badge>
                    ))}
                  </div>
                  {extraOptions.length > 0 && (
                    <Select className="mt-3 h-8 text-xs" value="" onChange={(e) => e.target.value && a.setExtraCategories(p.id, [...pr.extraCategories, e.target.value])} aria-label="Add category">
                      <option value="">+ Add category…</option>
                      {extraOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                    </Select>
                  )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-1.5"><ListChecks className="size-3.5" />Progress</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Tasks done</span><span className="tabular text-foreground">{tasks.filter((t) => t.done).length}/{tasks.length}</span></div>
                  <div className="flex justify-between"><span>Implemented techs</span><span className="tabular text-foreground">{pr.implementedTechIds.length}/{techIds.length}</span></div>
                  <div className="flex justify-between"><span>Last updated</span><span className="text-foreground">{progress ? formatDate(progress.updatedAt) : "—"}</span></div>
                </CardContent>
              </Card>
              <LinkedResources projectId={p.id} stackTechIds={techIds} title="Reading list" />
              <Card>
                <CardHeader><CardTitle>Ladder guidance</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-xs text-muted-foreground">
                  {SOURCE_GUIDANCE.ladderRules.slice(1, 4).map((r) => <p key={r}>{r}</p>)}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="checklist">
          <Card>
            <CardHeader>
              <CardTitle>Implementation checklist</CardTitle>
              <p className="text-xs text-muted-foreground">Progress is calculated from completed tasks. Edit, add or remove tasks to fit this project. Checking every task suggests completion — it never submits for you.</p>
            </CardHeader>
            <CardContent>
              <ChecklistEditor
                items={tasks}
                onToggle={(tid) => a.toggleTask("project", p.id, tid, p.name, defaults)}
                onAdd={(t) => a.addTask("project", p.id, t, defaults)}
                onEdit={(tid, t) => a.editTask("project", p.id, tid, t, defaults)}
                onRemove={(tid) => a.removeTask("project", p.id, tid, defaults)}
                onReset={progress?.tasks ? () => a.resetTasks("project", p.id) : undefined}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tech">
          <p className="mb-4 text-xs text-muted-foreground">The suggested stack from the ladder, grouped by domain. Mark the technologies you actually implement — that confirmation pre-fills your submission and builds each technology's implementation history. Struck-through names are technologies you've mastered.</p>
          <StackByDomain kind="project" id={p.id} stack={p.stack} />
        </TabsContent>

        <TabsContent value="notes">
          <div className="grid gap-4 md:grid-cols-2">
            <NoteField label="What I learned" value={pr.notes.learned} onSave={(v) => a.updateProjectNotes(p.id, { learned: v })} />
            <NoteField label="Problems encountered" value={pr.notes.problems} onSave={(v) => a.updateProjectNotes(p.id, { problems: v })} />
            <NoteField label="How I solved them" value={pr.notes.solutions} onSave={(v) => a.updateProjectNotes(p.id, { solutions: v })} />
            <NoteField label="Architecture decisions" value={pr.notes.architecture} onSave={(v) => a.updateProjectNotes(p.id, { architecture: v })} />
            <NoteField label="Things I want to improve" value={pr.notes.improvements} onSave={(v) => a.updateProjectNotes(p.id, { improvements: v })} />
            <NoteField label="Lessons for future projects" value={pr.notes.lessons} onSave={(v) => a.updateProjectNotes(p.id, { lessons: v })} />
          </div>
        </TabsContent>

        <TabsContent value="interview">
          <InterviewPrepPanel projectId={p.id} questions={questionsForProject(p, customQuestions)} started={pr.status !== "not_started"} />
        </TabsContent>

        <TabsContent value="submission">
          <Card>
            <CardContent className="pt-5">
              <SubmissionForm kind="project" id={p.id} name={`L${String(p.level).padStart(2, "0")} ${p.name}`} href={href} suggestedTechIds={techIds} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
