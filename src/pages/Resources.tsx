import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, ExternalLink, Library, Pencil, Plus, Trash2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { useQueryDialog } from "@/hooks/useQueryDialog";
import { PageHeader, EmptyState, SearchInput } from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, ConfirmDialog } from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { ProjectSelect, TechPicker, useProjectName } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { RESOURCE_CATEGORY_LABEL, RESOURCE_STATUS_LABEL } from "@/data/constants";
import type { Resource, ResourceCategory, ResourceStatus } from "@/types/progress";
import { ResourceStatusButton } from "@/components/shared/LinkedResources";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { isValidUrl, uid } from "@/lib/utils";
import { nowIso } from "@/utils/dateHelpers";

const blank = (): Resource => ({ id: uid("res"), title: "", url: "", description: "", category: "documentation", notes: "", snippet: "", status: "to_read", createdAt: nowIso() });

export default function ResourcesPage() {
  const catalog = useCatalog();
  const resources = useAppStore((s) => s.resources);
  const upsert = useAppStore((s) => s.upsertResource);
  const remove = useAppStore((s) => s.deleteResource);
  const projectName = useProjectName();
  const [editing, setEditing] = useState<Resource | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [del, setDel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [tech, setTech] = useState<string | undefined>();
  const [status, setStatus] = useState<"" | ResourceStatus>("");
  useQueryDialog((p) => setEditing({ ...blank(), techId: p.get("tech") ?? undefined, projectId: p.get("project") ?? undefined }));

  const filtered = useMemo(() => resources.filter((r) => (!q || `${r.title} ${r.description} ${r.notes} ${r.url}`.toLowerCase().includes(q.toLowerCase())) && (!cat || r.category === cat) && (!tech || r.techId === tech) && (!status || (r.status ?? "to_read") === status)), [resources, q, cat, tech, status]);
  const doneCount = resources.filter((r) => r.status === "done").length;
  const readingCount = resources.filter((r) => r.status === "reading").length;

  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.title.trim()) e.title = "Title is required.";
    if (editing.category !== "snippet" && !editing.url.trim()) e.url = "URL is required (except for code snippets).";
    if (editing.url.trim() && !isValidUrl(editing.url.trim())) e.url = "Enter a full URL starting with https://";
    if (editing.category === "snippet" && !editing.snippet.trim() && !editing.url.trim()) e.snippet = "Paste the snippet or add a URL.";
    setErrors(e);
    if (Object.keys(e).length) return;
    const prev = resources.find((r) => r.id === editing.id);
    const doneAt = editing.status === "done" ? (prev?.status === "done" ? prev.doneAt : nowIso()) : undefined;
    upsert({ ...editing, title: editing.title.trim(), url: editing.url.trim(), doneAt });
    setEditing(null);
  };

  return (
    <div>
      <PageHeader title="Resources" description="Your personal library of docs, articles, videos, courses, repos, snippets and architecture references. Link each to a technology or project and tick it off when you finish it." actions={<Button onClick={() => { setErrors({}); setEditing(blank()); }}><Plus />Add resource</Button>} />
      {resources.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-border bg-card px-4 py-3 text-sm">
          <div className="flex min-w-48 flex-1 items-center gap-2"><Progress value={(doneCount / resources.length) * 100} height={5} className="flex-1" color="#22c55e" /><span className="text-xs tabular text-muted-foreground">{doneCount}/{resources.length} done</span></div>
          <div className="flex gap-1.5">
            {(["", "to_read", "reading", "done"] as const).map((st) => (
              <button key={st || "all"} onClick={() => setStatus(st)} className={cn("rounded-full border px-2.5 py-0.5 text-xs cursor-pointer", status === st ? "border-primary bg-primary/10" : "border-border text-muted-foreground hover:text-foreground")}>
                {st ? RESOURCE_STATUS_LABEL[st] : "All"}{st === "reading" && readingCount ? ` · ${readingCount}` : ""}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        <SearchInput value={q} onChange={setQ} placeholder="Search resources…" />
        <Select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{Object.entries(RESOURCE_CATEGORY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
        <TechPicker value={tech} onChange={setTech} placeholder="Any technology" />
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon={Library} title={resources.length ? "No resources match" : "Your library is empty"} description="Save the docs and references you keep coming back to." action={!resources.length && <Button onClick={() => setEditing(blank())}><Plus />Add the first resource</Button>} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r) => {
            const t = r.techId ? catalog.techById.get(r.techId) : undefined;
            const pn = projectName(r.projectId);
            let host = "";
            try { host = r.url ? new URL(r.url).hostname.replace("www.", "") : ""; } catch { /* ignore */ }
            return (
              <div key={r.id} className="group flex flex-col rounded-xl border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5"><Badge>{RESOURCE_CATEGORY_LABEL[r.category]}</Badge><ResourceStatusButton r={r} /></div>
                  <div className="flex opacity-0 group-hover:opacity-100 focus-within:opacity-100">
                    <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => { setErrors({}); setEditing(r); }}><Pencil /></Button>
                    <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => setDel(r.id)}><Trash2 /></Button>
                  </div>
                </div>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-start gap-1 font-medium hover:text-primary">{r.title}<ExternalLink className="mt-1 size-3 shrink-0" /></a>
                ) : <h3 className="mt-2 font-medium">{r.title}</h3>}
                {host && <span className="text-[11px] text-muted-foreground">{host}</span>}
                {r.description && <p className="mt-1.5 text-sm text-muted-foreground">{r.description}</p>}
                {r.snippet && <pre className="mt-2 max-h-40 overflow-auto rounded-md bg-muted p-2 font-mono text-[11px]"><Code2 className="mb-1 size-3 text-muted-foreground" />{r.snippet}</pre>}
                {r.notes && <p className="mt-2 text-xs text-muted-foreground">{r.notes}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-3 text-xs">
                  {t && <Link to={`/technologies/${t.id}`} className="text-primary hover:underline">{t.name}</Link>}
                  {pn && <Link to={pn.href} className="text-primary hover:underline">{pn.name}</Link>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        {editing && (
          <DialogContent wide title={resources.some((r) => r.id === editing.id) ? "Edit resource" : "Add resource"}>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); save(); }}>
              <Field label="Title *" error={errors.title} className="sm:col-span-2"><Input autoFocus value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} aria-invalid={!!errors.title} /></Field>
              <Field label={editing.category === "snippet" ? "URL (optional)" : "URL *"} error={errors.url} className="sm:col-span-2"><Input value={editing.url} onChange={(e) => setEditing({ ...editing, url: e.target.value })} placeholder="https://…" aria-invalid={!!errors.url} /></Field>
              <Field label="Category"><Select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as ResourceCategory })}>{Object.entries(RESOURCE_CATEGORY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Status"><Select value={editing.status ?? "to_read"} onChange={(e) => setEditing({ ...editing, status: e.target.value as ResourceStatus })}>{Object.entries(RESOURCE_STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Related technology"><TechPicker value={editing.techId} onChange={(v) => setEditing({ ...editing, techId: v })} placeholder="Optional" /></Field>
              <Field label="Related project" className="sm:col-span-2"><ProjectSelect value={editing.projectId} onChange={(v) => setEditing({ ...editing, projectId: v })} /></Field>
              <Field label="Description" className="sm:col-span-2"><Textarea rows={2} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
              {editing.category === "snippet" && <Field label="Code snippet" error={errors.snippet} className="sm:col-span-2"><Textarea rows={6} className="font-mono text-xs" value={editing.snippet} onChange={(e) => setEditing({ ...editing, snippet: e.target.value })} /></Field>}
              <Field label="Personal notes" className="sm:col-span-2"><Textarea rows={2} value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} /></Field>
              <div className="flex justify-end gap-2 sm:col-span-2"><Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save</Button></div>
            </form>
          </DialogContent>
        )}
      </Dialog>
      <ConfirmDialog open={!!del} onOpenChange={(o) => !o && setDel(null)} title="Delete this resource?" description="This can't be undone." onConfirm={() => del && remove(del)} />
    </div>
  );
}
