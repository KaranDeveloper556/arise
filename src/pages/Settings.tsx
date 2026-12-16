import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ClipboardCopy, ClipboardPaste, Download, HardDrive, Moon, Plus, Sun, Trash2, Upload, X } from "lucide-react";
import { useAppStore, pickPersisted } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader } from "@/components/shared/common";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { downloadJson, exportBackup, parseBackup, type ParseResult } from "@/services/importExportService";
import { storageAvailable, storageBytes } from "@/services/storageService";
import { DIFFICULTIES, DIFFICULTY_LABEL, PROJECT_CATEGORIES } from "@/data/constants";
import { SOURCE_GUIDANCE } from "@/data/catalog";
import type { Difficulty, Project } from "@/types/project";
import { slugify } from "@/lib/utils";
import { todayKey, formatDate } from "@/utils/dateHelpers";

export default function SettingsPage() {
  const state = useAppStore();
  const catalog = useCatalog();
  const s = state.settings;
  const fileRef = useRef<HTMLInputElement>(null);
  const [parsed, setParsed] = useState<ParseResult | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [newCat, setNewCat] = useState("");
  const [tech, setTech] = useState({ name: "", domainId: catalog.domains[0].id, subcategoryId: catalog.domains[0].subcategories[0].id });
  const [techErr, setTechErr] = useState("");
  const [proj, setProj] = useState({ name: "", level: 101, description: "", difficulty: "advanced" as Difficulty, stack: "", categories: [] as string[] });
  const [projErr, setProjErr] = useState<Record<string, string>>({});
  const [removeTarget, setRemoveTarget] = useState<{ kind: "project" | "tech"; id: string; name: string } | null>(null);

  const say = (m: string) => { setFlash(m); setTimeout(() => setFlash(null), 4000); };
  const exportNow = async () => { const ok = await downloadJson(exportBackup(pickPersisted(state)), `arise-backup-${todayKey()}.json`); if (!ok) say("The file wasn\u2019t saved here — use Copy JSON instead."); };
  const copyNow = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(exportBackup(pickPersisted(state)), null, 2));
      say("Backup JSON copied to clipboard — paste it into a .json file to keep it.");
    } catch {
      say("Clipboard is blocked here — use Export JSON instead.");
    }
  };
  const importText = (text: string) => {
    const res = parseBackup(text);
    setParsed(res);
    if (res.ok) { setPasteOpen(false); setPasteText(""); setImportOpen(true); }
  };
  const onFile = async (f?: File) => {
    if (!f) return;
    importText(await f.text());
    if (fileRef.current) fileRef.current.value = "";
  };

  const addTech = () => {
    const name = tech.name.trim();
    if (!name) return setTechErr("Name is required.");
    const id = `custom-${slugify(name)}`;
    if (catalog.techById.has(id) || catalog.technologies.some((t) => t.name.toLowerCase() === name.toLowerCase())) return setTechErr("A technology with this name already exists.");
    state.addCustomTechnology({ id, name, domainId: tech.domainId, subcategoryId: tech.subcategoryId, placements: [{ domainId: tech.domainId, subcategoryId: tech.subcategoryId }], source: "custom" });
    setTech({ ...tech, name: "" });
    setTechErr("");
    say(`Added ${name}.`);
  };

  const addProject = () => {
    const e: Record<string, string> = {};
    if (!proj.name.trim()) e.name = "Name is required.";
    if (!(proj.level > 0)) e.level = "Level must be a positive number.";
    if (!proj.description.trim()) e.description = "Describe what you'll build.";
    setProjErr(e);
    if (Object.keys(e).length) return;
    const byName = new Map(catalog.technologies.map((t) => [t.name.toLowerCase(), t.id]));
    const stack = proj.stack.split(",").map((x) => x.trim()).filter(Boolean).map((label) => ({ label, techIds: byName.has(label.toLowerCase()) ? [byName.get(label.toLowerCase())!] : [] }));
    const id = `custom-${slugify(proj.name)}-${Date.now().toString(36)}`;
    const p: Project = { id, level: proj.level, name: proj.name.trim(), description: proj.description.trim(), bandId: "custom", difficulty: proj.difficulty, stack, categories: proj.categories, custom: true };
    state.addCustomProject(p);
    setProj({ name: "", level: proj.level + 1, description: "", difficulty: proj.difficulty, stack: "", categories: [] });
    say(`Added custom project “${p.name}”. ${stack.filter((x) => !x.techIds.length).length ? "Stack items not matching a technology name are kept as labels." : ""}`);
  };

  const domain = catalog.domainById.get(tech.domainId)!;
  const bytes = storageBytes();

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Theme, tracking preferences, custom data and backups. Everything is stored locally in this browser." />
      {flash && <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm">{flash}</div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
          <CardContent className="flex gap-2">
            {(["dark", "light", "system"] as const).map((t) => (
              <Button key={t} variant={s.theme === t ? "secondary" : "ghost"} onClick={() => state.updateSettings({ theme: t })}>
                {t === "dark" ? <Moon /> : t === "light" ? <Sun /> : <HardDrive />}{t[0].toUpperCase() + t.slice(1)}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Tracking preferences</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <label className="flex items-start gap-3"><Checkbox checked={s.suggestCompletion} onChange={(v) => state.updateSettings({ suggestCompletion: v })} className="mt-0.5" /><span>Suggest submission when every checklist item is done<span className="block text-xs text-muted-foreground">Never submits automatically.</span></span></label>
            <label className="flex items-start gap-3"><Checkbox checked={s.autoAdvanceTechOnSubmit} onChange={(v) => state.updateSettings({ autoAdvanceTechOnSubmit: v })} className="mt-0.5" /><span>Move “Not Started” technologies to “Practicing” when I submit a project that used them<span className="block text-xs text-muted-foreground">Mastery is never set automatically.</span></span></label>
            <label className="flex items-start gap-3"><Checkbox checked={s.showLadderTechs} onChange={(v) => state.updateSettings({ showLadderTechs: v })} className="mt-0.5" /><span>Show technologies named only in the project ladder on the Technologies page</span></label>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Backup & restore</CardTitle>
          <CardDescription>Export all personal data to JSON, or restore a previous export. Imports are validated before anything is replaced.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button onClick={exportNow}><Download />Export JSON</Button>
            <Button variant="secondary" onClick={copyNow}><ClipboardCopy />Copy JSON</Button>
            <Button variant="secondary" onClick={() => fileRef.current?.click()}><Upload />Import JSON file…</Button>
            <Button variant="secondary" onClick={() => setPasteOpen((o) => !o)}><ClipboardPaste />Paste JSON…</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} aria-label="Import backup file" />
            <Button variant="ghost" className="ml-auto text-red-400" onClick={() => setResetOpen(true)}><Trash2 />Reset all progress</Button>
          </div>
          {pasteOpen && (
            <div className="space-y-2">
              <Textarea rows={6} className="font-mono text-xs" value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder="Paste a backup exported from ARISE…" aria-label="Backup JSON" />
              <Button size="sm" disabled={!pasteText.trim()} onClick={() => importText(pasteText)}>Validate & import</Button>
            </div>
          )}
          {parsed && !parsed.ok && <p className="flex items-center gap-2 text-sm text-red-400"><AlertTriangle className="size-4" />{parsed.error}</p>}
          <p className="text-xs text-muted-foreground">
            Storage: {storageAvailable() ? `localStorage · ${(bytes / 1024).toFixed(1)} KB used` : "localStorage unavailable — data lives in memory for this session only. Export before closing!"}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Custom categories</CardTitle><CardDescription>Add project categories you can assign on any project page.</CardDescription></CardHeader>
          <CardContent>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {PROJECT_CATEGORIES.map((c) => <Badge key={c}>{c}</Badge>)}
              {s.customCategories.map((c) => <Badge key={c} color="#818cf8">{c}<button className="cursor-pointer" aria-label={`Remove ${c}`} onClick={() => state.removeCustomCategory(c)}><X className="size-3" /></button></Badge>)}
            </div>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); state.addCustomCategory(newCat); setNewCat(""); }}>
              <Input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="e.g. Game Development" aria-label="New category" />
              <Button type="submit" variant="secondary" disabled={!newCat.trim() || [...PROJECT_CATEGORIES, ...s.customCategories].includes(newCat.trim())}><Plus />Add</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Custom technologies</CardTitle><CardDescription>Add technologies missing from the roadmap. They behave like any roadmap item.</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-3">
              <Input value={tech.name} onChange={(e) => setTech({ ...tech, name: e.target.value })} placeholder="Name" aria-label="Technology name" aria-invalid={!!techErr} />
              <Select value={tech.domainId} onChange={(e) => { const d = catalog.domainById.get(e.target.value)!; setTech({ ...tech, domainId: d.id, subcategoryId: d.subcategories[0].id }); }} aria-label="Domain">{catalog.domains.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</Select>
              <Select value={tech.subcategoryId} onChange={(e) => setTech({ ...tech, subcategoryId: e.target.value })} aria-label="Subcategory">{domain.subcategories.map((sc) => <option key={sc.id} value={sc.id}>{sc.name}</option>)}</Select>
            </div>
            {techErr && <p className="text-xs text-red-400">{techErr}</p>}
            <Button variant="secondary" onClick={addTech}><Plus />Add technology</Button>
            {s.customTechnologies.length > 0 && (
              <ul className="divide-y divide-border rounded-lg border border-border text-sm">
                {s.customTechnologies.map((t) => (
                  <li key={t.id} className="flex items-center justify-between px-3 py-1.5">
                    <Link to={`/technologies/${t.id}`} className="hover:text-primary">{t.name}</Link>
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">{catalog.subcategoryName.get(t.subcategoryId)}<Button variant="ghost" size="icon" aria-label={`Remove ${t.name}`} onClick={() => setRemoveTarget({ kind: "tech", id: t.id, name: t.name })}><Trash2 /></Button></span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Custom projects</CardTitle><CardDescription>Add your own projects beyond the 100 levels. Stack items that match a technology name are linked automatically.</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 md:grid-cols-4">
            <Field label="Name *" error={projErr.name} className="md:col-span-2"><Input value={proj.name} onChange={(e) => setProj({ ...proj, name: e.target.value })} /></Field>
            <Field label="Level number *" error={projErr.level}><Input type="number" min={1} value={proj.level} onChange={(e) => setProj({ ...proj, level: Number(e.target.value) })} /></Field>
            <Field label="Difficulty"><Select value={proj.difficulty} onChange={(e) => setProj({ ...proj, difficulty: e.target.value as Difficulty })}>{DIFFICULTIES.map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}</Select></Field>
            <Field label="What you build *" error={projErr.description} className="md:col-span-2"><Textarea rows={2} value={proj.description} onChange={(e) => setProj({ ...proj, description: e.target.value })} /></Field>
            <Field label="Tech stack (comma separated)" className="md:col-span-2"><Textarea rows={2} value={proj.stack} onChange={(e) => setProj({ ...proj, stack: e.target.value })} placeholder="React, TypeScript, Prisma, Docker" /></Field>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[...PROJECT_CATEGORIES, ...s.customCategories].map((c) => {
              const on = proj.categories.includes(c);
              return <button key={c} type="button" onClick={() => setProj({ ...proj, categories: on ? proj.categories.filter((x) => x !== c) : [...proj.categories, c] })} className={`rounded-md border px-2 py-1 text-xs cursor-pointer ${on ? "border-primary bg-accent" : "border-border text-muted-foreground"}`}>{c}</button>;
            })}
          </div>
          <Button variant="secondary" onClick={addProject}><Plus />Add project</Button>
          {s.customProjects.length > 0 && (
            <ul className="divide-y divide-border rounded-lg border border-border text-sm">
              {s.customProjects.map((p) => (
                <li key={p.id} className="flex items-center justify-between px-3 py-1.5">
                  <Link to={`/projects/${p.id}`} className="hover:text-primary">L{p.level} · {p.name}</Link>
                  <Button variant="ghost" size="icon" aria-label={`Remove ${p.name}`} onClick={() => setRemoveTarget({ kind: "project", id: p.id, name: p.name })}><Trash2 /></Button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Source data</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>{catalog.projects.filter((p) => !p.custom).length} ladder projects · {catalog.flagships.length} flagship projects · {SOURCE_GUIDANCE.roadmapItemCount} roadmap items ({SOURCE_GUIDANCE.uniqueRoadmapTechnologies} unique; a few appear in two domains) · {catalog.technologies.filter((t) => t.source === "ladder").length} technologies named only in project stacks.</p>
          <p>Project and technology definitions are read-only, keyed by stable ids, and kept separate from your progress — updating them never erases what you've tracked.</p>
          <details className="text-xs">
            <summary className="cursor-pointer text-foreground">Suggested order (from the roadmap)</summary>
            <p className="mt-2 whitespace-pre-line leading-relaxed">{SOURCE_GUIDANCE.suggestedOrder.replace(/ (\d)\. /g, "\n\n$1. ").replace(/ Ship:/g, "\nShip:")}</p>
          </details>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        title="Replace all data with this backup?"
        description={parsed?.ok ? `Backup ${parsed.exportedAt ? `from ${formatDate(parsed.exportedAt)} ` : ""}contains: ${Object.entries(parsed.summary).map(([k, v]) => `${v} ${k.toLowerCase()}`).join(", ")}. Your current data will be overwritten — export it first if you want to keep it.` : ""}
        confirmLabel="Replace data"
        onConfirm={() => { if (parsed?.ok) { state.replaceAll(parsed.data); say("Backup restored."); } }}
      />
      <ConfirmDialog open={resetOpen} onOpenChange={setResetOpen} title="Reset all progress?" description="Every status, checklist, submission, note, journal entry, goal, challenge, resource and custom item is deleted. Export a backup first." requireText="RESET" confirmLabel="Reset everything" onConfirm={() => { state.resetAll(); say("All progress was reset."); }} />
      <ConfirmDialog
        open={!!removeTarget}
        onOpenChange={(o) => !o && setRemoveTarget(null)}
        title={`Remove “${removeTarget?.name}”?`}
        description={removeTarget?.kind === "project" ? "The custom project and its progress and submission are deleted." : "The custom technology and its tracking data are deleted."}
        onConfirm={() => removeTarget && (removeTarget.kind === "project" ? state.removeCustomProject(removeTarget.id) : state.removeCustomTechnology(removeTarget.id))}
      />
    </div>
  );
}
