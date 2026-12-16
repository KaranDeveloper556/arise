import { useState } from "react";
import { CalendarClock, CheckCircle2, Minus, Pencil, Plus, Target, Trash2, Undo2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader, EmptyState, SectionTitle } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { ProjectSelect, TechPicker, useProjectName } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { GOAL_PERIOD_LABEL } from "@/data/constants";
import type { Goal, GoalKind, GoalPeriod } from "@/types/progress";
import { goalProgress } from "@/services/analyticsService";
import { uid, cn } from "@/lib/utils";
import { addDays, dayKey, formatDate, nowIso, todayKey } from "@/utils/dateHelpers";

const KIND_LABEL: Record<GoalKind, string> = {
  manual: "Manual (track it yourself)",
  project: "Complete a specific project",
  technology: "Master a technology",
  project_count: "Complete N projects",
  learning_hours: "Log N learning hours",
};

function defaultDue(period: GoalPeriod): string | undefined {
  const now = new Date();
  if (period === "daily") return todayKey();
  if (period === "weekly") return dayKey(addDays(now, 6));
  if (period === "monthly") return dayKey(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  return undefined;
}

const blank = (period: GoalPeriod = "weekly"): Goal => ({ id: uid("goal"), title: "", description: "", period, kind: "manual", target: 1, current: 0, startDate: todayKey(), dueDate: defaultDue(period), createdAt: nowIso() });

export default function GoalsPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const projectName = useProjectName();
  const [editing, setEditing] = useState<Goal | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [del, setDel] = useState<string | null>(null);
  const [period, setPeriod] = useState<GoalPeriod | "">("");

  const goals = data.goals.filter((g) => !period || g.period === period);
  const active = goals.filter((g) => !g.completedAt).sort((a, b) => (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"));
  const done = goals.filter((g) => g.completedAt).sort((a, b) => b.completedAt!.localeCompare(a.completedAt!));

  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.title.trim()) e.title = "Name your goal.";
    if ((editing.kind === "project" || editing.kind === "technology") && !editing.targetId) e.targetId = "Pick what this goal is about.";
    if (["manual", "project_count", "learning_hours"].includes(editing.kind) && !(editing.target > 0)) e.target = "Target must be greater than 0.";
    if (editing.dueDate && editing.dueDate < editing.startDate) e.dueDate = "Due date is before the start date.";
    setErrors(e);
    if (Object.keys(e).length) return;
    data.upsertGoal({ ...editing, title: editing.title.trim() });
    setEditing(null);
  };

  const describe = (g: Goal) => {
    if (g.kind === "project") return projectName(g.targetId)?.name;
    if (g.kind === "technology") return g.targetId ? `Reach Mastered: ${catalog.techById.get(g.targetId)?.name}` : undefined;
    if (g.kind === "project_count") return `${g.target} projects completed${g.dueDate ? " in this period" : ""}`;
    if (g.kind === "learning_hours") return `${g.target} hours of logged learning`;
    return undefined;
  };

  const GoalCard = ({ g }: { g: Goal }) => {
    const p = goalProgress(g, catalog, data);
    const overdue = !g.completedAt && g.dueDate && g.dueDate < todayKey();
    return (
      <div className={cn("group rounded-xl border border-border bg-card p-4", g.completedAt && "opacity-75")}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{GOAL_PERIOD_LABEL[g.period]}</Badge>
              {p.auto && <Badge color="#818cf8">Auto-tracked</Badge>}
              {overdue && <Badge color="#f97316">Overdue</Badge>}
            </div>
            <h3 className={cn("mt-2 font-medium", g.completedAt && "line-through")}>{g.title}</h3>
            {describe(g) && <p className="text-xs text-muted-foreground">{describe(g)}</p>}
            {g.description && <p className="mt-1 text-xs text-muted-foreground">{g.description}</p>}
          </div>
          <div className="flex shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
            <Button variant="ghost" size="icon" aria-label="Edit goal" onClick={() => { setErrors({}); setEditing(g); }}><Pencil /></Button>
            <Button variant="ghost" size="icon" aria-label="Delete goal" onClick={() => setDel(g.id)}><Trash2 /></Button>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <Progress value={g.completedAt ? 100 : p.percent} className="flex-1" color={g.completedAt ? "#22c55e" : undefined} />
          <span className="text-xs tabular text-muted-foreground">{p.current}/{p.target}</span>
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><CalendarClock className="size-3.5" />{g.completedAt ? `Done ${formatDate(g.completedAt)}` : g.dueDate ? `Due ${formatDate(g.dueDate)}` : "No deadline"}</span>
          <div className="flex items-center gap-1">
            {g.kind === "manual" && !g.completedAt && (
              <>
                <Button variant="outline" size="icon" aria-label="Decrease" onClick={() => data.adjustGoal(g.id, -1)}><Minus /></Button>
                <Button variant="outline" size="icon" aria-label="Increase" onClick={() => data.adjustGoal(g.id, 1)}><Plus /></Button>
              </>
            )}
            {g.completedAt ? (
              <Button size="sm" variant="ghost" onClick={() => data.completeGoal(g.id, false)}><Undo2 />Reopen</Button>
            ) : (g.kind === "manual" || p.current >= p.target) && (
              <Button size="sm" variant="secondary" onClick={() => data.completeGoal(g.id, true)}><CheckCircle2 />Complete</Button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <PageHeader title="Goals & Milestones" description="Daily, weekly, monthly and long-term goals. Linked goals track themselves from your real progress." actions={<Button onClick={() => { setErrors({}); setEditing(blank(period || "weekly")); }}><Plus />New goal</Button>} />
      <div className="mb-6 flex flex-wrap gap-1">
        {(["", "daily", "weekly", "monthly", "long_term"] as const).map((p) => (
          <Button key={p} size="sm" variant={period === p ? "secondary" : "ghost"} onClick={() => setPeriod(p)}>
            {p ? GOAL_PERIOD_LABEL[p] : "All"} <span className="text-muted-foreground">{data.goals.filter((g) => !p || g.period === p).length}</span>
          </Button>
        ))}
      </div>
      {goals.length === 0 ? (
        <EmptyState icon={Target} title="No goals yet" description="Try “Complete Level 10”, “Master Prisma” or “Log 10 learning hours this month”." action={<Button onClick={() => setEditing(blank(period || "weekly"))}><Plus />Create a goal</Button>} />
      ) : (
        <div className="space-y-8">
          <section>
            <SectionTitle>Upcoming & active · {active.length}</SectionTitle>
            {active.length ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{active.map((g) => <GoalCard key={g.id} g={g} />)}</div> : <p className="text-sm text-muted-foreground">Everything here is done. 🎯</p>}
          </section>
          {done.length > 0 && (
            <section>
              <SectionTitle>Completed · {done.length}</SectionTitle>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{done.map((g) => <GoalCard key={g.id} g={g} />)}</div>
            </section>
          )}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent title={data.goals.some((g) => g.id === editing.id) ? "Edit goal" : "New goal"}>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <Field label="Goal *" error={errors.title} className="sm:col-span-2"><Input autoFocus value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Complete Level 10" aria-invalid={!!errors.title} /></Field>
              <Field label="Period"><Select value={editing.period} onChange={(e) => { const p = e.target.value as GoalPeriod; setEditing({ ...editing, period: p, dueDate: defaultDue(p) }); }}>{Object.entries(GOAL_PERIOD_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Tracking"><Select value={editing.kind} onChange={(e) => setEditing({ ...editing, kind: e.target.value as GoalKind, targetId: undefined })}>{Object.entries(KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              {editing.kind === "project" && <Field label="Project *" error={errors.targetId} className="sm:col-span-2"><ProjectSelect value={editing.targetId} onChange={(v) => setEditing({ ...editing, targetId: v })} placeholder="Select project" /></Field>}
              {editing.kind === "technology" && <Field label="Technology *" error={errors.targetId} className="sm:col-span-2"><TechPicker value={editing.targetId} onChange={(v) => setEditing({ ...editing, targetId: v })} placeholder="Select technology" /></Field>}
              {["manual", "project_count", "learning_hours"].includes(editing.kind) && (
                <Field label={editing.kind === "learning_hours" ? "Target hours" : editing.kind === "project_count" ? "Target projects" : "Target (steps)"} error={errors.target}>
                  <Input type="number" min={1} value={editing.target} onChange={(e) => setEditing({ ...editing, target: Number(e.target.value) })} />
                </Field>
              )}
              <Field label="Start date"><Input type="date" value={editing.startDate} onChange={(e) => setEditing({ ...editing, startDate: e.target.value || todayKey() })} /></Field>
              <Field label="Due date" error={errors.dueDate}><Input type="date" value={editing.dueDate ?? ""} onChange={(e) => setEditing({ ...editing, dueDate: e.target.value || undefined })} /></Field>
              <Field label="Notes" className="sm:col-span-2"><Textarea rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              <div className="flex justify-end gap-2 sm:col-span-2"><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save goal</Button></div>
            </form>
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog open={!!del} onOpenChange={(o) => !o && setDel(null)} title="Delete this goal?" description="This can't be undone." onConfirm={() => del && data.deleteGoal(del)} />
    </div>
  );
}
