import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, Lightbulb, Pencil, Plus, Trash2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { useQueryDialog } from "@/hooks/useQueryDialog";
import { PageHeader, EmptyState, SearchInput } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { ProjectSelect, TechPicker, useProjectName } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { JOURNAL_CATEGORIES } from "@/data/constants";
import type { JournalEntry } from "@/types/progress";
import { uid } from "@/lib/utils";
import { formatDate, nowIso, todayKey } from "@/utils/dateHelpers";

const blank = (): JournalEntry => ({ id: uid("jr"), date: todayKey(), title: "", content: "", category: "Learning", takeaway: "", createdAt: nowIso(), updatedAt: nowIso() });

export default function JournalPage() {
  const catalog = useCatalog();
  const journal = useAppStore((s) => s.journal);
  const upsert = useAppStore((s) => s.upsertJournal);
  const remove = useAppStore((s) => s.deleteJournal);
  const projectName = useProjectName();
  const [params, setParams] = useSearchParams();
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [viewing, setViewing] = useState<JournalEntry | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [del, setDel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [tech, setTech] = useState<string | undefined>();

  useQueryDialog((p) => setEditing({ ...blank(), techId: p.get("tech") ?? undefined, projectId: p.get("project") ?? undefined }));
  useEffect(() => {
    const open = params.get("open");
    if (open) {
      const e = journal.find((j) => j.id === open);
      if (e) setViewing(e);
      const n = new URLSearchParams(params);
      n.delete("open");
      setParams(n, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return [...journal]
      .filter((j) => (!s || `${j.title} ${j.content} ${j.takeaway}`.toLowerCase().includes(s)) && (!cat || j.category === cat) && (!tech || j.techId === tech))
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  }, [journal, q, cat, tech]);

  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.title.trim()) e.title = "Title is required.";
    if (!editing.content.trim()) e.content = "Write at least a few words.";
    setErrors(e);
    if (Object.keys(e).length) return;
    upsert({ ...editing, title: editing.title.trim() });
    setEditing(null);
  };

  return (
    <div>
      <PageHeader title="Engineering Journal" description="A developer diary: how you implemented things, why you chose them, and what broke along the way." actions={<Button onClick={() => { setErrors({}); setEditing(blank()); }}><Plus />New entry</Button>} />
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        <SearchInput value={q} onChange={setQ} placeholder="Search title, content, takeaways…" />
        <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{JOURNAL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select>
        <TechPicker value={tech} onChange={setTech} placeholder="Any technology" />
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title={journal.length ? "No entries match" : "Your journal is empty"} description="Write about a decision, a bug or a concept — e.g. “Why I chose Redux Toolkit over Context”." action={!journal.length && <Button onClick={() => setEditing(blank())}><Plus />Write the first entry</Button>} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((j) => {
            const pn = projectName(j.projectId);
            const t = j.techId ? catalog.techById.get(j.techId) : undefined;
            return (
              <article key={j.id} className="group flex cursor-pointer flex-col rounded-xl border border-border bg-card p-4 hover:border-muted-foreground/40" onClick={() => setViewing(j)}>
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="font-mono">{formatDate(j.date)}</span>
                  <Badge>{j.category}</Badge>
                </div>
                <h3 className="mt-2 font-semibold">{j.title}</h3>
                <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm text-muted-foreground">{j.content}</p>
                {j.takeaway && <p className="mt-3 flex gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5 text-xs"><Lightbulb className="size-3.5 shrink-0 text-yellow-400" />{j.takeaway}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pn && <Badge color="#3b82f6">{pn.name}</Badge>}
                  {t && <Badge color="#818cf8">{t.name}</Badge>}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        {viewing && (
          <DialogContent wide title={viewing.title} description={`${formatDate(viewing.date)} · ${viewing.category}`}>
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{viewing.content}</p>
            {viewing.takeaway && <p className="mt-4 flex gap-2 rounded-md bg-muted/50 px-3 py-2 text-sm"><Lightbulb className="size-4 shrink-0 text-yellow-400" /><span><span className="font-medium">Key takeaway:</span> {viewing.takeaway}</span></p>}
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {projectName(viewing.projectId) && <Link className="text-primary" to={projectName(viewing.projectId)!.href}>{projectName(viewing.projectId)!.name}</Link>}
              {viewing.techId && <Link className="text-primary" to={`/technologies/${viewing.techId}`}>{catalog.techById.get(viewing.techId)?.name}</Link>}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" className="text-red-400" onClick={() => { setDel(viewing.id); setViewing(null); }}><Trash2 />Delete</Button>
              <Button variant="secondary" onClick={() => { setErrors({}); setEditing(viewing); setViewing(null); }}><Pencil />Edit</Button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent wide title={journal.some((j) => j.id === editing.id) ? "Edit entry" : "New journal entry"}>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <Field label="Title *" error={errors.title} className="sm:col-span-2"><Input autoFocus value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} placeholder="How I implemented Prisma relations" aria-invalid={!!errors.title} /></Field>
              <Field label="Date"><Input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value || todayKey() })} /></Field>
              <Field label="Category"><Select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>{JOURNAL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
              <Field label="Related project"><ProjectSelect value={editing.projectId} onChange={(v) => setEditing({ ...editing, projectId: v })} /></Field>
              <Field label="Related technology"><TechPicker value={editing.techId} onChange={(v) => setEditing({ ...editing, techId: v })} placeholder="Optional" /></Field>
              <Field label="Content *" error={errors.content} className="sm:col-span-2"><Textarea value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} rows={10} aria-invalid={!!errors.content} /></Field>
              <Field label="Key takeaway" className="sm:col-span-2"><Input value={editing.takeaway} onChange={(e) => setEditing({ ...editing, takeaway: e.target.value })} placeholder="One sentence you want to remember" /></Field>
              <div className="flex justify-end gap-2 sm:col-span-2"><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save entry</Button></div>
            </form>
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog open={!!del} onOpenChange={(o) => !o && setDel(null)} title="Delete this journal entry?" description="This can't be undone." onConfirm={() => del && remove(del)} />
    </div>
  );
}
