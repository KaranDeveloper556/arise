import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, MessagesSquare, Play, RotateCcw, Shuffle, SkipForward } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { EmptyState, PageHeader, StatCard } from "@/components/shared/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/badges";
import { latestScores, pickSession, practiceTargets, readiness, SCORE_COLOR, SCORE_LABEL, type PracticeQuestion, type PracticeTarget } from "@/services/interviewService";
import { relativeTime } from "@/utils/dateHelpers";
import type { ProjectStatus } from "@/types/project";

type Item = { target: PracticeTarget; q: PracticeQuestion };

export function ScorePill({ score }: { score: number }) {
  return <span className="rounded-full px-1.5 py-0.5 text-[10px] font-medium tabular" style={{ color: SCORE_COLOR[score], background: `${SCORE_COLOR[score]}1f` }}>{score}/5 · {SCORE_LABEL[score]}</span>;
}

export default function InterviewPrepPage() {
  const catalog = useCatalog();
  const data = useAppStore();
  const record = useAppStore((s) => s.recordInterviewAttempt);
  const [search, setSearch] = useSearchParams();
  const targets = useMemo(() => practiceTargets(catalog, data), [catalog, data]);
  const latest = useMemo(() => latestScores(data.interviewAttempts), [data.interviewAttempts]);

  const [session, setSession] = useState<Item[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [reveal, setReveal] = useState(false);
  const [results, setResults] = useState<{ q: PracticeQuestion; score: number | null }[]>([]);

  const start = (items: Item[]) => {
    setSession(items);
    setIdx(0);
    setAnswer("");
    setReveal(false);
    setResults([]);
  };
  const startFor = (t: PracticeTarget) => start(pickSession(t.questions, latest, 5).map((q) => ({ target: t, q })));
  const startMixed = () => {
    const pool = targets.flatMap((t) => pickSession(t.questions, latest, 2).map((q) => ({ target: t, q })));
    start(pool.sort(() => Math.random() - 0.5).slice(0, 5));
  };

  // deep link: /interview?project=<id> starts that project's session once
  const deep = search.get("project");
  useEffect(() => {
    if (!deep) return;
    const t = targets.find((x) => x.id === deep);
    const n = new URLSearchParams(search);
    n.delete("project");
    setSearch(n, { replace: true });
    if (t) startFor(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deep]);

  const answeredTotal = data.interviewAttempts.length;
  const avg = answeredTotal ? Math.round((data.interviewAttempts.reduce((a, x) => a + x.score, 0) / answeredTotal) * 10) / 10 : 0;
  const readyCount = [...latest.values()].filter((a) => a.score >= 5).length;

  if (session) {
    const done = idx >= session.length;
    const item = session[idx];
    const next = (score: number | null) => {
      if (score !== null) record({ projectId: item.target.id, questionId: item.q.id, question: item.q.text, answer: answer.trim(), score }, item.target.name);
      setResults((r) => [...r, { q: item.q, score }]);
      setIdx((i) => i + 1);
      setAnswer("");
      setReveal(false);
    };
    const scored = results.filter((r) => r.score !== null) as { q: PracticeQuestion; score: number }[];
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={() => setSession(null)} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">← End session</button>
          <span className="text-xs tabular text-muted-foreground">{Math.min(idx + 1, session.length)} / {session.length}</span>
        </div>
        <Progress value={(idx / session.length) * 100} height={4} className="mb-6" />
        {!done ? (
          <Card>
            <CardHeader>
              <Link to={item.target.href} className="text-xs text-primary hover:underline">{item.target.label}</Link>
              <CardTitle className="mt-1 text-lg leading-snug">{item.q.text}</CardTitle>
              {latest.get(item.q.id) && <p className="mt-1 text-xs text-muted-foreground">Last time: <ScorePill score={latest.get(item.q.id)!.score} /></p>}
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea rows={6} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Answer out loud first, then jot the key points here (optional)…" aria-label="Your answer" />
              <div className="rounded-lg border border-border">
                <button onClick={() => setReveal((r) => !r)} className="flex w-full items-center justify-between px-3 py-2 text-sm cursor-pointer">
                  <span>What a strong answer covers</span>{reveal ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>
                {reveal && (
                  <div className="space-y-3 border-t border-border px-3 py-3 text-sm">
                    <ul className="list-disc space-y-1 pl-5 text-muted-foreground">{item.q.covers.map((c) => <li key={c}>{c}</li>)}</ul>
                    {item.target.notes.length > 0 && (
                      <div>
                        <p className="mb-1 text-xs font-medium">From your own notes</p>
                        {item.target.notes.map((n) => <p key={n.label} className="text-xs text-muted-foreground"><span className="text-foreground">{n.label}:</span> {n.text}</p>)}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div>
                <p className="mb-2 text-xs text-muted-foreground">How did that go? Be honest: low scores come back sooner.</p>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Button key={s} variant="secondary" size="sm" onClick={() => next(s)} style={{ borderColor: `${SCORE_COLOR[s]}66` }}>
                      <span className="tabular" style={{ color: SCORE_COLOR[s] }}>{s}</span>{SCORE_LABEL[s]}
                    </Button>
                  ))}
                  <Button variant="ghost" size="sm" onClick={() => next(null)}><SkipForward />Skip</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CheckCircle2 className="size-5 text-green-500" />Session complete</CardTitle>
              <p className="text-sm text-muted-foreground">
                {scored.length ? `Average ${Math.round((scored.reduce((a, r) => a + r.score, 0) / scored.length) * 10) / 10}/5 across ${scored.length} answer${scored.length === 1 ? "" : "s"}.` : "You skipped every question."}
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2">
                {results.map((r, i) => (
                  <li key={i} className="flex items-start justify-between gap-3 rounded-md border border-border px-3 py-2 text-sm">
                    <span className="min-w-0">{r.q.text}</span>
                    {r.score !== null ? <ScorePill score={r.score} /> : <span className="text-[11px] text-muted-foreground">skipped</span>}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <Button onClick={() => (session.every((s) => s.target.id === session[0].target.id) ? startFor(targets.find((t) => t.id === session[0].target.id) ?? session[0].target) : startMixed())}><RotateCcw />Practice again</Button>
                <Button variant="secondary" onClick={() => setSession(null)}>Back to projects</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Interview Prep"
        description="Practise explaining the projects you've built. Questions come from each project's scope, standout feature, stack and target number, plus your own. Rate each answer; the weakest come back first."
        actions={targets.length > 0 && <Button onClick={startMixed}><Shuffle />Mixed session</Button>}
      />
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Projects to practise" value={targets.length} icon={MessagesSquare} />
        <StatCard label="Answers given" value={answeredTotal} />
        <StatCard label="Average score" value={answeredTotal ? `${avg}/5` : "—"} />
        <StatCard label="Interview-ready questions" value={readyCount} sub="latest answer rated 5/5" accent="#22c55e" icon={CheckCircle2} />
      </div>

      {targets.length === 0 ? (
        <EmptyState icon={MessagesSquare} title="Nothing to practise yet" description="Start or complete a ladder level or a flagship and its interview questions appear here." action={<Button asChild variant="secondary"><Link to="/projects">Go to projects</Link></Button>} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
            {targets.map((t) => {
              const r = readiness(t.questions, latest);
              return (
                <div key={t.id} className="flex flex-col rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={t.href} className="font-medium hover:text-primary">{t.label}</Link>
                    <StatusBadge s={t.status as ProjectStatus} />
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Progress value={r.percent} height={5} className="flex-1" color={r.percent >= 80 ? "#22c55e" : undefined} />
                    <span className="text-xs tabular text-muted-foreground">{r.percent}%</span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{r.answered}/{r.total} questions answered · readiness</p>
                  <Button size="sm" className="mt-3 self-start" onClick={() => startFor(t)}><Play />Practise 5 questions</Button>
                </div>
              );
            })}
          </div>
          <Card className="self-start">
            <CardHeader><CardTitle>Recent answers</CardTitle></CardHeader>
            <CardContent>
              {data.interviewAttempts.length === 0 ? (
                <p className="text-xs text-muted-foreground">Your practice history shows up here.</p>
              ) : (
                <ul className="space-y-3">
                  {data.interviewAttempts.slice(0, 8).map((a) => (
                    <li key={a.id} className="text-xs">
                      <div className="flex items-center justify-between gap-2"><ScorePill score={a.score} /><span className="text-muted-foreground">{relativeTime(a.at)}</span></div>
                      <p className="mt-1 line-clamp-2">{a.question}</p>
                      {a.answer && <p className="mt-0.5 line-clamp-2 text-muted-foreground">{a.answer}</p>}
                    </li>
                  ))}
                </ul>
              )}
              <Link to="/achievements" className="mt-4 inline-flex items-center gap-1 text-xs text-primary">Interview badges <ArrowRight className="size-3" /></Link>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
