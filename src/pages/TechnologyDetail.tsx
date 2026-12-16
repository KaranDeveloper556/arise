import type * as React from "react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Award, BookOpen, ChevronLeft, ExternalLink, GitBranch, FolderGit2, Plus, X } from "lucide-react";
import { useCatalog, useImplementations, useTechUsage } from "@/hooks/useCatalog";
import { useAppStore } from "@/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { EmptyState, LevelTag } from "@/components/shared/common";
import { StatusBadge, TechStatusBadge } from "@/components/shared/badges";
import { ChecklistEditor } from "@/components/tracking/ChecklistEditor";
import { NoteField } from "@/components/projects/NotesEditor";
import { TechStatusSelect } from "@/components/technologies/TechRow";
import { MasteryAssessment } from "@/components/technologies/MasteryAssessment";
import { TECH_STATUSES, TECH_STATUS_COLOR, TECH_STATUS_LABEL, RESOURCE_CATEGORY_LABEL } from "@/data/constants";
import { formatDate, minutesToHours } from "@/utils/dateHelpers";
import { cn } from "@/lib/utils";

export default function TechnologyDetailPage() {
  const { technologyId = "" } = useParams();
  const catalog = useCatalog();
  const t = catalog.techById.get(technologyId);
  const usage = useTechUsage().get(technologyId) ?? [];
  const impl = useImplementations().get(technologyId) ?? [];
  const tp = useAppStore((s) => s.techProgress[technologyId]);
  const projectProgress = useAppStore((s) => s.projectProgress);
  const flagshipProgress = useAppStore((s) => s.flagshipProgress);
  const resources = useAppStore((s) => s.resources).filter((r) => r.techId === technologyId);
  const learning = useAppStore((s) => s.learning).filter((l) => l.techId === technologyId);
  const journal = useAppStore((s) => s.journal).filter((j) => j.techId === technologyId);
  const a = useAppStore.getState();
  const [assessOpen, setAssessOpen] = useState(false);
  const [concept, setConcept] = useState("");

  if (!t) return <EmptyState icon={X} title="Technology not found" action={<Button asChild variant="secondary"><Link to="/technologies">Back</Link></Button>} />;

  const status = tp?.status ?? "not_started";
  const domain = catalog.domainById.get(t.domainId);
  const first = usage[0];
  const again = usage.slice(1);
  const mostAdvancedImpl = [...impl].sort((x, y) => y.rank - x.rank)[0];
  const mostAdvancedPlanned = usage[usage.length - 1];
  const minutes = learning.reduce((s, l) => s + l.minutes, 0);
  const workStatus = (u: { kind: string; id: string }) => (u.kind === "project" ? projectProgress[u.id]?.status : flagshipProgress[u.id]?.status) ?? "not_started";
  const usageHref = (u: { kind: string; id: string }) => (u.kind === "project" ? `/projects/${u.id}` : `/advanced-projects/${u.id}`);
  const usageLabel = (u: { kind: string; rank: number; name: string }) => (u.kind === "project" ? <><LevelTag level={u.rank} /> {u.name}</> : <><span className="font-mono text-xs text-primary">FL{u.rank - 100}</span> {u.name}</>);

  return (
    <div>
      <Link to={`/technologies?domain=${t.domainId}`} className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><ChevronLeft className="size-3.5" />{domain?.name ?? "Technologies"}</Link>

      <div className="mb-6 rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              {t.placements.map((pl, i) => (
                <span key={i}>{catalog.domainById.get(pl.domainId)?.name} › {catalog.subcategoryName.get(pl.subcategoryId)}{i < t.placements.length - 1 ? " ·" : ""}</span>
              ))}
            </div>
            <h1 className={cn("mt-1 text-2xl font-semibold tracking-tight", status === "mastered" && "tech-mastered")}>{t.name}</h1>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              {t.source === "roadmap" && <>Listed in the roadmap under {t.placements.map((pl) => `${catalog.domainById.get(pl.domainId)?.name} › ${catalog.subcategoryName.get(pl.subcategoryId)}`).join(" and ")}. </>}
              {t.source === "ladder" && <>Named in the project ladder's stacks (not a separate roadmap line item); placed under {domain?.name} › {catalog.subcategoryName.get(t.subcategoryId)}. </>}
              {t.source === "custom" && <>Custom technology you added. </>}
              {domain?.intro}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <TechStatusBadge s={status} />
              {tp?.masteredAt && <span className="text-xs text-muted-foreground">Mastered {formatDate(tp.masteredAt)}{tp.assessmentPassedAt ? " · assessment passed" : ""}</span>}
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2 md:w-60">
            <TechStatusSelect id={t.id} name={t.name} className="h-9 w-full text-sm" />
            {status !== "mastered" && <Button variant="success" onClick={() => setAssessOpen(true)}><Award />Take mastery assessment</Button>}
          </div>
        </div>
        <div className="mt-5 flex gap-1">
          {TECH_STATUSES.map((s, i) => (
            <div key={s} className="flex-1">
              <div className="h-1.5 rounded-full" style={{ background: TECH_STATUSES.indexOf(status) >= i ? TECH_STATUS_COLOR[s] : "var(--muted)" }} />
              <div className={cn("mt-1 text-[10px]", s === status ? "text-foreground" : "text-muted-foreground")}>{TECH_STATUS_LABEL[s]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <JourneyStat label="First introduced in" value={first ? <Link className="hover:text-primary" to={usageHref(first)}>{usageLabel(first)}</Link> : "Not in any stack"} />
        <JourneyStat label="Total projects using it" value={usage.length} />
        <JourneyStat label="Implemented in" value={`${impl.length} submission${impl.length === 1 ? "" : "s"}`} />
        <JourneyStat label="Most advanced implementation" value={mostAdvancedImpl ? <Link className="hover:text-primary" to={usageHref(mostAdvancedImpl)}>{mostAdvancedImpl.name}</Link> : mostAdvancedPlanned ? <span className="text-muted-foreground">Planned: {mostAdvancedPlanned.name}</span> : "—"} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Related projects</CardTitle><p className="text-xs text-muted-foreground">Every project whose suggested stack includes {t.name}{again.length ? ` — introduced at ${first.kind === "project" ? `level ${first.rank}` : first.name}, used again ${again.length} time${again.length === 1 ? "" : "s"}` : ""}.</p></CardHeader>
            <CardContent>
              {usage.length === 0 ? <p className="text-xs text-muted-foreground">No project in the ladder or flagships uses this technology directly.</p> : (
                <ul className="divide-y divide-border rounded-lg border border-border">
                  {usage.map((u, i) => (
                    <li key={u.id} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
                      <Link to={usageHref(u)} className="min-w-0 truncate hover:text-primary">{usageLabel(u)}</Link>
                      <div className="flex shrink-0 items-center gap-2">
                        {i === 0 && <Badge>First</Badge>}
                        {impl.some((x) => x.id === u.id) && <Badge color="#22c55e">Implemented</Badge>}
                        <span className="hidden text-[11px] text-muted-foreground md:inline">{u.label}</span>
                        <StatusBadge s={workStatus(u)} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-1.5"><GitBranch className="size-3.5" />Implementation history</CardTitle><p className="text-xs text-muted-foreground">Projects you submitted and confirmed this technology in. Suggested stacks don't count.</p></CardHeader>
            <CardContent>
              {impl.length === 0 ? <p className="text-xs text-muted-foreground">No confirmed implementations yet.</p> : (
                <ol className="space-y-2 border-l border-border pl-4">
                  {impl.map((x) => (
                    <li key={x.id + x.date} className="text-sm">
                      <span className="font-mono text-xs text-muted-foreground">{formatDate(x.date)}</span>{" "}
                      <Link to={usageHref(x)} className="hover:text-primary">{x.name}</Link>{" "}
                      {x.repoUrl && <a href={x.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center text-muted-foreground hover:text-foreground" aria-label="Repository"><FolderGit2 className="size-3.5" /></a>}
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Learning checklist</CardTitle><p className="text-xs text-muted-foreground">Your own breakdown of what to learn — e.g. installation, core concepts, production practices.</p></CardHeader>
            <CardContent>
              <ChecklistEditor
                items={tp?.checklist ?? []}
                onToggle={(id) => a.toggleTechChecklistItem(t.id, id)}
                onAdd={(text) => a.addTechChecklistItem(t.id, text)}
                onEdit={(id, text) => a.editTechChecklistItem(t.id, id, text)}
                onRemove={(id) => a.removeTechChecklistItem(t.id, id)}
                placeholder="Add a learning item…"
                emptyText="No checklist yet — add the topics you want to cover."
              />
            </CardContent>
          </Card>

          <NoteField label="Personal notes" rows={6} value={tp?.notes ?? ""} onSave={(v) => a.setTechNotes(t.id, v)} hint="Gotchas, snippets, mental models…" />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle>Concepts learned</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {(tp?.concepts ?? []).map((c) => (
                  <Badge key={c} color="#818cf8">{c}<button className="cursor-pointer" aria-label={`Remove ${c}`} onClick={() => a.removeTechConcept(t.id, c)}><X className="size-3" /></button></Badge>
                ))}
                {!(tp?.concepts.length) && <p className="text-xs text-muted-foreground">None recorded yet.</p>}
              </div>
              <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (concept.trim()) { a.addTechConcept(t.id, concept.trim()); setConcept(""); } }}>
                <Input value={concept} onChange={(e) => setConcept(e.target.value)} placeholder="e.g. Relations" className="h-8" aria-label="New concept" />
                <Button type="submit" size="sm" variant="secondary" disabled={!concept.trim()}><Plus /></Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center justify-between">Learning resources<Link to={`/resources?new=1&tech=${t.id}`} className="text-xs font-normal text-primary">+ Add</Link></CardTitle></CardHeader>
            <CardContent>
              {resources.length === 0 ? <p className="text-xs text-muted-foreground">No resources saved for {t.name}.</p> : (
                <ul className="space-y-2">
                  {resources.map((r) => (
                    <li key={r.id} className="text-sm">
                      {r.url ? <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-primary">{r.title}<ExternalLink className="size-3" /></a> : r.title}
                      <div className="text-[11px] text-muted-foreground">{RESOURCE_CATEGORY_LABEL[r.category]}</div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center justify-between">Learning log<Link to={`/learning?new=1&tech=${t.id}`} className="text-xs font-normal text-primary">+ Log</Link></CardTitle></CardHeader>
            <CardContent>
              <p className="mb-2 text-xs text-muted-foreground">{learning.length} entries · {minutesToHours(minutes)} h</p>
              <ul className="space-y-1.5">
                {learning.slice(0, 6).map((l) => <li key={l.id} className="text-xs"><span className="font-mono text-muted-foreground">{formatDate(l.date, { day: "numeric", month: "short" })}</span> {l.title} · {l.minutes}m</li>)}
              </ul>
              {journal.length > 0 && (
                <div className="mt-4 border-t border-border pt-3">
                  <p className="mb-1.5 flex items-center gap-1 text-xs text-muted-foreground"><BookOpen className="size-3" />Journal entries</p>
                  {journal.map((j) => <Link key={j.id} to={`/journal?open=${j.id}`} className="block text-xs hover:text-primary">{j.title}</Link>)}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Status history</CardTitle></CardHeader>
            <CardContent>
              {!tp?.history.length ? <p className="text-xs text-muted-foreground">No changes yet.</p> : (
                <ul className="space-y-1.5">
                  {[...tp.history].reverse().slice(0, 10).map((h, i) => (
                    <li key={i} className="text-xs">
                      <span className="font-mono text-muted-foreground">{formatDate(h.at, { day: "numeric", month: "short" })}</span>{" "}
                      {TECH_STATUS_LABEL[h.from]} → <span style={{ color: TECH_STATUS_COLOR[h.to] }}>{TECH_STATUS_LABEL[h.to]}</span>
                      {h.reason && <span className="text-muted-foreground"> · {h.reason}</span>}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <MasteryAssessment techId={t.id} name={t.name} implementedCount={impl.length} open={assessOpen} onOpenChange={setAssessOpen} />
    </div>
  );
}

function JourneyStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-1 truncate text-sm font-medium">{value}</div>
    </div>
  );
}
