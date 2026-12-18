import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Building2, CalendarDays, Check, Sparkles, ChevronLeft, Flag, Play, Plus, Rocket, Trash2, X } from "lucide-react";
import { useCatalog } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { defaultFlagshipProgress } from "@/store/defaults";
import { DifficultyBadge, StatusBadge } from "@/components/shared/badges";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ChecklistEditor } from "@/components/tracking/ChecklistEditor";
import { StackGroups } from "@/components/projects/TechBreakdown";
import { SubmissionForm } from "@/components/tracking/SubmissionForm";
import { WorkStatusControl } from "@/components/projects/WorkStatusControl";
import { NoteField } from "@/components/projects/NotesEditor";
import { EmptyState } from "@/components/shared/common";
import { TechChip } from "@/components/technologies/TechChip";
import { checklistPercent, defaultFlagshipMilestones, defaultFlagshipTasks, flagshipPercent, milestonesOf, tasksOf } from "@/services/progressService";
import { formatDate } from "@/utils/dateHelpers";
import { cn } from "@/lib/utils";
import { LinkedResources } from "@/components/shared/LinkedResources";
import { InterviewPrepPanel } from "@/components/projects/InterviewPrepPanel";
import { questionsForFlagship } from "@/services/interviewService";

export default function AdvancedProjectDetailPage() {
  const { projectId = "" } = useParams();
  const catalog = useCatalog();
  const f = catalog.flagshipById.get(projectId);
  const progress = useAppStore((s) => s.flagshipProgress[projectId]);
  const customQuestions = useAppStore((s) => s.interviewQuestions);
  const a = useAppStore.getState();
  const [search] = useSearchParams();
  const [tab, setTab] = useState(search.get("tab") ?? "overview");
  const [msTitle, setMsTitle] = useState("");
  const [msDate, setMsDate] = useState("");

  if (!f) return <EmptyState icon={X} title="Flagship project not found" action={<Button asChild variant="secondary"><Link to="/advanced-projects">Back</Link></Button>} />;

  const pr = progress ?? defaultFlagshipProgress();
  const taskDefaults = defaultFlagshipTasks(f);
  const msDefaults = defaultFlagshipMilestones(f);
  const tasks = tasksOf(progress, taskDefaults);
  const milestones = milestonesOf(progress, msDefaults);
  const pct = flagshipPercent(progress, f);
  const techIds = Array.from(new Set(f.fields.flatMap((x) => x.items.flatMap((i) => i.techIds))));
  const name = `Flagship ${f.number}: ${f.name}`;

  return (
    <div>
      <Link to="/advanced-projects" className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><ChevronLeft className="size-3.5" />Advanced projects</Link>
      <div className="relative mb-6 overflow-hidden rounded-xl border border-border bg-card p-6">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 max-w-3xl">
            <span className="flex items-center gap-2 font-mono text-xs text-primary"><Rocket className="size-3.5" />FLAGSHIP {String(f.number).padStart(2, "0")} · {f.market}</span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">{f.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{f.overview}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <DifficultyBadge d={f.difficulty} />
              <StatusBadge s={pr.status} />
              {pr.startedAt && <span className="text-xs text-muted-foreground">Started {formatDate(pr.startedAt)}</span>}
            </div>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 md:w-64">
            <div className="flex items-center gap-2"><Progress value={pct} className="flex-1" /><span className="text-sm font-medium tabular">{pct}%</span></div>
            <p className="text-[11px] text-muted-foreground">Progress = completed checklist items + milestones.</p>
            <div className="flex gap-2">
              {pr.status === "not_started" ? (
                <Button className="flex-1" onClick={() => a.startWork("flagship", f.id, name, taskDefaults)}><Play />Start build</Button>
              ) : (
                <Button className="flex-1" variant={pr.status === "completed" ? "secondary" : "success"} onClick={() => setTab("submission")}>{pr.status === "completed" ? "View submission" : "Submit"}</Button>
              )}
              <WorkStatusControl kind="flagship" id={f.id} name={name} status={pr.status} />
            </div>
          </div>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="architecture">Architecture & stack</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap · {milestones.filter((m) => m.done).length}/{milestones.length}</TabsTrigger>
          <TabsTrigger value="checklist">Checklist · {checklistPercent(tasks)}%</TabsTrigger>
          <TabsTrigger value="notes">Notes & challenges</TabsTrigger>
          <TabsTrigger value="submission">Submission & review</TabsTrigger>
          <TabsTrigger value="interview">Interview prep</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>Product overview</CardTitle></CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p>{f.overview}</p>
                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">Engineering requirements (key features)</p>
                  <ul className="space-y-2">
                    {f.features.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}
                    {(f.newFeatures ?? []).map((x) => <li key={x} className="flex gap-2"><Sparkles className="mt-0.5 size-4 shrink-0 text-primary" /><span><span className="font-medium text-primary">New:</span> {x}</span></li>)}
                  </ul>
                </div>
              </CardContent>
            </Card>
            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-1.5"><Building2 className="size-3.5" />Why a company</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">{f.whyCompany.charAt(0).toUpperCase() + f.whyCompany.slice(1)}.</CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>At a glance</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4"><span className="text-muted-foreground">Main backend</span><span className="text-right">{f.mainBackend}</span></div>
                  <div className="flex justify-between gap-4"><span className="text-muted-foreground">Frontend</span><span className="text-right">{f.frontend}</span></div>
                  <div className="flex justify-between gap-4"><span className="text-muted-foreground">Market</span><span className="text-right">{f.market}</span></div>
                  {f.productionBar && <div className="flex justify-between gap-4"><span className="text-muted-foreground">Production bar</span><span className="text-right">{f.productionBar}</span></div>}
                  <div className="flex justify-between gap-4"><span className="text-muted-foreground">Technologies</span><span className="tabular">{techIds.length} linked</span></div>
                </CardContent>
              </Card>
              <LinkedResources projectId={f.id} stackTechIds={techIds} title="Reading list" />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="architecture" className="space-y-6">
          <Card>
            <CardHeader><CardTitle>System architecture</CardTitle><p className="text-xs text-muted-foreground">The seven engineering fields of this flagship, as specified in the source.</p></CardHeader>
            <CardContent>
              <div className="divide-y divide-border rounded-lg border border-border">
                {f.fields.map((x) => (
                  <div key={x.label} className="grid gap-2 px-4 py-3 md:grid-cols-[140px_1fr]">
                    <div className="text-xs font-semibold">{x.label}</div>
                    <div>
                      <p className="text-sm text-muted-foreground">{x.raw}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {Array.from(new Set(x.items.flatMap((i) => i.techIds))).map((t) => <TechChip key={t} id={t} />)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Confirm implemented technologies</h3>
            <StackGroups kind="flagship" id={f.id} groups={f.fields.map((x) => ({ label: x.label, items: x.items }))} />
          </div>
          <NoteField label="Architecture notes" rows={8} hint="Service boundaries, data flow, diagrams links, ADRs…" value={pr.notes.architecture} onSave={(v) => a.updateFlagshipNotes(f.id, { architecture: v })} />
        </TabsContent>

        <TabsContent value="roadmap">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-1.5"><Flag className="size-3.5" />Implementation roadmap & milestones</CardTitle>
              <p className="text-xs text-muted-foreground">Seeded from the flagship's key features. Add your own milestones with target dates — flagships are long-term builds.</p>
            </CardHeader>
            <CardContent>
              <ol className="relative space-y-1 border-l border-border pl-5">
                {milestones.map((m) => (
                  <li key={m.id} className="group relative py-2">
                    <span className={cn("absolute -left-[27px] top-3 size-3 rounded-full border-2", m.done ? "border-green-500 bg-green-500" : "border-muted-foreground/50 bg-background")} />
                    <div className="flex items-start gap-3">
                      <Checkbox checked={m.done} onChange={(v) => a.updateMilestone(f.id, m.id, { done: v }, msDefaults, name)} label={m.title} className="mt-0.5" />
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm", m.done && "text-muted-foreground line-through")}>{m.title}</p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                          <label className="flex items-center gap-1"><CalendarDays className="size-3" />
                            <input type="date" value={m.targetDate ?? ""} onChange={(e) => a.updateMilestone(f.id, m.id, { targetDate: e.target.value || undefined }, msDefaults, name)} className="bg-transparent text-[11px] outline-none" aria-label="Target date" />
                          </label>
                          {m.doneAt && <span>Done {formatDate(m.doneAt)}</span>}
                          {!m.done && m.targetDate && m.targetDate < new Date().toISOString().slice(0, 10) && <span className="text-orange-400">Overdue</span>}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100" aria-label="Remove milestone" onClick={() => a.removeMilestone(f.id, m.id, msDefaults)}><Trash2 /></Button>
                    </div>
                  </li>
                ))}
              </ol>
              <form
                className="mt-4 flex flex-wrap gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!msTitle.trim()) return;
                  a.addMilestone(f.id, { title: msTitle.trim(), description: "", targetDate: msDate || undefined }, msDefaults);
                  setMsTitle("");
                  setMsDate("");
                }}
              >
                <Input value={msTitle} onChange={(e) => setMsTitle(e.target.value)} placeholder="New milestone…" className="min-w-48 flex-1" aria-label="Milestone title" />
                <Input type="date" value={msDate} onChange={(e) => setMsDate(e.target.value)} className="w-auto" aria-label="Milestone target date" />
                <Button type="submit" variant="secondary" disabled={!msTitle.trim()}><Plus />Add milestone</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist">
          <Card>
            <CardHeader><CardTitle>Development checklist</CardTitle><p className="text-xs text-muted-foreground">Seeded with one item per engineering field. Break it down as you go.</p></CardHeader>
            <CardContent>
              <ChecklistEditor
                items={tasks}
                onToggle={(tid) => a.toggleTask("flagship", f.id, tid, name, taskDefaults)}
                onAdd={(t) => a.addTask("flagship", f.id, t, taskDefaults)}
                onEdit={(tid, t) => a.editTask("flagship", f.id, tid, t, taskDefaults)}
                onRemove={(tid) => a.removeTask("flagship", f.id, tid, taskDefaults)}
                onReset={progress?.tasks ? () => a.resetTasks("flagship", f.id) : undefined}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes">
          <div className="grid gap-4 md:grid-cols-2">
            <NoteField rows={8} label="Engineering requirements & scope notes" value={pr.notes.requirements} onSave={(v) => a.updateFlagshipNotes(f.id, { requirements: v })} />
            <NoteField rows={8} label="Technical challenges" value={pr.notes.challenges} onSave={(v) => a.updateFlagshipNotes(f.id, { challenges: v })} />
          </div>
        </TabsContent>

        <TabsContent value="interview">
          <InterviewPrepPanel projectId={f.id} questions={questionsForFlagship(f, customQuestions)} started={pr.status !== "not_started"} />
        </TabsContent>

        <TabsContent value="submission" className="space-y-4">
          <Card><CardContent className="pt-5"><SubmissionForm kind="flagship" id={f.id} name={name} href={`/advanced-projects/${f.id}`} suggestedTechIds={techIds} /></CardContent></Card>
          <NoteField rows={6} label="Final project review" hint="Looking back: what worked, what you'd change, metrics, next steps." value={pr.notes.review} onSave={(v) => a.updateFlagshipNotes(f.id, { review: v })} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
