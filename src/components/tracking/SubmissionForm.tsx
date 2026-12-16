import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ExternalLink, FolderGit2, History, Plus, RotateCcw, Save, X } from "lucide-react";
import type { Submission } from "@/types/progress";
import type { WorkKind } from "@/store";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/dialog";
import { TechPicker } from "@/components/shared/pickers";
import { Badge } from "@/components/ui/badge";
import { isValidUrl } from "@/lib/utils";
import { formatDate, todayKey } from "@/utils/dateHelpers";

const TEXT_FIELDS: { key: keyof Submission; label: string; placeholder: string }[] = [
  { key: "features", label: "Features implemented", placeholder: "What does the finished project actually do?" },
  { key: "challenges", label: "Challenges faced", placeholder: "What was hard?" },
  { key: "learned", label: "What I learned", placeholder: "Key lessons and new skills" },
  { key: "decisions", label: "Technical decisions & trade-offs", placeholder: "One paragraph on a trade-off you made (the ladder asks for this)" },
  { key: "improvements", label: "Future improvements", placeholder: "What would you do next?" },
  { key: "notes", label: "Additional notes", placeholder: "Anything else" },
];

export function SubmissionForm({ kind, id, name, href, suggestedTechIds }: { kind: WorkKind; id: string; name: string; href: string; suggestedTechIds: string[] }) {
  const catalog = useCatalog();
  const existing = useAppStore((s) => s.submissions[id]);
  const implemented = useAppStore((s) => (kind === "project" ? s.projectProgress[id]?.implementedTechIds : s.flagshipProgress[id]?.implementedTechIds));
  const saveSubmission = useAppStore((s) => s.saveSubmission);
  const reopenWork = useAppStore((s) => s.reopenWork);
  const deleteSubmission = useAppStore((s) => s.deleteSubmission);

  const blank = (): Submission => ({
    projectId: id,
    kind,
    repoUrl: "",
    liveUrl: "",
    completionDate: todayKey(),
    techIds: implemented ?? [],
    features: "",
    challenges: "",
    learned: "",
    decisions: "",
    improvements: "",
    notes: "",
    status: "draft",
    createdAt: "",
    updatedAt: "",
    revisions: [],
  });
  const [form, setForm] = useState<Submission>(existing ?? blank());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reopenOpen, setReopenOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    setForm(existing ?? blank());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, existing?.updatedAt]);

  const isSubmitted = existing?.status === "submitted";
  const extraTechIds = form.techIds.filter((t) => !suggestedTechIds.includes(t));
  const update = <K extends keyof Submission>(k: K, v: Submission[K]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleTech = (t: string) => update("techIds", form.techIds.includes(t) ? form.techIds.filter((x) => x !== t) : [...form.techIds, t]);

  const validate = (completing: boolean) => {
    const e: Record<string, string> = {};
    if (!form.repoUrl.trim()) e.repoUrl = "GitHub repository URL is required.";
    else if (!isValidUrl(form.repoUrl.trim())) e.repoUrl = "Enter a full URL starting with https://";
    if (form.liveUrl.trim() && !isValidUrl(form.liveUrl.trim())) e.liveUrl = "Enter a full URL starting with https://";
    if (completing && !form.completionDate) e.completionDate = "Completion date is required to submit.";
    if (form.completionDate && form.completionDate > todayKey()) e.completionDate = "Completion date can't be in the future.";
    if (completing && form.techIds.length === 0) e.techIds = "Confirm at least one technology you actually used.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = (complete: boolean) => {
    saveSubmission({ ...form, repoUrl: form.repoUrl.trim(), liveUrl: form.liveUrl.trim() }, { complete, name, href });
    setSaved(complete ? "Submitted — project marked as completed." : isSubmitted ? "Submission updated." : "Draft saved.");
    setTimeout(() => setSaved(null), 3500);
  };

  const githubHint = useMemo(() => (form.repoUrl && isValidUrl(form.repoUrl) && !/github\.com/i.test(form.repoUrl) ? "Not a github.com URL — fine if you host elsewhere." : undefined), [form.repoUrl]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
        {isSubmitted ? (
          <>
            <CheckCircle2 className="size-4 text-green-500" />
            <span>Submitted {formatDate(existing?.submittedAt)} · completed {formatDate(existing?.completionDate)}</span>
            <Badge color="#22c55e">Completed</Badge>
          </>
        ) : existing ? (
          <>
            <Save className="size-4 text-muted-foreground" />
            <span className="text-muted-foreground">Draft saved {formatDate(existing.updatedAt)} — not yet submitted.</span>
          </>
        ) : (
          <span className="text-muted-foreground">A project is only marked completed when you submit your repository and confirm completion.</span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="GitHub repository URL *" error={errors.repoUrl} hint={githubHint}>
          <div className="relative">
            <FolderGit2 className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-8" value={form.repoUrl} onChange={(e) => update("repoUrl", e.target.value)} placeholder="https://github.com/you/project" aria-invalid={!!errors.repoUrl} />
          </div>
        </Field>
        <Field label="Live project URL (optional)" error={errors.liveUrl}>
          <Input value={form.liveUrl} onChange={(e) => update("liveUrl", e.target.value)} placeholder="https://…" aria-invalid={!!errors.liveUrl} />
        </Field>
        <Field label="Completion date" error={errors.completionDate}>
          <Input type="date" value={form.completionDate} max={todayKey()} onChange={(e) => update("completionDate", e.target.value)} aria-invalid={!!errors.completionDate} />
        </Field>
        {(existing?.repoUrl || existing?.liveUrl) && (
          <div className="flex items-end gap-3 text-sm">
            {existing.repoUrl && <a className="inline-flex items-center gap-1 text-primary hover:underline" href={existing.repoUrl} target="_blank" rel="noreferrer"><FolderGit2 className="size-4" />Repository</a>}
            {existing.liveUrl && <a className="inline-flex items-center gap-1 text-primary hover:underline" href={existing.liveUrl} target="_blank" rel="noreferrer"><ExternalLink className="size-4" />Live demo</a>}
          </div>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-xs font-medium text-muted-foreground">Technologies actually used</p>
          <span className="text-[11px] text-muted-foreground">Suggested stack ≠ implemented. Tick only what you really used.</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestedTechIds.map((t) => {
            const tech = catalog.techById.get(t);
            if (!tech) return null;
            const on = form.techIds.includes(t);
            return (
              <label key={t} className={`flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs ${on ? "border-green-500/50 bg-green-500/10" : "border-border"}`}>
                <Checkbox checked={on} onChange={() => toggleTech(t)} label={tech.name} />
                {tech.name}
              </label>
            );
          })}
          {extraTechIds.map((t) => (
            <span key={t} className="flex items-center gap-1.5 rounded-md border border-green-500/50 bg-green-500/10 px-2.5 py-1.5 text-xs">
              {catalog.techById.get(t)?.name ?? t}
              <button onClick={() => toggleTech(t)} aria-label="Remove" className="cursor-pointer text-muted-foreground hover:text-foreground"><X className="size-3" /></button>
            </span>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Plus className="size-4 text-muted-foreground" />
          <TechPicker value={undefined} onChange={(t) => t && !form.techIds.includes(t) && update("techIds", [...form.techIds, t])} placeholder="Add another technology you used…" allowClear={false} className="max-w-sm flex-1" />
        </div>
        {errors.techIds && <p className="mt-1 text-xs text-red-400">{errors.techIds}</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {TEXT_FIELDS.map((f) => (
          <Field key={f.key} label={f.label}>
            <Textarea value={form[f.key] as string} onChange={(e) => update(f.key, e.target.value as never)} placeholder={f.placeholder} rows={4} />
          </Field>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
        {!isSubmitted ? (
          <>
            <Button onClick={() => validate(true) && setConfirmOpen(true)} variant="success"><CheckCircle2 />Submit & mark completed</Button>
            <Button variant="secondary" onClick={() => validate(false) && save(false)}><Save />Save draft</Button>
          </>
        ) : (
          <>
            <Button onClick={() => validate(true) && save(false)}><Save />Update submission</Button>
            <Button variant="outline" onClick={() => setReopenOpen(true)}><RotateCcw />Reopen project</Button>
          </>
        )}
        {existing && <Button variant="ghost" className="text-red-400" onClick={() => setDeleteOpen(true)}>Delete submission</Button>}
        {saved && <span className="text-xs text-green-500">{saved}</span>}
        <Link to="/submissions" className="ml-auto text-xs text-muted-foreground hover:text-foreground">All submissions →</Link>
      </div>

      {existing && existing.revisions.length > 0 && (
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"><History className="size-3.5" />Submission history</p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {[...existing.revisions].reverse().slice(0, 8).map((r, i) => (
              <li key={i}><span className="font-mono">{formatDate(r.at, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span> · {r.action}</li>
            ))}
          </ul>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        destructive={false}
        title={`Mark “${name}” as completed?`}
        description={`This records your repository, marks the project Completed and adds ${form.techIds.length} technolog${form.techIds.length === 1 ? "y" : "ies"} to your implementation history. No technology is marked mastered automatically.`}
        confirmLabel="Confirm completion"
        onConfirm={() => save(true)}
      />
      <ConfirmDialog open={reopenOpen} onOpenChange={setReopenOpen} destructive={false} title="Reopen this project?" description="The project goes back to In Progress and the submission becomes a draft. Your data is kept." confirmLabel="Reopen" onConfirm={() => reopenWork(kind, id, name)} />
      <ConfirmDialog open={deleteOpen} onOpenChange={setDeleteOpen} title="Delete this submission?" description="The repository link and all submission fields are removed. A completed project returns to In Progress." onConfirm={() => deleteSubmission(kind, id)} />
    </div>
  );
}
