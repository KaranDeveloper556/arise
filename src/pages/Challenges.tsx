import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Swords, Trash2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader, EmptyState, SearchInput } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { ProjectSelect, TechPicker, useProjectName } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { DifficultyBadge } from "@/components/shared/badges";
import { DIFFICULTIES, DIFFICULTY_LABEL } from "@/data/constants";
import type { Challenge } from "@/types/progress";
import type { Difficulty } from "@/types/project";
import { uid } from "@/lib/utils";
import { formatDate, nowIso } from "@/utils/dateHelpers";

const STATUS: Record<Challenge["status"], { label: string; color: string }> = {
  not_started: { label: "Not Started", color: "#71717a" },
  in_progress: { label: "In Progress", color: "#3b82f6" },
  completed: { label: "Completed", color: "#22c55e" },
};
const blank = (): Challenge => ({ id: uid("ch"), title: "", description: "", difficulty: "intermediate", status: "not_started", notes: "", createdAt: nowIso() });

export default function ChallengesPage() {
  const catalog = useCatalog();
  const challenges = useAppStore((s) => s.challenges);
  const upsert = useAppStore((s) => s.upsertChallenge);
  const remove = useAppStore((s) => s.deleteChallenge);
  const projectName = useProjectName();
  const [editing, setEditing] = useState<Challenge | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [del, setDel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const filtered = useMemo(() => challenges.filter((c) => (!q || `${c.title} ${c.description}`.toLowerCase().includes(q.toLowerCase())) && (!status || c.status === status) && (!difficulty || c.difficulty === difficulty)), [challenges, q, status, difficulty]);
  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.title.trim()) e.title = "Title is required.";
    setErrors(e);
    if (Object.keys(e).length) return;
    upsert({ ...editing, title: editing.title.trim() });
    setEditing(null);
  };

  return (
    <div>
      <PageHeader title="Engineering Challenges" description="Focused technical challenges beyond the ladder — optimise a query, containerise an app, write a Playwright suite." actions={<Button onClick={() => { setErrors({}); setEditing(blank()); }}><Plus />New challenge</Button>} />
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        <SearchInput value={q} onChange={setQ} placeholder="Search challenges…" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status"><option value="">All statuses</option>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>
        <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} aria-label="Difficulty"><option value="">All difficulties</option>{DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}</Select>
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={Swords} title={challenges.length ? "No challenges match" : "No challenges yet"} description="E.g. “Implement Redis caching for the level 11 API” or “Improve Lighthouse performance to 100”." action={!challenges.length && <Button onClick={() => setEditing(blank())}><Plus />Add a challenge</Button>} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {(["in_progress", "not_started", "completed"] as const).flatMap((st) => filtered.filter((c) => c.status === st)).map((c) => {
            const pn = projectName(c.projectId);
            const t = c.techId ? catalog.techById.get(c.techId) : undefined;
            return (
              <div key={c.id} className="group flex flex-col rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-1.5"><DifficultyBadge d={c.difficulty} /><Badge color={STATUS[c.status].color}>{STATUS[c.status].label}</Badge></div>
                  <div className="flex opacity-0 group-hover:opacity-100 focus-within:opacity-100">
                    <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => { setErrors({}); setEditing(c); }}><Pencil /></Button>
                    <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => setDel(c.id)}><Trash2 /></Button>
                  </div>
                </div>
                <h3 className={`mt-2 font-medium ${c.status === "completed" ? "line-through text-muted-foreground" : ""}`}>{c.title}</h3>
                {c.description && <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>}
                {c.notes && <p className="mt-2 whitespace-pre-wrap rounded-md bg-muted/50 p-2 text-xs text-muted-foreground">{c.notes}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3 text-xs">
                  {pn && <Link to={pn.href} className="text-primary hover:underline">{pn.name}</Link>}
                  {t && <Link to={`/technologies/${t.id}`} className="text-primary hover:underline">{t.name}</Link>}
                  {c.completedAt && <span className="ml-auto text-muted-foreground">Done {formatDate(c.completedAt)}</span>}
                </div>
                <Select className="mt-3 h-8 text-xs" value={c.status} onChange={(e) => upsert({ ...c, status: e.target.value as Challenge["status"] })} aria-label="Change status">
                  {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </Select>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent title={challenges.some((c) => c.id === editing.id) ? "Edit challenge" : "New challenge"}>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <Field label="Title *" error={errors.title} className="sm:col-span-2"><Input autoFocus value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="Optimize an inefficient database query" aria-invalid={!!errors.title} /></Field>
              <Field label="Description" className="sm:col-span-2"><Textarea rows={3} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              <Field label="Difficulty"><Select value={editing.difficulty} onChange={(e) => setEditing({ ...editing, difficulty: e.target.value as Difficulty })}>{DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}</Select></Field>
              <Field label="Status"><Select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as Challenge["status"] })}>{Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select></Field>
              <Field label="Related technology"><TechPicker value={editing.techId} onChange={(v) => setEditing({ ...editing, techId: v })} placeholder="Optional" /></Field>
              <Field label="Related project"><ProjectSelect value={editing.projectId} onChange={(v) => setEditing({ ...editing, projectId: v })} /></Field>
              {editing.status === "completed" && <Field label="Completion date"><Input type="date" value={editing.completedAt ?? ""} onChange={(e) => setEditing({ ...editing, completedAt: e.target.value || undefined })} /></Field>}
              <Field label="Notes" className="sm:col-span-2"><Textarea rows={3} value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} /></Field>
              <div className="flex justify-end gap-2 sm:col-span-2"><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save</Button></div>
            </form>
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog open={!!del} onOpenChange={(o) => !o && setDel(null)} title="Delete this challenge?" description="This can't be undone." onConfirm={() => del && remove(del)} />
    </div>
  );
}
