import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, GraduationCap, Pencil, Plus, Trash2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { useQueryDialog } from "@/hooks/useQueryDialog";
import { PageHeader, EmptyState, SearchInput, StatCard } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { TechPicker } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { LEARNING_KIND_LABEL, DOMAIN_SHORT } from "@/data/constants";
import type { LearningEntry, LearningKind } from "@/types/progress";
import { uid } from "@/lib/utils";
import { addDays, dayKey, formatDate, minutesToHours, nowIso, startOfWeek, todayKey } from "@/utils/dateHelpers";

const blank = (): LearningEntry => ({ id: uid("learn"), date: todayKey(), kind: "concept", title: "", concept: "", minutes: 30, notes: "", createdAt: nowIso() });

export default function LearningPage() {
  const catalog = useCatalog();
  const learning = useAppStore((s) => s.learning);
  const upsert = useAppStore((s) => s.upsertLearning);
  const remove = useAppStore((s) => s.deleteLearning);
  const [editing, setEditing] = useState<LearningEntry | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [del, setDel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [tech, setTech] = useState<string | undefined>();
  const [domain, setDomain] = useState("");
  const [kind, setKind] = useState("");

  useQueryDialog((p) => setEditing({ ...blank(), techId: p.get("tech") ?? undefined }));

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return [...learning]
      .filter((l) => (!s || `${l.title} ${l.concept} ${l.notes}`.toLowerCase().includes(s)) && (!tech || l.techId === tech) && (!kind || l.kind === kind) && (!domain || (l.techId && catalog.techById.get(l.techId)?.domainId === domain)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  }, [learning, q, tech, kind, domain, catalog]);

  const total = learning.reduce((s, l) => s + l.minutes, 0);
  const weekStart = dayKey(startOfWeek(new Date()));
  const week = learning.filter((l) => l.date >= weekStart).reduce((s, l) => s + l.minutes, 0);
  const last30 = learning.filter((l) => l.date >= dayKey(addDays(new Date(), -29))).reduce((s, l) => s + l.minutes, 0);
  const techCount = new Set(learning.map((l) => l.techId).filter(Boolean)).size;

  const byDay = filtered.reduce<Record<string, LearningEntry[]>>((acc, l) => { (acc[l.date] ??= []).push(l); return acc; }, {});

  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.title.trim()) e.title = "Give this entry a title.";
    if (!editing.date) e.date = "Pick a date.";
    if (!(editing.minutes >= 0) || editing.minutes > 24 * 60) e.minutes = "Minutes must be between 0 and 1440.";
    setErrors(e);
    if (Object.keys(e).length) return;
    upsert({ ...editing, title: editing.title.trim() }, editing.techId ? catalog.techById.get(editing.techId)?.name : undefined);
    setEditing(null);
  };

  return (
    <div>
      <PageHeader title="Learning Tracker" description="Everything you learn outside the project ladder: docs, tutorials, courses, concepts and practice sessions." actions={<Button onClick={() => { setErrors({}); setEditing(blank()); }}><Plus />Log learning</Button>} />
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Total tracked" value={`${minutesToHours(total)} h`} sub={`${learning.length} entries`} icon={Clock} />
        <StatCard label="This week" value={`${minutesToHours(week)} h`} />
        <StatCard label="Last 30 days" value={`${minutesToHours(last30)} h`} />
        <StatCard label="Technologies studied" value={techCount} />
      </div>
      <div className="mb-5 grid gap-2 sm:grid-cols-4">
        <SearchInput value={q} onChange={setQ} placeholder="Search entries…" />
        <TechPicker value={tech} onChange={setTech} placeholder="Any technology" />
        <Select value={domain} onChange={(e) => setDomain(e.target.value)} aria-label="Category">
          <option value="">All categories</option>
          {catalog.domains.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </Select>
        <Select value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Type">
          <option value="">All types</option>
          {Object.entries(LEARNING_KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={GraduationCap} title={learning.length ? "No entries match" : "No learning logged yet"} description="Log a documentation session, a tutorial or a concept you figured out — it feeds your streak and analytics." action={!learning.length && <Button onClick={() => setEditing(blank())}><Plus />Log your first session</Button>} />
      ) : (
        <div className="space-y-6">
          {Object.entries(byDay).map(([day, items]) => (
            <section key={day} className="relative border-l border-border pl-5">
              <span className="absolute -left-1.5 top-1 size-3 rounded-full border-2 border-primary bg-background" />
              <div className="mb-2 flex items-baseline gap-2">
                <h3 className="text-sm font-semibold">{formatDate(day, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</h3>
                <span className="text-xs text-muted-foreground">{items.reduce((s, l) => s + l.minutes, 0)} min</span>
              </div>
              <div className="space-y-2">
                {items.map((l) => {
                  const t = l.techId ? catalog.techById.get(l.techId) : undefined;
                  return (
                    <div key={l.id} className="group rounded-lg border border-border bg-card p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-medium">{l.title}</span>
                            <Badge>{LEARNING_KIND_LABEL[l.kind]}</Badge>
                            {t && <Link to={`/technologies/${t.id}`}><Badge color="#818cf8">{t.name} · {DOMAIN_SHORT[t.domainId]}</Badge></Link>}
                          </div>
                          {l.concept && <p className="mt-1 text-xs text-muted-foreground">Concept: {l.concept}</p>}
                          {l.notes && <p className="mt-1 whitespace-pre-wrap text-xs text-muted-foreground">{l.notes}</p>}
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <span className="text-xs tabular text-muted-foreground">{l.minutes}m</span>
                          <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => { setErrors({}); setEditing(l); }}><Pencil /></Button>
                          <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => setDel(l.id)}><Trash2 /></Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent title={learning.some((l) => l.id === editing.id) ? "Edit learning entry" : "Log learning"}>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <Field label="Title *" error={errors.title} className="sm:col-span-2"><Input autoFocus value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="e.g. Prisma relations docs" aria-invalid={!!errors.title} /></Field>
              <Field label="Type"><Select value={editing.kind} onChange={(e) => setEditing({ ...editing, kind: e.target.value as LearningKind })}>{Object.entries(LEARNING_KIND_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Technology studied"><TechPicker value={editing.techId} onChange={(v) => setEditing({ ...editing, techId: v })} placeholder="Optional" /></Field>
              <Field label="Date *" error={errors.date}><Input type="date" max={todayKey()} value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} /></Field>
              <Field label="Time spent (minutes)" error={errors.minutes}><Input type="number" min={0} max={1440} step={5} value={editing.minutes} onChange={(e) => setEditing({ ...editing, minutes: Number(e.target.value) })} /></Field>
              <Field label="Concept learned" className="sm:col-span-2"><Input value={editing.concept} onChange={(e) => setEditing({ ...editing, concept: e.target.value })} placeholder="Optional" /></Field>
              <Field label="Notes" className="sm:col-span-2"><Textarea value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} rows={4} /></Field>
              <div className="flex justify-end gap-2 sm:col-span-2">
                <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
                <Button type="submit">Save</Button>
              </div>
            </form>
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog open={!!del} onOpenChange={(o) => !o && setDel(null)} title="Delete this learning entry?" description="This removes it from your timeline and analytics." onConfirm={() => del && remove(del)} />
    </div>
  );
}
