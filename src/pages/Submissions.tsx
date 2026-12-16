import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, FileCheck2, FolderGit2 } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { PageHeader, EmptyState, SearchInput, StatCard } from "@/components/shared/common";
import { Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DifficultyBadge } from "@/components/shared/badges";
import { formatDate } from "@/utils/dateHelpers";

export default function SubmissionsPage() {
  const catalog = useCatalog();
  const submissions = useAppStore((s) => s.submissions);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");

  const rows = useMemo(() => {
    return Object.values(submissions)
      .map((s) => {
        const p = s.kind === "project" ? catalog.projectById.get(s.projectId) : undefined;
        const f = s.kind === "flagship" ? catalog.flagshipById.get(s.projectId) : undefined;
        if (!p && !f) return null;
        return {
          s,
          name: p ? p.name : f!.name,
          tag: p ? `L${String(p.level).padStart(2, "0")}` : `FL${f!.number}`,
          difficulty: p ? p.difficulty : f!.difficulty,
          href: p ? `/projects/${p.id}?tab=submission` : `/advanced-projects/${f!.id}?tab=submission`,
        };
      })
      .filter((r): r is NonNullable<typeof r> => !!r)
      .filter((r) => (!q || `${r.name} ${r.s.repoUrl} ${r.s.features}`.toLowerCase().includes(q.toLowerCase())) && (!status || r.s.status === status) && (!kind || r.s.kind === kind))
      .sort((a, b) => (b.s.completionDate || b.s.updatedAt).localeCompare(a.s.completionDate || a.s.updatedAt));
  }, [submissions, catalog, q, status, kind]);

  const all = Object.values(submissions);
  const submitted = all.filter((s) => s.status === "submitted");
  const withLive = submitted.filter((s) => s.liveUrl).length;
  const techs = new Set(submitted.flatMap((s) => s.techIds)).size;

  return (
    <div>
      <PageHeader title="My Submissions" description="Your record of real work: repositories, live demos and what you learned building each project." />
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Submitted" value={submitted.length} icon={FileCheck2} accent="#22c55e" />
        <StatCard label="Drafts" value={all.length - submitted.length} />
        <StatCard label="With live demo" value={withLive} />
        <StatCard label="Technologies implemented" value={techs} />
      </div>
      <div className="mb-5 grid gap-2 sm:grid-cols-3">
        <SearchInput value={q} onChange={setQ} placeholder="Search project, repo, features…" />
        <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status"><option value="">All statuses</option><option value="submitted">Submitted</option><option value="draft">Draft</option></Select>
        <Select value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Type"><option value="">Ladder & flagships</option><option value="project">Ladder projects</option><option value="flagship">Flagship projects</option></Select>
      </div>
      {rows.length === 0 ? (
        <EmptyState icon={FileCheck2} title={all.length ? "No submissions match" : "No submissions yet"} description="Open any project and use its Submission tab to record your GitHub repository and confirm completion." action={!all.length && <Link to="/projects" className="text-sm text-primary">Browse projects →</Link>} />
      ) : (
        <div className="space-y-3">
          {rows.map(({ s, name, tag, difficulty, href }) => (
            <div key={s.projectId} className="rounded-xl border border-border bg-card p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{tag}</span>
                    <Link to={href} className="font-medium hover:text-primary">{name}</Link>
                    <DifficultyBadge d={difficulty} />
                    {s.status === "submitted" ? <Badge color="#22c55e">Submitted</Badge> : <Badge color="#eab308">Draft</Badge>}
                  </div>
                  {s.features && <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{s.features}</p>}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {s.techIds.slice(0, 10).map((t) => <span key={t} className="rounded bg-muted px-1.5 py-0.5 text-[10.5px] text-muted-foreground">{catalog.techById.get(t)?.name ?? t}</span>)}
                    {s.techIds.length > 10 && <span className="text-[10.5px] text-muted-foreground">+{s.techIds.length - 10}</span>}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-1.5 text-sm md:items-end">
                  {s.repoUrl && <a href={s.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline"><FolderGit2 className="size-4" />Repository</a>}
                  {s.liveUrl && <a href={s.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline"><ExternalLink className="size-4" />Live demo</a>}
                  <span className="text-xs text-muted-foreground">{s.status === "submitted" ? `Completed ${formatDate(s.completionDate)}` : `Updated ${formatDate(s.updatedAt)}`}</span>
                  <Link to={href} className="text-xs text-muted-foreground hover:text-foreground">Edit submission →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
