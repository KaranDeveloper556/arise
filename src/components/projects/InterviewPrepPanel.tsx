import { useState } from "react";
import { Link } from "react-router-dom";
import { MessagesSquare, Play, Plus, Trash2 } from "lucide-react";
import { useAppStore } from "@/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { latestScores, readiness, type PracticeQuestion } from "@/services/interviewService";
import { ScorePill } from "@/pages/InterviewPrep";
import { relativeTime } from "@/utils/dateHelpers";

/** Interview questions for one project or flagship, with your latest scores and your own questions. */
export function InterviewPrepPanel({ projectId, questions, started }: { projectId: string; questions: PracticeQuestion[]; started: boolean }) {
  const attempts = useAppStore((s) => s.interviewAttempts);
  const addQ = useAppStore((s) => s.addInterviewQuestion);
  const delQ = useAppStore((s) => s.deleteInterviewQuestion);
  const [text, setText] = useState("");
  const latest = latestScores(attempts);
  const r = readiness(questions, latest);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-1.5"><MessagesSquare className="size-4" />Interview questions</CardTitle>
            <p className="mt-0.5 text-xs text-muted-foreground">Generated from this project's scope, standout feature, stack and target, plus any you add.</p>
          </div>
          {started ? (
            <Button asChild size="sm"><Link to={`/interview?project=${projectId}`}><Play />Practise now</Link></Button>
          ) : (
            <span className="text-xs text-muted-foreground">Start the project to practise</span>
          )}
        </CardHeader>
        <CardContent>
          <ol className="space-y-2">
            {questions.map((q, i) => {
              const l = latest.get(q.id);
              return (
                <li key={q.id} className="group flex items-start gap-3 rounded-md border border-border px-3 py-2 text-sm">
                  <span className="mt-0.5 w-5 shrink-0 text-xs tabular text-muted-foreground">{i + 1}.</span>
                  <div className="min-w-0 flex-1">
                    <p>{q.text}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                      {l ? <><ScorePill score={l.score} /><span>{relativeTime(l.at)}</span></> : <span>Not practised yet</span>}
                      {q.custom && <span className="rounded bg-muted px-1.5 py-0.5">your question</span>}
                    </div>
                  </div>
                  {q.custom && (
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label="Delete question" onClick={() => delQ(q.id.replace("custom:", ""))}><Trash2 /></Button>
                  )}
                </li>
              );
            })}
          </ol>
          <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); addQ(projectId, text); setText(""); }}>
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add your own question, e.g. How did you handle duplicate webhook deliveries?" aria-label="New interview question" />
            <Button type="submit" variant="secondary" disabled={!text.trim()}><Plus />Add</Button>
          </form>
        </CardContent>
      </Card>
      <Card className="self-start">
        <CardHeader><CardTitle>Readiness</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center gap-2"><Progress value={r.percent} className="flex-1" color={r.percent >= 80 ? "#22c55e" : undefined} /><span className="font-medium tabular">{r.percent}%</span></div>
          <p className="text-xs text-muted-foreground">{r.answered} of {r.total} questions answered. Readiness is the average of your latest score per question; unanswered ones count as 0.</p>
          <p className="text-xs text-muted-foreground">Tip: answer out loud first. In an interview you won't have time to type.</p>
        </CardContent>
      </Card>
    </div>
  );
}
