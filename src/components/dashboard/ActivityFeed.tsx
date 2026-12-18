import { Link } from "react-router-dom";
import { Award, BookCheck, BookOpen, CheckCircle2, Circle, FileCheck2, Flag, GraduationCap, Library, MessagesSquare, Play, Swords, Target, Cpu, type LucideIcon } from "lucide-react";
import type { ActivityEvent, ActivityType } from "@/types/progress";
import { relativeTime } from "@/utils/dateHelpers";

const ICON: Record<ActivityType, [LucideIcon, string]> = {
  project_started: [Play, "#3b82f6"],
  project_completed: [CheckCircle2, "#22c55e"],
  project_status: [Circle, "#a1a1aa"],
  task_completed: [CheckCircle2, "#a1a1aa"],
  submission_saved: [FileCheck2, "#818cf8"],
  tech_status: [Cpu, "#38bdf8"],
  tech_mastered: [Award, "#22c55e"],
  learning_logged: [GraduationCap, "#2dd4bf"],
  journal_added: [BookOpen, "#e879f9"],
  goal_completed: [Target, "#f97316"],
  challenge_completed: [Swords, "#f97316"],
  milestone_completed: [Flag, "#818cf8"],
  resource_added: [Library, "#a1a1aa"],
  resource_read: [BookCheck, "#22c55e"],
  interview_practiced: [MessagesSquare, "#e879f9"],
};

export function ActivityFeed({ events, limit = 10 }: { events: ActivityEvent[]; limit?: number }) {
  if (!events.length) return <p className="py-6 text-center text-xs text-muted-foreground">No activity yet. Start a project, log learning or write a journal entry.</p>;
  return (
    <ul className="space-y-0.5">
      {events.slice(0, limit).map((e) => {
        const [Icon, color] = ICON[e.type] ?? [Circle, "#a1a1aa"];
        const body = (
          <>
            <Icon className="mt-0.5 size-3.5 shrink-0" style={{ color }} />
            <span className="min-w-0 flex-1 truncate">{e.label}</span>
            <span className="shrink-0 text-[11px] text-muted-foreground">{relativeTime(e.at)}</span>
          </>
        );
        return (
          <li key={e.id}>
            {e.href ? <Link to={e.href} className="flex items-start gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-muted/50">{body}</Link> : <div className="flex items-start gap-2.5 px-2 py-1.5 text-sm">{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}
